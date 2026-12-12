package io.github.umbrit.turnaround;

import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.util.Base64;
import androidx.core.content.FileProvider;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileOutputStream;

/**
 * Opens the phone's share sheet with the result picture (a PNG the page drew), plus the result text.
 * The picture is written to the app's cache and handed over through the FileProvider already in the manifest.
 */
@CapacitorPlugin(name = "ShareImage")
public class ShareImagePlugin extends Plugin {

    @PluginMethod
    public void share(PluginCall call) {
        try {
            String data = call.getString("data");
            if (data == null || data.isEmpty()) {
                call.reject("no picture");
                return;
            }
            String name = call.getString("name", "turnaround.png").replaceAll("[^A-Za-z0-9._-]", "-");
            if (!name.endsWith(".png")) name = name + ".png";
            Context ctx = getContext();
            File dir = new File(ctx.getCacheDir(), "share");
            if (!dir.exists() && !dir.mkdirs()) {
                call.reject("no folder");
                return;
            }
            File[] old = dir.listFiles();
            if (old != null) for (File f : old) f.delete();
            File file = new File(dir, name);
            try (FileOutputStream out = new FileOutputStream(file)) {
                out.write(Base64.decode(data, Base64.DEFAULT));
            }
            Uri uri = FileProvider.getUriForFile(ctx, ctx.getPackageName() + ".fileprovider", file);
            Intent send = new Intent(Intent.ACTION_SEND);
            send.setType("image/png");
            send.putExtra(Intent.EXTRA_STREAM, uri);
            send.putExtra(Intent.EXTRA_TEXT, call.getString("text", ""));
            send.putExtra(Intent.EXTRA_SUBJECT, call.getString("title", "Turnaround"));
            send.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            Intent chooser = Intent.createChooser(send, call.getString("title", "Share"));
            chooser.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            getActivity().startActivity(chooser);
            call.resolve();
        } catch (Exception e) {
            call.reject("share failed: " + e.getMessage());
        }
    }
}
