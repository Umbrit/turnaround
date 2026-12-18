package io.github.umbrit.turnaround;

import android.Manifest;
import android.app.AlarmManager;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

/**
 * The daily reminder: one notification a day at the time the player chose.
 * The page tells this plugin the next moment to fire (tomorrow when today's case is already played) and the words to
 * show (it knows the streak). Each time a reminder fires, the next one is set for the same time tomorrow with the same
 * kind of words, so it keeps going even if the app is not opened. A restart of the phone sets it again (Boot below).
 * Uses an inexact alarm: no special permission, may arrive a few minutes late. Android 13 and later ask once to allow notifications.
 */
@CapacitorPlugin(
    name = "Reminder",
    permissions = { @Permission(alias = "notifications", strings = { Manifest.permission.POST_NOTIFICATIONS }) }
)
public class ReminderPlugin extends Plugin {

    static final String PREFS = "turnaround.reminder";
    static final String CHANNEL = "daily";
    static final int ID = 7001;
    static final long DAY = 24L * 60 * 60 * 1000;

    private boolean allowed() {
        if (Build.VERSION.SDK_INT < 33) return NotificationManagerCompat.from(getContext()).areNotificationsEnabled();
        return getPermissionState("notifications") == PermissionState.GRANTED && NotificationManagerCompat.from(getContext()).areNotificationsEnabled();
    }

    @PluginMethod
    public void status(PluginCall call) {
        SharedPreferences p = getContext().getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        JSObject r = new JSObject();
        r.put("allowed", allowed());
        r.put("scheduled", p.getBoolean("on", false));
        r.put("at", p.getLong("at", 0));
        call.resolve(r);
    }

    /** Asks for the notification permission when it is needed (Android 13+); answers { allowed }. */
    @PluginMethod
    public void ask(PluginCall call) {
        if (Build.VERSION.SDK_INT >= 33 && getPermissionState("notifications") != PermissionState.GRANTED) {
            requestPermissionForAlias("notifications", call, "askDone");
        } else {
            JSObject r = new JSObject();
            r.put("allowed", allowed());
            call.resolve(r);
        }
    }

    @PermissionCallback
    private void askDone(PluginCall call) {
        JSObject r = new JSObject();
        r.put("allowed", allowed());
        call.resolve(r);
    }

    /** schedule({ at: ms since 1970, hour, minute, title, body, alt }): the next reminder; later ones follow by themselves. */
    @PluginMethod
    public void schedule(PluginCall call) {
        Long at = call.getLong("at");
        if (at == null) {
            call.reject("no time");
            return;
        }
        Context ctx = getContext();
        ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit()
            .putBoolean("on", true)
            .putLong("at", at)
            .putInt("hour", call.getInt("hour", 19))
            .putInt("minute", call.getInt("minute", 0))
            .putString("title", call.getString("title", "Turnaround"))
            .putString("body", call.getString("body", "Today’s case is ready."))
            .putString("alt", call.getString("alt", call.getString("body", "Today’s case is ready.")))
            .apply();
        arm(ctx, at);
        JSObject r = new JSObject();
        r.put("allowed", allowed());
        r.put("at", at);
        call.resolve(r);
    }

    @PluginMethod
    public void cancel(PluginCall call) {
        Context ctx = getContext();
        ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putBoolean("on", false).apply();
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        am.cancel(pending(ctx));
        NotificationManagerCompat.from(ctx).cancel(ID);
        call.resolve();
    }

    /** Shows one right now (a test button), through the same path as the real one. */
    @PluginMethod
    public void test(PluginCall call) {
        if (!allowed()) {
            call.reject("notifications are off");
            return;
        }
        show(getContext(), call.getString("title", "Turnaround"), call.getString("body", "Today’s case is ready."));
        call.resolve();
    }

    static PendingIntent pending(Context ctx) {
        Intent i = new Intent(ctx, Fire.class);
        return PendingIntent.getBroadcast(ctx, ID, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    /** The next hour:minute on the clock after `after`, so a daylight saving change cannot move the reminder by an hour. */
    static long nextAfter(long after, int hour, int minute) {
        java.util.Calendar c = java.util.Calendar.getInstance();
        c.setTimeInMillis(after);
        c.set(java.util.Calendar.HOUR_OF_DAY, hour);
        c.set(java.util.Calendar.MINUTE, minute);
        c.set(java.util.Calendar.SECOND, 0);
        c.set(java.util.Calendar.MILLISECOND, 0);
        while (c.getTimeInMillis() <= after) c.add(java.util.Calendar.DAY_OF_YEAR, 1);
        return c.getTimeInMillis();
    }

    static void arm(Context ctx, long at) {
        AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
        am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pending(ctx));
    }

    static void show(Context ctx, String title, String body) {
        NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm.getNotificationChannel(CHANNEL) == null) {
            nm.createNotificationChannel(new NotificationChannel(CHANNEL, "Daily reminder", NotificationManager.IMPORTANCE_DEFAULT));
        }
        Intent open = new Intent(ctx, MainActivity.class);
        open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent tap = PendingIntent.getActivity(ctx, ID, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        NotificationCompat.Builder b = new NotificationCompat.Builder(ctx, CHANNEL)
            .setSmallIcon(R.drawable.ic_stat_turnaround)
            .setContentTitle(title)
            .setContentText(body)
            .setStyle(new NotificationCompat.BigTextStyle().bigText(body))
            .setColor(0xFF2448FF)
            .setAutoCancel(true)
            .setContentIntent(tap);
        try {
            NotificationManagerCompat.from(ctx).notify(ID, b.build());
        } catch (SecurityException e) {
            // notifications were switched off since: nothing to show
        }
    }

    /** The alarm: show the reminder, then set tomorrow's at the same time. */
    public static class Fire extends BroadcastReceiver {
        @Override
        public void onReceive(Context ctx, Intent intent) {
            SharedPreferences p = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
            if (!p.getBoolean("on", false)) return;
            long at = p.getLong("at", 0);
            long now = System.currentTimeMillis();
            // the phone may have been asleep or off: a reminder far too late is skipped, not shown at a silly hour
            boolean late = now - at > 3L * 60 * 60 * 1000;
            if (!late) show(ctx, p.getString("title", "Turnaround"), p.getString("body", "Today’s case is ready."));
            long next = nextAfter(Math.max(at, now), p.getInt("hour", 19), p.getInt("minute", 0));
            p.edit().putLong("at", next).putString("body", p.getString("alt", "Today’s case is ready.")).apply();
            arm(ctx, next);
        }
    }

    /** After a restart or an app update the alarm is gone: set it again. */
    public static class Boot extends BroadcastReceiver {
        @Override
        public void onReceive(Context ctx, Intent intent) {
            SharedPreferences p = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
            if (!p.getBoolean("on", false)) return;
            long at = p.getLong("at", 0);
            long now = System.currentTimeMillis();
            if (at <= now) at = nextAfter(now, p.getInt("hour", 19), p.getInt("minute", 0));
            p.edit().putLong("at", at).apply();
            arm(ctx, at);
        }
    }
}
