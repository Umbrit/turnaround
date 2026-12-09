package io.github.umbrit.turnaround;

import android.app.Activity;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageInfo;
import android.content.pm.PackageInstaller;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import androidx.core.content.pm.PackageInfoCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.plugin.WebView;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.regex.Pattern;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * How Turnaround updates itself (docs/ANDROID.md has the whole story).
 *
 * 1. Live updates. The app's page is a handful of web files. When the website has a newer set than the one running,
 *    stage() downloads it, checks every file against the hashes in version.json, and keeps it in files/live/b<build>.
 *    Capacitor's own "server base path" then serves that folder instead of the page inside the APK, from the next
 *    start (or right now, with apply()). The page says ok() once it has drawn its first screen; a live page that never
 *    does it three starts in a row is dropped and the page inside the APK comes back. A newly installed APK always
 *    starts again from its own page.
 * 2. App updates. When the page needs a newer native side (NATIVE_API), downloadApk() fetches the new APK, checks it
 *    (hash, same app, newer) and installApk() hands it to Android's installer, which asks the player once.
 */
@CapacitorPlugin(name = "LiveUpdate")
public class LiveUpdatePlugin extends Plugin {

    /** What this APK's native side can do. package.json turnaround.nativeApi (the page's need) must not be higher. */
    static final int NATIVE_API = 1;

    private static final String PREFS = "turnaround.live";
    private static final Pattern SAFE_PATH = Pattern.compile("^[A-Za-z0-9_.-]+(/[A-Za-z0-9_.-]+)*$");
    private static final Pattern BUILD_DIR = Pattern.compile("^b(\\d+)$");
    private static LiveUpdatePlugin instance;

    static File root(Context c) {
        return new File(c.getFilesDir(), "live");
    }

    static int installedBuild(Context c) {
        try {
            PackageInfo pi = c.getPackageManager().getPackageInfo(c.getPackageName(), 0);
            return (int) PackageInfoCompat.getLongVersionCode(pi);
        } catch (Exception e) {
            return 0;
        }
    }

    private static long buildOf(File dir) {
        java.util.regex.Matcher m = BUILD_DIR.matcher(dir.getName());
        return m.matches() ? Long.parseLong(m.group(1)) : -1;
    }

    private static void deleteTree(File f) {
        File[] kids = f.listFiles();
        if (kids != null) for (File k : kids) deleteTree(k);
        //noinspection ResultOfMethodCallIgnored
        f.delete();
    }

    /**
     * Runs before the bridge starts (MainActivity.onCreate). Decides whether the live page Capacitor would serve is
     * still wanted: not older than this APK, all there, and not one that has failed to start three times.
     */
    static void preflight(Context c) {
        SharedPreferences cap = c.getSharedPreferences(WebView.WEBVIEW_PREFS_NAME, Context.MODE_PRIVATE);
        SharedPreferences mine = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        String path = cap.getString(WebView.CAP_SERVER_PATH, null);
        File root = root(c);
        File keep = null;
        if (path != null && !path.isEmpty()) {
            File dir = new File(path);
            long b = buildOf(dir);
            int tries = mine.getInt("tries", 0);
            boolean mine_ = dir.getParentFile() != null && dir.getParentFile().equals(root);
            if (mine_ && b > installedBuild(c) && new File(dir, "index.html").isFile() && tries < 3) {
                keep = dir;
                mine.edit().putInt("tries", tries + 1).apply();
            } else {
                if (mine_ && b > 0 && tries >= 3) mine.edit().putLong("bad", Math.max(b, mine.getLong("bad", 0))).apply();
                cap.edit().putString(WebView.CAP_SERVER_PATH, "").apply();
                mine.edit().putInt("tries", 0).apply();
            }
        }
        File[] dirs = root.listFiles();
        if (dirs != null) for (File d : dirs) if (!d.equals(keep)) deleteTree(d);
    }

