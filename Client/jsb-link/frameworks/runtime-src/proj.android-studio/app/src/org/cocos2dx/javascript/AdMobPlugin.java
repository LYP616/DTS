package org.cocos2dx.javascript;

import com.mhhy.dts.BuildConfig;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.DialogInterface;
import android.graphics.Color;
import android.util.Log;
import android.view.Gravity;
import android.view.View;
import android.widget.FrameLayout;

import com.google.android.gms.ads.AdError;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.AdSize;
import com.google.android.gms.ads.AdView;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.OnUserEarnedRewardListener;
import com.google.android.gms.ads.initialization.InitializationStatus;
import com.google.android.gms.ads.initialization.OnInitializationCompleteListener;
import com.google.android.gms.ads.interstitial.InterstitialAd;
import com.google.android.gms.ads.interstitial.InterstitialAdLoadCallback;
import com.google.android.gms.ads.rewarded.RewardItem;
import com.google.android.gms.ads.rewarded.RewardedAd;
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback;

import org.cocos2dx.lib.Cocos2dxHelper;
import org.cocos2dx.lib.Cocos2dxJavascriptJavaBridge;
import org.json.JSONObject;

/**
 * AdMob native bridge for Cocos Creator 2.x (jsb).
 * JS calls static methods via jsb.reflection; results are pushed back
 * through window.onAdMobResult({type, event, ok, error}).
 *
 * Unit IDs are provided by Gradle. Local builds default to Google's official
 * test inventory; release builds can supply production IDs without changing
 * source code.
 */
public final class AdMobPlugin {
    private static final String TAG = "AdMobPlugin";

    public static final String BANNER_ID = BuildConfig.ADMOB_BANNER_ID;
    public static final String INTERSTITIAL_ID = BuildConfig.ADMOB_INTERSTITIAL_ID;
    public static final String REWARDED_ID = BuildConfig.ADMOB_REWARDED_ID;

    private static Activity sActivity;
    private static AdView sBanner;
    private static InterstitialAd sInterstitial;
    private static RewardedAd sRewarded;
    private static boolean sInterstitialLoading = false;
    private static boolean sRewardedLoading = false;
    private static boolean sRewardedRequested = false;
    private static boolean sRewardedShowing = false;
    private static volatile boolean sInitialized = false;

    private AdMobPlugin() {}

    public static void init(Activity activity) {
        sActivity = activity;
        ConsentManager.gatherConsent(activity, new Runnable() {
            @Override
            public void run() {
                initializeMobileAds();
            }
        });
    }

    private static void initializeMobileAds() {
        if (sActivity == null || sInitialized) return;
        MobileAds.initialize(sActivity, new OnInitializationCompleteListener() {
            @Override
            public void onInitializationComplete(InitializationStatus status) {
                Log.d(TAG, "MobileAds initialized");
                sInitialized = true;
                loadInterstitial();
                loadRewarded();
            }
        });
    }

    // ===================== Banner =====================

    public static void showBanner(final String position) {
        if (sActivity == null || !sInitialized) return;
        sActivity.runOnUiThread(new Runnable() {
            @Override
            public void run() {
                try {
                    if (sBanner == null) {
                        sBanner = new AdView(sActivity);
                        int widthDp = (int) (sActivity.getResources().getDisplayMetrics().widthPixels
                                / sActivity.getResources().getDisplayMetrics().density);
                        sBanner.setAdSize(AdSize.getCurrentOrientationAnchoredAdaptiveBannerAdSize(
                                sActivity, widthDp));
                        sBanner.setAdUnitId(BANNER_ID);
                        sBanner.setBackgroundColor(Color.TRANSPARENT);
                        FrameLayout.LayoutParams params = new FrameLayout.LayoutParams(
                                FrameLayout.LayoutParams.MATCH_PARENT,
                                FrameLayout.LayoutParams.WRAP_CONTENT);
                        params.gravity = "top".equals(position) ? Gravity.TOP : Gravity.BOTTOM;
                        FrameLayout root = (FrameLayout) sActivity.findViewById(android.R.id.content);
                        root.addView(sBanner, params);
                    }
                    sBanner.setVisibility(View.VISIBLE);
                    sBanner.loadAd(new AdRequest.Builder().build());
                } catch (Throwable t) {
                    Log.e(TAG, "showBanner failed", t);
                }
            }
        });
    }

    public static void hideBanner() {
        if (sActivity == null || sBanner == null) return;
        sActivity.runOnUiThread(new Runnable() {
            @Override
            public void run() {
                try { sBanner.setVisibility(View.GONE); } catch (Throwable ignored) {}
            }
        });
    }

    public static void showPrivacyOptions() {
        if (sActivity != null) ConsentManager.showPrivacyOptions(sActivity);
    }

    // ===================== Interstitial =====================

    public static void loadInterstitial() {
        if (sActivity == null || !sInitialized || sInterstitialLoading) return;
        sInterstitialLoading = true;
        sActivity.runOnUiThread(new Runnable() {
            @Override
            public void run() {
                InterstitialAd.load(sActivity, INTERSTITIAL_ID,
                        new AdRequest.Builder().build(),
                        new InterstitialAdLoadCallback() {
                            @Override
                            public void onAdLoaded(InterstitialAd ad) {
                                sInterstitial = ad;
                                sInterstitialLoading = false;
                                Log.d(TAG, "Interstitial loaded");
                            }
                            @Override
                            public void onAdFailedToLoad(LoadAdError err) {
                                sInterstitial = null;
                                sInterstitialLoading = false;
                                Log.d(TAG, "Interstitial load failed: " + err.getMessage());
                            }
                        });
            }
        });
    }

