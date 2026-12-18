package io.github.umbrit.turnaround;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import android.widget.RemoteViews;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.TimeZone;

/**
 * The home-screen widget: whether today's Daily Case is played, and the streak. Tapping it opens the app.
 * The page tells this plugin the facts whenever they may have changed (day = the phone's local day number, played,
 * streak as the page counts it: up to today if played, else up to yesterday). The widget draws from that saved note
 * and checks it against the clock itself, so a widget left alone overnight shows "Not played" for the new day and drops
 * the streak once a whole day has been missed, without the app having to run.
 */
@CapacitorPlugin(name = "Widget")
public class WidgetPlugin extends Plugin {

    static final String PREFS = "turnaround.widget";

    @PluginMethod
    public void update(PluginCall call) {
        Context ctx = getContext();
        ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit()
            .putLong("day", call.getData().optLong("day", -1))
            .putBoolean("played", call.getBoolean("played", false))
            .putInt("streak", call.getInt("streak", 0))
            .apply();
        Provider.refresh(ctx);
        call.resolve();
    }

    @PluginMethod
    public void status(PluginCall call) {
        Context ctx = getContext();
        JSObject r = new JSObject();
        r.put("placed", Provider.ids(ctx).length);
        r.put("canPin", Build.VERSION.SDK_INT >= 26 && AppWidgetManager.getInstance(ctx).isRequestPinAppWidgetSupported());
        r.put("text", Provider.state(ctx)[0] + " | " + Provider.state(ctx)[1]);
        call.resolve(r);
    }

    /** Asks the launcher to put the widget on the home screen (it shows its own confirmation); resolves { asked }. */
    @PluginMethod
    public void pin(PluginCall call) {
        Context ctx = getContext();
        AppWidgetManager m = AppWidgetManager.getInstance(ctx);
        boolean ok = Build.VERSION.SDK_INT >= 26 && m.isRequestPinAppWidgetSupported()
            && m.requestPinAppWidget(new ComponentName(ctx, Provider.class), null, null);
        JSObject r = new JSObject();
        r.put("asked", ok);
        call.resolve(r);
    }

    public static class Provider extends AppWidgetProvider {

        static int[] ids(Context ctx) {
            return AppWidgetManager.getInstance(ctx).getAppWidgetIds(new ComponentName(ctx, Provider.class));
        }

        static long today() {
            long now = System.currentTimeMillis();
            return Math.floorDiv(now + TimeZone.getDefault().getOffset(now), 86400000L);
        }

        /** { headline, streak line } for right now, from the page's last note and the clock. */
        static String[] state(Context ctx) {
            SharedPreferences p = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
            long day = p.getLong("day", -1), now = today();
            boolean played = p.getBoolean("played", false);
            int streak = p.getInt("streak", 0);
            if (day < 0) return new String[] { "Open Turnaround", "Today’s case is waiting" };
            long last = played ? day : day - 1; /* the last day the streak covers */
            int alive = now - last <= 1 ? streak : 0;
            boolean doneToday = played && day == now;
            String line = alive > 0 ? alive + " day streak" : "Start a streak today";
            if (!doneToday && alive > 0) line = alive + " day streak at stake";
            return new String[] { doneToday ? "Today’s case: done" : "Today’s case: not played", doneToday && alive == 0 ? "Come back tomorrow" : line };
        }

        static void refresh(Context ctx) {
            AppWidgetManager m = AppWidgetManager.getInstance(ctx);
            int[] ids = ids(ctx);
            if (ids.length > 0) draw(ctx, m, ids);
        }

        static void draw(Context ctx, AppWidgetManager m, int[] ids) {
            String[] s = state(ctx);
            boolean done = s[0].endsWith("done");
            Intent open = ctx.getPackageManager().getLaunchIntentForPackage(ctx.getPackageName());
            PendingIntent tap = open == null ? null : PendingIntent.getActivity(ctx, 0, open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
            for (int id : ids) {
                RemoteViews v = new RemoteViews(ctx.getPackageName(), R.layout.widget_today);
                v.setTextViewText(R.id.widget_head, s[0]);
                v.setTextViewText(R.id.widget_line, s[1]);
                v.setTextViewText(R.id.widget_badge, done ? "✓" : "▶");
                v.setContentDescription(R.id.widget_root, "Turnaround. " + s[0] + ". " + s[1] + ". Opens the app.");
                if (tap != null) v.setOnClickPendingIntent(R.id.widget_root, tap);
                m.updateAppWidget(id, v);
            }
        }

        @Override
        public void onUpdate(Context ctx, AppWidgetManager m, int[] ids) {
            draw(ctx, m, ids);
        }

        /** The phone's clock or day changed (or the app was updated): redraw against the new day. */
        @Override
        public void onReceive(Context ctx, Intent intent) {
            super.onReceive(ctx, intent);
            String a = intent == null ? null : intent.getAction();
            if (Intent.ACTION_DATE_CHANGED.equals(a) || Intent.ACTION_TIME_CHANGED.equals(a) || Intent.ACTION_TIMEZONE_CHANGED.equals(a)
                || Intent.ACTION_MY_PACKAGE_REPLACED.equals(a)) refresh(ctx);
        }
    }
}
