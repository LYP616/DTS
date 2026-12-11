package org.cocos2dx.javascript;

import android.app.Activity;
import android.content.Intent;
import android.util.Log;

import com.google.android.gms.auth.api.signin.GoogleSignIn;
import com.google.android.gms.auth.api.signin.GoogleSignInAccount;
import com.google.android.gms.auth.api.signin.GoogleSignInClient;
import com.google.android.gms.auth.api.signin.GoogleSignInOptions;
import com.google.android.gms.common.api.ApiException;
import com.google.android.gms.tasks.Task;

import org.cocos2dx.lib.Cocos2dxHelper;
import org.cocos2dx.lib.Cocos2dxJavascriptJavaBridge;
import org.json.JSONObject;

/**
 * Native Google Sign-In bridge (legacy GoogleSignIn API, play-services-auth).
 * JS calls beginSignIn(serverClientId) via jsb.reflection; the resulting idToken
 * is pushed back to window.onGoogleNativeResult({...}).
 */
public final class GoogleSignInPlugin {

    private static final String TAG = "GoogleSignInPlugin";
    private static final int RC = 90071;

    private static Activity sActivity;
    private static GoogleSignInClient sClient;
    private static String sServerClientId;

    private GoogleSignInPlugin() {
    }

    public static void setActivity(Activity activity) {
        sActivity = activity;
    }

    // Called from JS. Must be dispatched to the UI thread to start the sign-in Activity.
    public static void beginSignIn(final String serverClientId) {
        sServerClientId = serverClientId;
        final Activity activity = sActivity;
        if (activity == null) {
            postToJs(false, null, "native activity not ready");
            return;
        }
        activity.runOnUiThread(new Runnable() {
            @Override
            public void run() {
                try {
                    GoogleSignInOptions options = new GoogleSignInOptions.Builder(GoogleSignInOptions.DEFAULT_SIGN_IN)
                            .requestIdToken(serverClientId)
                            .requestEmail()
                            .build();
                    sClient = GoogleSignIn.getClient(activity, options);
                    Intent intent = sClient.getSignInIntent();
                    activity.startActivityForResult(intent, RC);
                } catch (Throwable t) {
                    Log.e(TAG, "beginSignIn failed", t);
                    postToJs(false, null, "beginSignIn failed: " + t.getMessage());
                }
            }
        });
    }

    public static void onActivityResult(int requestCode, int resultCode, Intent data) {
        if (requestCode != RC) {
            return;
        }
        try {
            Task<GoogleSignInAccount> task = GoogleSignIn.getSignedInAccountFromIntent(data);
            GoogleSignInAccount account = task.getResult(ApiException.class);
            String idToken = account.getIdToken();
            if (idToken == null || idToken.isEmpty()) {
                postToJs(false, null, "no idToken returned (check Android OAuth client / SHA-1)");
                return;
            }
            postToJs(true, account, null);
        } catch (ApiException e) {
            Log.e(TAG, "GoogleSignIn ApiException statusCode=" + e.getStatusCode(), e);
            postToJs(false, null, "signIn cancelled or failed (statusCode=" + e.getStatusCode() + ")");
        } catch (Throwable t) {
            Log.e(TAG, "onActivityResult failed", t);
            postToJs(false, null, "onActivityResult failed: " + t.getMessage());
        }
    }

    public static void signOut() {
        final Activity activity = sActivity;
        if (activity == null || sClient == null) {
            return;
        }
        activity.runOnUiThread(new Runnable() {
            @Override
            public void run() {
                try {
                    sClient.signOut();
                } catch (Throwable ignored) {
                }
            }
        });
    }

    private static void postToJs(boolean ok, GoogleSignInAccount account, String error) {
        try {
            JSONObject json = new JSONObject();
            json.put("ok", ok);
            if (ok && account != null) {
                json.put("idToken", account.getIdToken());
                json.put("id", account.getId());
                json.put("email", account.getEmail());
                json.put("name", account.getDisplayName());
                json.put("picture", account.getPhotoUrl() != null ? account.getPhotoUrl().toString() : "");
            }
            if (error != null) {
                json.put("error", error);
            }
            final String js = "window.onGoogleNativeResult && window.onGoogleNativeResult(" + json.toString() + ")";
            Cocos2dxHelper.runOnGLThread(new Runnable() {
                @Override
                public void run() {
                    Cocos2dxJavascriptJavaBridge.evalString(js);
                }
            });
        } catch (Throwable t) {
            Log.e(TAG, "postToJs failed", t);
        }
    }
}