    public static void showInterstitial() {
        if (sActivity == null) return;
        sActivity.runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (sInterstitial != null) {
                    sInterstitial.setFullScreenContentCallback(new FullScreenContentCallback() {
                        @Override
                        public void onAdDismissedFullScreenContent() {
                            sInterstitial = null;
                            loadInterstitial();
                            postToJs("interstitial", "dismiss", true, null);
                        }
                        @Override
                        public void onAdFailedToShowFullScreenContent(AdError err) {
                            sInterstitial = null;
                            postToJs("interstitial", "error", false, err.getMessage());
                        }
                    });
                    sInterstitial.show(sActivity);
                } else {
                    postToJs("interstitial", "not_ready", false, "interstitial not loaded");
                    loadInterstitial();
                }
            }
        });
    }

    // ===================== Rewarded =====================

    public static void loadRewarded() {
        if (sActivity == null || !sInitialized || sRewardedLoading) return;
        sRewardedLoading = true;
        sActivity.runOnUiThread(new Runnable() {
            @Override
            public void run() {
                RewardedAd.load(sActivity, REWARDED_ID,
                        new AdRequest.Builder().build(),
                        new RewardedAdLoadCallback() {
                            @Override
                            public void onAdLoaded(RewardedAd ad) {
                                sRewarded = ad;
                                sRewardedLoading = false;
                                Log.d(TAG, "Rewarded loaded");
                                if (sRewardedRequested) showRewarded();
                            }
                            @Override
                            public void onAdFailedToLoad(LoadAdError err) {
                                sRewarded = null;
                                sRewardedLoading = false;
                                Log.e(TAG, "Rewarded load failed: " + err.toString());
                                if (sRewardedRequested) {
                                    sRewardedRequested = false;
                                    reportRewardedError("load", err);
                                }
                            }
                        });
            }
        });
    }

    public static void showRewarded() {
        if (sActivity == null) {
            postToJs("rewarded", "error", false, "Ads are initializing. Please try again.");
            return;
        }
        sActivity.runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (sRewardedShowing) return;
                if (sRewarded != null) {
                    sRewardedRequested = false;
                    sRewardedShowing = true;
                    final RewardedAd ad = sRewarded;
                    sRewarded = null;
                    ad.setFullScreenContentCallback(new FullScreenContentCallback() {
                        @Override
                        public void onAdDismissedFullScreenContent() {
                            sRewardedShowing = false;
                            loadRewarded();
                            postToJs("rewarded", "dismiss", true, null);
                        }
                        @Override
                        public void onAdFailedToShowFullScreenContent(AdError err) {
                            sRewardedShowing = false;
                            reportRewardedError("show", err);
                            loadRewarded();
                        }
                    });
                    ad.show(sActivity, new OnUserEarnedRewardListener() {
                        @Override
                        public void onUserEarnedReward(RewardItem reward) {
                            postToJs("rewarded", "earned", true, null);
                        }
                    });
                } else {
                    sRewardedRequested = true;
                    loadRewarded();
                }
            }
        });
    }

    // ===================== JS callback =====================

    // Keep the full SDK error visible in test builds so a phone screenshot or
    // copied text can identify the failure without requiring USB debugging.
    private static void reportRewardedError(String stage, AdError error) {
        final String details = "Stage: " + stage
                + "\nSDK: " + MobileAds.getVersion().toString()
                + "\nCode: " + error.getCode()
                + "\nDomain: " + error.getDomain()
                + "\nMessage: " + error.getMessage()
                + "\nDetails: " + error.toString();
        Log.e(TAG, details);
        postToJs("rewarded", "error", false,
                "Ad " + stage + " failed (code " + error.getCode() + ").");
        if ((sActivity.getApplicationInfo().flags
                & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE) != 0
                && !sActivity.isFinishing() && !sActivity.isDestroyed()) {
            new AlertDialog.Builder(sActivity)
                    .setTitle("Test ad diagnostics")
                    .setMessage(details)
                    .setPositiveButton("Close", null)
                    .setNeutralButton("Copy", new DialogInterface.OnClickListener() {
                        @Override
                        public void onClick(DialogInterface dialog, int which) {
                            ClipboardManager clipboard = (ClipboardManager)
                                    sActivity.getSystemService(Context.CLIPBOARD_SERVICE);
                            if (clipboard != null) {
                                clipboard.setPrimaryClip(ClipData.newPlainText("Ad error", details));
                            }
                        }
                    }).show();
        }
    }

    private static void postToJs(final String type, final String event, final boolean ok, final String error) {
        try {
            JSONObject json = new JSONObject();
            json.put("type", type);
            json.put("event", event);
            json.put("ok", ok);
            if (error != null) json.put("error", error);
            final String js = "window.onAdMobResult && window.onAdMobResult(" + json.toString() + ")";
            Cocos2dxHelper.runOnGLThread(new Runnable() {
                @Override
                public void run() {
                    try { Cocos2dxJavascriptJavaBridge.evalString(js); } catch (Throwable ignored) {}
                }
            });
        } catch (Throwable t) {
            Log.e(TAG, "postToJs failed", t);
        }
    }
}