    @Override
    public void load() {
        instance = this;
    }

    private SharedPreferences mine() {
        return getContext().getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    private String livePath() {
        String p = getContext().getSharedPreferences(WebView.WEBVIEW_PREFS_NAME, Context.MODE_PRIVATE).getString(WebView.CAP_SERVER_PATH, "");
        return p == null ? "" : p;
    }

    private boolean debuggable() {
        return (getContext().getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0;
    }

    /* ---------------------------------------------------------------- info */

    @PluginMethod
    public void getInfo(PluginCall call) {
        Context c = getContext();
        JSObject r = new JSObject();
        r.put("nativeApi", NATIVE_API);
        r.put("versionCode", installedBuild(c));
        try {
            r.put("versionName", c.getPackageManager().getPackageInfo(c.getPackageName(), 0).versionName);
        } catch (Exception e) {
            r.put("versionName", "");
        }
        r.put("canInstall", c.getPackageManager().canRequestPackageInstalls());
        String live = livePath();
        r.put("staged", live.isEmpty() ? 0 : Math.max(0, buildOf(new File(live))));
        r.put("stagedVersion", mine().getString("version", ""));
        r.put("tries", mine().getInt("tries", 0));
        r.put("running", getBridge().getServerBasePath());
        r.put("apkReady", new File(updateDir(), "update.apk").isFile());
        call.resolve(r);
    }

    /** The page has drawn its first screen: the live page works. */
    @PluginMethod
    public void ok(PluginCall call) {
        mine().edit().putInt("tries", 0).apply();
        call.resolve();
    }

    /* ---------------------------------------------------------------- live updates */

    @PluginMethod
    public void stage(PluginCall call) {
        final String site = call.getString("site");
        if (site == null || site.isEmpty()) {
            call.reject("site is missing");
            return;
        }
        new Thread(() -> {
            JSObject r = new JSObject();
            try {
                doStage(site.endsWith("/") ? site : site + "/", r);
            } catch (Exception e) {
                r.put("status", "error");
                r.put("message", String.valueOf(e));
            }
            call.resolve(r);
        }, "turnaround-live-stage").start();
    }

    private void doStage(String site, JSObject out) throws Exception {
        Context c = getContext();
        JSONObject v = new JSONObject(new String(fetch(site + "version.json", 1 << 20), "UTF-8"));
        JSONObject live = v.optJSONObject("live");
        if (live == null) {
            out.put("status", "none");
            return;
        }
        long build = live.getLong("build");
        if (v.optInt("nativeApi", 1) > NATIVE_API) {
            out.put("status", "needsApk");
            return;
        }
        String live0 = livePath();
        long have = Math.max(installedBuild(c), live0.isEmpty() ? 0 : buildOf(new File(live0)));
        if (build <= have) {
            out.put("status", "current");
            return;
        }
        if (build <= mine().getLong("bad", 0)) {
            out.put("status", "skipped");
            return;
        }
        JSONArray files = live.getJSONArray("files");
        File root = root(c);
        File tmp = new File(root, "tmp");
        deleteTree(tmp);
        boolean hasIndex = false;
        for (int i = 0; i < files.length(); i++) {
            JSONObject f = files.getJSONObject(i);
            String rel = f.getString("path");
            if (!SAFE_PATH.matcher(rel).matches()) throw new Exception("unsafe path " + rel);
            File dest = new File(tmp, rel);
            //noinspection ResultOfMethodCallIgnored
            dest.getParentFile().mkdirs();
            String sha = download(site + "app/" + rel, dest, null, null);
            if (!sha.equalsIgnoreCase(f.getString("sha256"))) throw new Exception("hash mismatch for " + rel);
            if (dest.length() != f.getLong("size")) throw new Exception("size mismatch for " + rel);
            if (rel.equals("index.html")) hasIndex = true;
        }
        if (!hasIndex) throw new Exception("no index.html in the update");
        /* Capacitor's own helper files live next to the page inside the APK: bring them along */
        for (String name : new String[] {"cordova.js", "cordova_plugins.js"}) {
            File to = new File(tmp, name);
            if (to.exists()) continue;
            try (InputStream in = c.getAssets().open("public/" + name); OutputStream out = new FileOutputStream(to)) {
                byte[] buf = new byte[16 * 1024];
                int n;
                while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
            } catch (java.io.IOException e) {
                /* this APK has none */
            }
        }
        File fin = new File(root, "b" + build);
        deleteTree(fin);
        if (!tmp.renameTo(fin)) throw new Exception("could not keep the update");
        c.getSharedPreferences(WebView.WEBVIEW_PREFS_NAME, Context.MODE_PRIVATE).edit().putString(WebView.CAP_SERVER_PATH, fin.getAbsolutePath()).apply();
        mine().edit().putInt("tries", 0).putString("version", v.optString("version", "")).apply();
        out.put("status", "staged");
        out.put("build", build);
        out.put("version", v.optString("version", ""));
    }

    /** Switch to the staged page now, instead of at the next start. */
    @PluginMethod
    public void apply(PluginCall call) {
        final String path = livePath();
        if (path.isEmpty() || !new File(path, "index.html").isFile()) {
            call.reject("nothing staged");
            return;
        }
        mine().edit().putInt("tries", 1).apply();
        Activity a = getActivity();
        a.runOnUiThread(() -> getBridge().setServerBasePath(path));
        call.resolve();
    }

    /* ---------------------------------------------------------------- new APK */

    private File updateDir() {
        File d = new File(getContext().getCacheDir(), "updates");
        //noinspection ResultOfMethodCallIgnored
        d.mkdirs();
        return d;
    }

    @PluginMethod
    public void downloadApk(PluginCall call) {
        final String url = call.getString("url");
        final String sha = call.getString("sha256");
        final long size = call.getLong("size", 0L);
        if (url == null) {
            call.reject("url is missing");
            return;
        }
        new Thread(() -> {
            JSObject r = new JSObject();
            try {
                Context c = getContext();
                File dir = updateDir();
                File tmp = new File(dir, "new.apk");
                File fin = new File(dir, "update.apk");
                //noinspection ResultOfMethodCallIgnored
                fin.delete();
                String got = download(url, tmp, size, "apkProgress");
                PackageInfo pi = c.getPackageManager().getPackageArchiveInfo(tmp.getAbsolutePath(), 0);
                if (sha != null && !sha.isEmpty() && !sha.equalsIgnoreCase(got)) {
                    r.put("status", "badfile");
                    r.put("message", "The file didn't match its fingerprint.");
                } else if (pi == null || !c.getPackageName().equals(pi.packageName)) {
                    r.put("status", "badfile");
                    r.put("message", "The file isn't Turnaround.");
                } else if (PackageInfoCompat.getLongVersionCode(pi) <= installedBuild(c)) {
                    r.put("status", "old");
                } else if (!tmp.renameTo(fin)) {
                    r.put("status", "error");
                    r.put("message", "Could not keep the file.");
                } else {
                    r.put("status", "downloaded");
                    r.put("versionCode", PackageInfoCompat.getLongVersionCode(pi));
                    r.put("versionName", pi.versionName);
                }
            } catch (Exception e) {
                r.put("status", "error");
                r.put("message", String.valueOf(e));
            }
            call.resolve(r);
        }, "turnaround-apk-download").start();
    }

    @PluginMethod
    public void installApk(PluginCall call) {
        Context c = getContext();
        JSObject r = new JSObject();
        File f = new File(updateDir(), "update.apk");
        if (!f.isFile()) {
            r.put("status", "nofile");
            call.resolve(r);
            return;
        }
        if (!c.getPackageManager().canRequestPackageInstalls()) {
            /* the one-time switch: "Allow from this source" for Turnaround, in Android's own settings */
            Intent i = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + c.getPackageName()));
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            c.startActivity(i);
            r.put("status", "needsPermission");
            call.resolve(r);
            return;
        }
        try {
            PackageInstaller pi = c.getPackageManager().getPackageInstaller();
            PackageInstaller.SessionParams p = new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
            p.setAppPackageName(c.getPackageName());
            /* Android 12 and later: no question at all when this app installed the version being replaced */
            if (Build.VERSION.SDK_INT >= 31) p.setRequireUserAction(PackageInstaller.SessionParams.USER_ACTION_NOT_REQUIRED);
            int id = pi.createSession(p);
            try (PackageInstaller.Session s = pi.openSession(id)) {
                try (InputStream in = new FileInputStream(f); OutputStream out = s.openWrite("turnaround", 0, f.length())) {
                    byte[] buf = new byte[64 * 1024];
                    int n;
                    while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
                    s.fsync(out);
                }
                int flags = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0);
                PendingIntent pend = PendingIntent.getBroadcast(c, id, new Intent(c, InstallReceiver.class), flags);
                s.commit(pend.getIntentSender());
            }
            r.put("status", "installing");
        } catch (Exception e) {
            r.put("status", "error");
            r.put("message", String.valueOf(e));
        }
        call.resolve(r);
    }

    /** From InstallReceiver: what Android's installer said. */
    static void installResult(String status, String message) {
        if (instance == null) return;
        JSObject o = new JSObject();
        o.put("status", status);
        o.put("message", message == null ? "" : message);
        instance.notifyListeners("installResult", o);
    }

    /* ---------------------------------------------------------------- downloads */

    private HttpURLConnection open(String url) throws Exception {
        if (!url.startsWith("https://") && !(debuggable() && url.startsWith("http://"))) throw new Exception("only https downloads");
        HttpURLConnection h = (HttpURLConnection) new URL(url).openConnection();
        h.setConnectTimeout(10000);
        h.setReadTimeout(20000);
        h.setInstanceFollowRedirects(true);
        h.setRequestProperty("Cache-Control", "no-cache");
        if (h.getResponseCode() != 200) throw new Exception("HTTP " + h.getResponseCode() + " for " + url);
        return h;
    }

    private byte[] fetch(String url, int max) throws Exception {
        HttpURLConnection h = open(url);
        try (InputStream in = h.getInputStream()) {
            java.io.ByteArrayOutputStream out = new java.io.ByteArrayOutputStream();
            byte[] buf = new byte[16 * 1024];
            int n;
            while ((n = in.read(buf)) > 0) {
                out.write(buf, 0, n);
                if (out.size() > max) throw new Exception("too big");
            }
            return out.toByteArray();
        } finally {
            h.disconnect();
        }
    }

    /** Saves url to dest and returns its SHA-256 (hex). With an event name, tells the page how far it has got. */
    private String download(String url, File dest, Long expected, String event) throws Exception {
        HttpURLConnection h = open(url);
        MessageDigest md = MessageDigest.getInstance("SHA-256");
        long total = expected != null && expected > 0 ? expected : h.getContentLengthLong();
        long done = 0, last = 0;
        try (InputStream in = h.getInputStream(); OutputStream out = new FileOutputStream(dest)) {
            byte[] buf = new byte[64 * 1024];
            int n;
            while ((n = in.read(buf)) > 0) {
                out.write(buf, 0, n);
                md.update(buf, 0, n);
                done += n;
                if (event != null && System.currentTimeMillis() - last > 250) {
                    last = System.currentTimeMillis();
                    JSObject o = new JSObject();
                    o.put("done", done);
                    o.put("total", total);
                    notifyListeners(event, o);
                }
            }
        } finally {
            h.disconnect();
        }
        StringBuilder sb = new StringBuilder();
        for (byte b : md.digest()) sb.append(String.format("%02x", b));
        return sb.toString();
    }
}
