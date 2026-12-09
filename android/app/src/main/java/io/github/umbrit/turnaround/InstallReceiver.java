package io.github.umbrit.turnaround;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInstaller;

/** Android's installer reports back here (see LiveUpdatePlugin.installApk). */
public class InstallReceiver extends BroadcastReceiver {

    @Override
    @SuppressWarnings("deprecation")
    public void onReceive(Context context, Intent intent) {
        int status = intent.getIntExtra(PackageInstaller.EXTRA_STATUS, PackageInstaller.STATUS_FAILURE);
        String message = intent.getStringExtra(PackageInstaller.EXTRA_STATUS_MESSAGE);
        if (status == PackageInstaller.STATUS_PENDING_USER_ACTION) {
            /* Android wants the player's yes (the first time, or when this app didn't install the version it replaces) */
            Intent confirm = intent.getParcelableExtra(Intent.EXTRA_INTENT);
            if (confirm != null) {
                confirm.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                context.startActivity(confirm);
            }
            LiveUpdatePlugin.installResult("prompted", message);
        } else if (status == PackageInstaller.STATUS_SUCCESS) {
            LiveUpdatePlugin.installResult("done", message);
        } else {
            LiveUpdatePlugin.installResult("failed", message);
        }
    }
}
