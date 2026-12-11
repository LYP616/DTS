package org.cocos2dx.javascript;

import android.app.Activity;
import android.util.Log;

import com.google.android.ump.ConsentInformation;
import com.google.android.ump.ConsentRequestParameters;
import com.google.android.ump.FormError;
import com.google.android.ump.UserMessagingPlatform;

/** Obtains and maintains Google UMP consent before any ad request is made. */
public final class ConsentManager {
    private static final String TAG = "ConsentManager";
    private static ConsentInformation consentInformation;
    private static boolean started;

    private ConsentManager() {}

    public static void gatherConsent(final Activity activity, final Runnable onAdsAllowed) {
        if (started) {
            if (consentInformation != null && consentInformation.canRequestAds()) onAdsAllowed.run();
            return;
        }
        started = true;
        consentInformation = UserMessagingPlatform.getConsentInformation(activity);
        ConsentRequestParameters parameters = new ConsentRequestParameters.Builder().build();
        consentInformation.requestConsentInfoUpdate(
                activity,
                parameters,
                () -> {
                    if (consentInformation.canRequestAds()) onAdsAllowed.run();
                    UserMessagingPlatform.loadAndShowConsentFormIfRequired(activity, formError -> {
                        if (formError != null) Log.w(TAG, "Consent form unavailable: " + formError.getMessage());
                        if (consentInformation.canRequestAds()) onAdsAllowed.run();
                    });
                },
                requestError -> {
                    Log.w(TAG, "Consent update failed: " + requestError.getMessage());
                    if (consentInformation.canRequestAds()) onAdsAllowed.run();
                });
    }

    public static void showPrivacyOptions(Activity activity) {
        if (consentInformation == null
                || consentInformation.getPrivacyOptionsRequirementStatus()
                != ConsentInformation.PrivacyOptionsRequirementStatus.REQUIRED) return;
        UserMessagingPlatform.showPrivacyOptionsForm(activity, formError -> {
            if (formError != null) Log.w(TAG, "Privacy options unavailable: " + formError.getMessage());
        });
    }
}
