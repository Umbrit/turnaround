package io.github.umbrit.turnaround;

import android.content.pm.ActivityInfo;
import android.content.res.Configuration;
import android.os.Bundle;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import androidx.annotation.NonNull;
import androidx.webkit.WebSettingsCompat;
import androidx.webkit.WebViewFeature;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        // Live updates and app updates (LiveUpdatePlugin): decide which page Capacitor serves before it starts.
        LiveUpdatePlugin.preflight(this);
        registerPlugin(LiveUpdatePlugin.class);
        registerPlugin(ShareImagePlugin.class);
        registerPlugin(ReminderPlugin.class);
        registerPlugin(WidgetPlugin.class);
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        // Every screen is laid out to fit a phone held upright, so phones stay in portrait.
        // Tablets and foldables turn freely (Android 16 and later ignore this on large screens anyway).
        if (getResources().getConfiguration().smallestScreenWidthDp < 600) {
            setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
        }
        followNightMode(getResources().getConfiguration());
    }

    @Override
    public void onConfigurationChanged(@NonNull Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        followNightMode(newConfig);
    }

    /**
     * The page has its own dark look, chosen by the CSS media query prefers-color-scheme. Recent WebViews answer it
     * from the app's DayNight theme. WebViews from before Android 13's model (version 104 and older, such as Android
     * 12's own) answer "dark" only under force dark, so turn that on and off with the phone's setting and let the page
     * darken itself, with no automatic darkening. Recent WebViews ignore both calls.
     */
    @SuppressWarnings("deprecation")
    private void followNightMode(Configuration config) {
        WebView webView = getBridge() != null ? getBridge().getWebView() : null;
        if (webView == null) return;
        boolean night = (config.uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
        if (WebViewFeature.isFeatureSupported(WebViewFeature.FORCE_DARK_STRATEGY)) {
            WebSettingsCompat.setForceDarkStrategy(webView.getSettings(), WebSettingsCompat.DARK_STRATEGY_WEB_THEME_DARKENING_ONLY);
        }
        if (WebViewFeature.isFeatureSupported(WebViewFeature.FORCE_DARK)) {
            WebSettingsCompat.setForceDark(
                webView.getSettings(),
                night ? WebSettingsCompat.FORCE_DARK_ON : WebSettingsCompat.FORCE_DARK_OFF
            );
        }
    }
}
