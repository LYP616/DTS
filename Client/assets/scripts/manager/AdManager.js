/**
 * AdManager - Google AdMob 广告管理器（Cocos Creator 2.x / jsb）
 *
 * 原生 Android 通过 jsb.reflection 调用 org.cocos2dx.javascript.AdMobPlugin，
 * 广告结果由原生层回调 window.onAdMobResult({type, event, ok, error})。
 *
 * Web / 编辑器环境下自动模拟成功，便于在预览环境调试游戏流程。
 *
 * 使用方式（全局单例 window.AdManager）：
 *   window.AdManager.showRewarded(onSuccess, onError)   // 激励视频
 *   window.AdManager.showInterstitial(onDismiss)          // 插屏
 *   window.AdManager.showBanner('bottom' | 'top')         // 横幅
 *   window.AdManager.hideBanner()
 */
module.exports = cc.Class({
    name: "AdManager",

    properties: {
        isNative: false,
    },

    ctor() {
        this.isNative = cc.sys.isNative && typeof jsb !== 'undefined' && jsb.reflection;
        this._pendingRewarded = null;
        this._pendingInterstitial = null;
        this._rewardEarned = false;

        if (this.isNative && !window.onAdMobResult) {
            const self = this;
            window.onAdMobResult = function (result) {
                self._onResult(result);
            };
        }
    },

    /**
     * 初始化：预加载插屏和激励视频
     */
    init(callback) {
        if (this.isNative) {
            try {
                jsb.reflection.callStaticMethod(
                    'org/cocos2dx/javascript/AdMobPlugin',
                    'loadInterstitial', '()V');
                jsb.reflection.callStaticMethod(
                    'org/cocos2dx/javascript/AdMobPlugin',
                    'loadRewarded', '()V');
            } catch (e) {
                console.error('AdManager init failed:', e);
            }
        }
        callback && callback(true);
    },

    // ===================== 横幅 Banner =====================

    showBanner(position) {
        if (!this.isNative) return;
        try {
            jsb.reflection.callStaticMethod(
                'org/cocos2dx/javascript/AdMobPlugin',
                'showBanner', '(Ljava/lang/String;)V', position || 'bottom');
        } catch (e) {
            console.error('showBanner failed:', e);
        }
    },

    hideBanner() {
        if (!this.isNative) return;
        try {
            jsb.reflection.callStaticMethod(
                'org/cocos2dx/javascript/AdMobPlugin',
                'hideBanner', '()V');
        } catch (e) {
            console.error('hideBanner failed:', e);
        }
    },

    // ===================== 激励视频 Rewarded =====================

    /**
     * 展示激励视频
     * @param {Function} onSuccess 看完视频获得奖励时回调
     * @param {Function} onError   未看完/加载失败时回调，参数为错误信息
     */
    showRewarded(onSuccess, onError) {
        if (this._pendingRewarded) {
            onError && onError('An ad is already playing.');
            return;
        }
        if (!this.isNative) {
            // Web / 编辑器：模拟成功，不影响流程调试
            onSuccess && onSuccess();
            return;
        }
        this._pendingRewarded = { onSuccess: onSuccess, onError: onError };
        this._rewardEarned = false;
        try {
            jsb.reflection.callStaticMethod(
                'org/cocos2dx/javascript/AdMobPlugin',
                'showRewarded', '()V');
        } catch (e) {
            this._pendingRewarded = null;
            onError && onError(e.message);
        }
    },

    // ===================== 插屏 Interstitial =====================

    /**
     * 展示插屏广告
     * @param {Function} onDismiss 广告关闭（或未加载）后回调
     */
    showInterstitial(onDismiss) {
        if (!this.isNative) {
            onDismiss && onDismiss();
            return;
        }
        this._pendingInterstitial = { onDismiss: onDismiss };
        try {
            jsb.reflection.callStaticMethod(
                'org/cocos2dx/javascript/AdMobPlugin',
                'showInterstitial', '()V');
        } catch (e) {
            this._pendingInterstitial = null;
            onDismiss && onDismiss();
        }
    },

    // ===================== 原生回调处理 =====================

    _onResult(result) {
        if (!result) return;

        if (result.type === 'rewarded') {
            if (result.event === 'earned') {
                this._rewardEarned = true;
            } else if (result.event === 'dismiss') {
                const p = this._pendingRewarded;
                this._pendingRewarded = null;
                if (p) {
                    if (this._rewardEarned) {
                        p.onSuccess && p.onSuccess();
                    } else {
                        p.onError && p.onError(result.error || 'Video not finished!');
                    }
                }
            } else if (result.event === 'error' || result.event === 'not_ready') {
                const p = this._pendingRewarded;
                this._pendingRewarded = null;
                p && p.onError && p.onError(result.error || 'Rewarded ad not available');
            }
        } else if (result.type === 'interstitial') {
            if (result.event === 'dismiss' || result.event === 'not_ready' || result.event === 'error') {
                const p = this._pendingInterstitial;
                this._pendingInterstitial = null;
                p && p.onDismiss && p.onDismiss();
            }
        }
    },
});
