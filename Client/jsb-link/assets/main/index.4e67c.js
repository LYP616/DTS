window.__require = function e(a, t, i) {
function n(s, r) {
if (!t[s]) {
if (!a[s]) {
var c = s.split("/");
c = c[c.length - 1];
if (!a[c]) {
var l = "function" == typeof __require && __require;
if (!r && l) return l(c, !0);
if (o) return o(c, !0);
throw new Error("Cannot find module '" + s + "'");
}
s = c;
}
var p = t[s] = {
exports: {}
};
a[s][0].call(p.exports, function(e) {
return n(a[s][1][e] || e);
}, p, p.exports, e, a, t, i);
}
return t[s].exports;
}
for (var o = "function" == typeof __require && __require, s = 0; s < i.length; s++) n(i[s]);
return n;
}({
ActivityPopup: [ function(e, a) {
"use strict";
cc._RF.push(a, "333caQGbP1Ar6WkFo6uBN3w", "ActivityPopup");
cc.Class({
extends: cc.Component,
properties: {
page1: cc.Node,
page2: cc.Node,
btn1: cc.Node,
btn2: cc.Node,
activeProgress: cc.ProgressBar,
progressBtnGroup: cc.Node,
activeUI: cc.Label,
curPageIndex: 0,
onLineTaskNum: [],
activityTaskNum: [],
activityCoinNum: []
},
onLoad: function() {
var e = GameApp.dataManager.globalData.onLineGiftCurNum;
this.onLineTaskNum = [ e - 10, e - 5, e ];
this.activityTaskNum = GameApp.dataManager.globalData.activityCurNum.concat();
this.activityCoinNum = GameApp.dataManager.globalData.activityCurCoin.concat();
this.btn1Click();
},
btn1Click: function(e) {
if (1 != this.curPageIndex || !e) {
this.curPageIndex = 1;
e && GameApp.audioManager.playEffect("click");
this.btn1.children[0].active = !1;
this.btn1.children[1].active = !0;
this.btn2.children[0].active = !0;
this.btn2.children[1].active = !1;
this.page2.active = !1;
this.showPage1();
}
},
btn2Click: function(e) {
if (2 != this.curPageIndex || !e) {
this.curPageIndex = 2;
e && GameApp.audioManager.playEffect("click");
this.btn1.children[0].active = !0;
this.btn1.children[1].active = !1;
this.btn2.children[0].active = !1;
this.btn2.children[1].active = !0;
this.page1.active = !1;
this.showPage2();
}
},
updateOnlineTask: function() {
var e = !0;
for (var a in this.page1.children) if (2 != GameApp.dataManager.getOnLineGiftsState(a)) {
e = !1;
break;
}
if (e) {
GameApp.dataManager.globalData.onLineGiftCurNum += 15;
cc.sys.localStorage.setItem("EatChicken_onLineGiftCurNum", GameApp.dataManager.globalData.onLineGiftCurNum);
var t = GameApp.dataManager.globalData.onLineGiftCurNum;
this.onLineTaskNum = [ t - 10, t - 5, t ];
GameApp.dataManager.setOnLineGiftsState(0, TaskState.Unfinish);
GameApp.dataManager.setOnLineGiftsState(1, TaskState.Unfinish);
GameApp.dataManager.setOnLineGiftsState(2, TaskState.Unfinish);
}
this.updateOnLineTaskShow();
},
updateOnLineTaskShow: function() {
for (var e in this.page1.children) {
this.page1.children[e].children[0].children[0].getComponent(cc.Label).string = "Online: " + this.onLineTaskNum[e] + " min";
this.page1.children[e].children[0].children[1].children[0].getComponent(cc.Label).string = this.onLineTaskNum[e];
}
this.updateOnlineTaskBtnShow();
},
updateOnlineTaskBtnShow: function() {
var e = GameApp.dataManager.getOnlineTimeMinute();
for (var a in this.page1.children) switch (GameApp.dataManager.getOnLineGiftsState(a)) {
case 0:
if (e >= this.onLineTaskNum[a]) {
GameApp.dataManager.setOnLineGiftsState(a, TaskState.Canget);
this.page1.children[a].children[1].children[0].active = !1;
this.page1.children[a].children[1].children[1].active = !0;
this.page1.children[a].children[1].children[2].active = !1;
} else {
this.page1.children[a].children[1].children[0].active = !0;
this.page1.children[a].children[1].children[1].active = !1;
this.page1.children[a].children[1].children[2].active = !1;
}
break;

case 1:
this.page1.children[a].children[1].children[0].active = !1;
this.page1.children[a].children[1].children[1].active = !0;
this.page1.children[a].children[1].children[2].active = !1;
break;

case 2:
this.page1.children[a].children[1].children[0].active = !1;
this.page1.children[a].children[1].children[1].active = !1;
this.page1.children[a].children[1].children[2].active = !0;
}
},
updateActivityTask: function() {
for (var e in this.activityTaskNum) if (2 == GameApp.dataManager.getActivityGiftsState(e)) {
GameApp.dataManager.globalData.activityCurNum[e] += GameApp.dataManager.globalData.activityAddNum[e];
cc.sys.localStorage.setItem("EatChicken_activityCurNum", JSON.stringify(GameApp.dataManager.globalData.activityCurNum));
GameApp.dataManager.globalData.activityCurCoin[e] += GameApp.dataManager.globalData.activityAddCoin[e];
cc.sys.localStorage.setItem("EatChicken_activityCurCoin", JSON.stringify(GameApp.dataManager.globalData.activityCurCoin));
GameApp.dataManager.setActivityGiftsState(e, TaskState.Unfinish);
}
this.activityTaskNum = GameApp.dataManager.globalData.activityCurNum.concat();
this.activityCoinNum = GameApp.dataManager.globalData.activityCurCoin.concat();
this.updateActivityTaskShow();
},
updateActivityTaskShow: function() {
var e = [ "Pistol kills: " + this.activityTaskNum[0], "Total kills: " + this.activityTaskNum[1], "Wins: " + this.activityTaskNum[2] ];
for (var a in this.activityTaskNum) {
this.page2.children[a].children[0].children[0].getComponent(cc.Label).string = e[a];
this.page2.children[a].children[0].children[1].children[0].getComponent(cc.Label).string = this.activityCoinNum[a];
}
this.updateActivityTaskBtnShow();
},
updateActivityTaskBtnShow: function() {
for (var e in this.activityTaskNum) switch (GameApp.dataManager.getActivityGiftsState(e)) {
case 0:
if (GameApp.dataManager.globalData.activityNum[e] >= this.activityTaskNum[e]) {
GameApp.dataManager.setActivityGiftsState(e, TaskState.Canget);
this.page2.children[e].children[1].children[0].active = !1;
this.page2.children[e].children[1].children[1].active = !0;
this.page2.children[e].children[1].children[2].active = !1;
} else {
this.page2.children[e].children[1].children[0].active = !0;
this.page2.children[e].children[1].children[1].active = !1;
this.page2.children[e].children[1].children[2].active = !1;
}
break;

case 1:
this.page2.children[e].children[1].children[0].active = !1;
this.page2.children[e].children[1].children[1].active = !0;
this.page2.children[e].children[1].children[2].active = !1;
break;

case 2:
this.page2.children[e].children[1].children[0].active = !1;
this.page2.children[e].children[1].children[1].active = !1;
this.page2.children[e].children[1].children[2].active = !0;
}
},
showPage1: function() {
this.updateOnlineTask();
this.page1.active = !0;
},
showPage2: function() {
this.updateActivityTask();
this.updateProgressShow();
this.updateProgressBtnShow();
this.page2.active = !0;
},
onLineTaskBtnClick: function(e, a) {
var t = parseInt(a);
if (1 == GameApp.dataManager.getOnLineGiftsState(t - 1)) {
GameApp.dataManager.setOnLineGiftsState(t - 1, TaskState.Got);
GameApp.dataManager.addCoin(this.onLineTaskNum[t - 1]);
GameApp.uiManager.showToast("Received " + this.onLineTaskNum[t - 1] + " coins");
this.updateOnlineTaskBtnShow();
}
},
activityTaskBtnClick: function(e, a) {
var t = parseInt(a);
if (1 == GameApp.dataManager.getActivityGiftsState(t - 1)) {
GameApp.dataManager.setActivityGiftsState(t - 1, TaskState.Got);
GameApp.dataManager.addCoin(this.activityCoinNum[t - 1]);
GameApp.dataManager.addActiveValue(20);
this.updateProgressShow();
GameApp.uiManager.showToast("Received " + this.activityCoinNum[t - 1] + " coins");
this.updateActivityTaskBtnShow();
}
},
updateProgressShow: function() {
this.activeProgress.progress = GameApp.dataManager.globalData.activeValue / 120;
this.activeUI.string = GameApp.dataManager.globalData.activeValue;
},
progressBtnClick: function(e, a) {
var t = parseInt(a);
if (1 == GameApp.dataManager.globalData.progressGifts[t - 1]) {
GameApp.audioManager.playEffect("click");
var i = [ 100, 200, 300, 400 ];
GameApp.dataManager.addCoin(i[t - 1]);
GameApp.uiManager.showToast("Received " + i[t - 1] + " coins");
GameApp.dataManager.setProgressGifts(t - 1, 2);
this.updateProgressBtnShow();
}
},
updateProgressBtnShow: function() {
var e = [ 30, 60, 90, 120 ];
for (var a in e) 0 == GameApp.dataManager.globalData.progressGifts[a] && GameApp.dataManager.globalData.activeValue >= e[a] && GameApp.dataManager.setProgressGifts(a, 1);
for (var a in this.progressBtnGroup.children) if (2 == GameApp.dataManager.globalData.progressGifts[a]) {
this.progressBtnGroup.children[a].children[0].active = !1;
this.progressBtnGroup.children[a].children[1].active = !0;
} else {
this.progressBtnGroup.children[a].children[0].active = !0;
this.progressBtnGroup.children[a].children[1].active = !1;
}
},
closeBtnClick: function() {
GameApp.audioManager.playEffect("click");
GameApp.eventManager.emit(EventNames.EVENT_SHOW_ACTIVITYBTN);
this.node.destroy();
}
});
cc._RF.pop();
}, {} ],
AudioManager: [ function(e, a) {
"use strict";
cc._RF.push(a, "317f3yV6L9IGI9wd41WD/xL", "AudioManager");
cc.Class({
name: "AudioManager",
properties: {
_musicOn: !0,
_musicAudioID: null,
_musicName: "",
_effectOn: !0,
_effectAudioID: null,
_Audios: {
default: {}
}
},
ctor: function() {
cc.game.on(cc.game.EVENT_HIDE, function() {
console.log("cc.audioEngine.pauseAll");
cc.audioEngine.pauseAll();
});
cc.game.on(cc.game.EVENT_SHOW, function() {
console.log("cc.audioEngine.resumeAll");
cc.audioEngine.resumeAll();
});
var e = cc.sys.localStorage.getItem("EatChicken_Sound");
if (null != e && "" != e && null != e) {
e = "true" == e;
this._effectOn = e;
}
},
getMusicName: function(e) {
return cc.AudioClip.raw("resources/audio/music/" + e + ".mp3");
},
getEffectName: function(e) {
return cc.AudioClip.raw("resources/audio/effect/" + e + ".mp3");
},
playMusic: function(e, a) {
var t = this;
if ("" !== e && (this._musicName !== e || a)) {
this._musicName = e;
if (this._musicOn) {
cc.audioEngine.stopMusic(this._musicAudioID);
cc.loader.loadRes("audio/music/" + e + ".mp3", cc.AudioClip, function(e, a) {
t._musicAudioID = cc.audioEngine.playMusic(a, !0, !0);
});
}
}
},
setMusic: function(e) {
this._musicOn = e;
cc.sys.localStorage.setItem("MUSIC_ON", "" + e);
e ? this.playMusic(this._musicName, !0) : cc.audioEngine.stop(this._musicAudioID);
},
playEffect: function(e, a, t) {
var i = this;
if (this._effectOn) {
1 == t && cc.audioEngine.stop(this._effectAudioID);
cc.loader.loadRes("audio/effect/" + e, cc.AudioClip, function(e, n) {
var o = cc.audioEngine.play(n, 2 == t, a || 1);
2 == t && (i._effectAudioID = o);
});
}
},
setEffect: function(e) {
this._effectOn = e;
cc.sys.localStorage.setItem("EatChicken_Sound", "" + e);
e || cc.audioEngine.stop(this._effectAudioID);
}
});
cc._RF.pop();
}, {} ],
AdManager: [ function(require, module, exports) {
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

}, {} ],
BoxUI: [ function(require, module, exports) {
cc._RF.push(module, "c5af8P64uBNMYGlZief5kOA", "BoxUI");
const Utils = require("Utils")

cc.Class({
    extends: cc.Component,

    properties: {
        coinUI: cc.Label,
        needCoinUI: cc.Label,
        box1CoinRewardUI: cc.Label,
        box2CoinRewardUI: cc.Label,

        onceClick: {
            default: true,
            visible: false
        }
    },
    onLoad() {
        GameApp.eventManager.on(EventNames.EVENT_UPDATE_COIN_SHOW, this.updateUIShow.bind(this))
        this.updateUIShow()
    },
    onDestroy() {
        GameApp.eventManager.removeListener(EventNames.EVENT_UPDATE_COIN_SHOW)
    },
    updateUIShow() {
        this.coinUI.string = GameApp.dataManager.userData.coinNum
        this.needCoinUI.string = GameApp.dataManager.userData.box1NeedCoinNum
        this.box1CoinRewardUI.string = GameApp.dataManager.userData.box1RewardCoinNum[0] + '~' + GameApp.dataManager.userData.box1RewardCoinNum[1]
        this.box2CoinRewardUI.string = GameApp.dataManager.userData.box2RewardCoinNum[0] + '~' + GameApp.dataManager.userData.box2RewardCoinNum[1]
    },
    oneBtnClick() {
        if (!this.onceClick) return;
        this.onceClick = false
        GameApp.audioManager.playEffect('click')
        if (GameApp.dataManager.reduceCoin(GameApp.dataManager.userData.box1NeedCoinNum)) {
            GameApp.uiManager.showPopup('OpenBoxPopup', (node) => {
                var getNum = Tools.randomNum(GameApp.dataManager.userData.box1RewardCoinNum[0], GameApp.dataManager.userData.box1RewardCoinNum[1])
                GameApp.dataManager.addCoin(getNum)
                node.getComponent('OpenBoxPopup').init(GameApp.uiManager.boxSkinDataGroup[0], 1, getNum)
                if (GameApp.dataManager.userData.box1NeedCoinNum < 6400) {
                    GameApp.dataManager.userData.box1NeedCoinNum *= 2
                    GameApp.dataManager.userData.box1RewardCoinNum[0] = GameApp.dataManager.userData.box1NeedCoinNum / 2
                    GameApp.dataManager.userData.box1RewardCoinNum[1] = GameApp.dataManager.userData.box1NeedCoinNum * 1.5
                }
                this.updateUIShow()
                this.onceClick = true
            })
        } else {
            this.onceClick = true
            GameApp.uiManager.showToast("Not enough coins!")
        }
    },
    twoBtnClick() {
        if (window.wx) {
            GameApp.uiManager.showToast("Coming Soon!")
            return
        }
        if (!this.onceClick) return;
        this.onceClick = false
        GameApp.audioManager.playEffect('click')
        var self = this
        if (window.tt || cc.sys.isNative) {
            Utils.addVideo("addVideo", function () { //看完了
                self.onceClick = true
                GameApp.dataManager.addPlayedVideoNum()
                GameApp.uiManager.showPopup('OpenBoxPopup', (node) => {
                    var getNum = Tools.randomNum(GameApp.dataManager.userData.box2RewardCoinNum[0], GameApp.dataManager.userData.box2RewardCoinNum[1])
                    GameApp.dataManager.addCoin(getNum)
                    node.getComponent('OpenBoxPopup').init(GameApp.uiManager.boxSkinDataGroup[1], 1, getNum)
                    if (GameApp.dataManager.userData.box2RewardCoinNum[0] < 1400) {
                        GameApp.dataManager.userData.box2RewardCoinNum[0] = Math.floor(GameApp.dataManager.userData.box2RewardCoinNum[0] * 1.5)
                        GameApp.dataManager.userData.box2RewardCoinNum[1] = Math.floor(GameApp.dataManager.userData.box2RewardCoinNum[1] * 1.5)
                    }
                    self.updateUIShow()
                    self.onceClick = true
                })
            }, function (_info) { //没看完
                self.onceClick = true
                _info ? GameApp.uiManager.showToast(_info) : GameApp.uiManager.showToast("Video not finished!")
            })
        } else {
            self.onceClick = true
            GameApp.dataManager.addPlayedVideoNum()
            GameApp.uiManager.showPopup('OpenBoxPopup', (node) => {
                var getNum = Tools.randomNum(GameApp.dataManager.userData.box2RewardCoinNum[0], GameApp.dataManager.userData.box2RewardCoinNum[1])
                GameApp.dataManager.addCoin(getNum)
                node.getComponent('OpenBoxPopup').init(GameApp.uiManager.boxSkinDataGroup[1], 1, getNum)
                if (GameApp.dataManager.userData.box2RewardCoinNum[0] < 1400) {
                    GameApp.dataManager.userData.box2RewardCoinNum[0] = Math.floor(GameApp.dataManager.userData.box2RewardCoinNum[0] * 1.5)
                    GameApp.dataManager.userData.box2RewardCoinNum[1] = Math.floor(GameApp.dataManager.userData.box2RewardCoinNum[1] * 1.5)
                }
                self.updateUIShow()
                self.onceClick = true
            })
        }
    },
    threeBtnClick() {
        if (window.wx) {
            GameApp.uiManager.showToast("Coming Soon!")
            return
        }
        if (!this.onceClick) return;
        this.onceClick = false
        GameApp.audioManager.playEffect('click')
        var self = this

        if (window.tt || cc.sys.isNative) {
            Utils.addVideo("addVideo", function () { //看完了
                self.onceClick = true
                GameApp.dataManager.addPlayedVideoNum()
                var getIndex = Tools.randomNum(26, 30)
                var getNum = 5
                GameApp.dataManager.addPieceNum(getIndex, getNum)
                GameApp.uiManager.showPopup('OpenBoxPopup', (node) => {
                    node.getComponent('OpenBoxPopup').init(GameApp.uiManager.boxSkinDataGroup[2], 2, getNum, getIndex)
                    self.onceClick = true
                })
            }, function (_info) { //没看完
                self.onceClick = true
                _info ? GameApp.uiManager.showToast(_info) : GameApp.uiManager.showToast("Video not finished!")
            })
        } else {
            self.onceClick = true
            GameApp.dataManager.addPlayedVideoNum()
            var getIndex = Tools.randomNum(26, 30)
            var getNum = 5
            GameApp.dataManager.addPieceNum(getIndex, getNum)
            GameApp.uiManager.showPopup('OpenBoxPopup', (node) => {
                node.getComponent('OpenBoxPopup').init(GameApp.uiManager.boxSkinDataGroup[2], 2, getNum, getIndex)
                self.onceClick = true
            })
        }

    },

    coinBtnClick() {
        if (!this.onceClick) return;
        this.onceClick = false
        GameApp.audioManager.playEffect('click')
        var self = this

        if (window.tt || cc.sys.isNative) {
            Utils.addVideo("addVideo", function () { //看完了
                self.onceClick = true
                GameApp.uiManager.showToast("Received 500 coins")
                GameApp.dataManager.addCoin(500)
                self.updateUIShow()
            }, function (_info) { //没看完
                self.onceClick = true
                _info ? GameApp.uiManager.showToast(_info) : GameApp.uiManager.showToast("Video not finished!")
            })
        } else {
            self.onceClick = true
            GameApp.uiManager.showToast("Not on device, received 500 coins")
            GameApp.dataManager.addCoin(500)
            self.updateUIShow()
        }

    },
    backBtnClick() {
        GameApp.audioManager.playEffect('click')
        GameApp.uiManager.showUI('LoginUI')
    },
});

cc._RF.pop();
}, {"Utils":"Utils"} ],
Bullet: [ function(e, a) {
"use strict";
cc._RF.push(a, "72ba1bMe1VOy63ITcS26/28", "Bullet");
cc.Class({
extends: cc.Component,
properties: {
_belongTag: -1,
_belongName: "",
gunData: {
default: {}
},
_pbc: cc.PhysicsBoxCollider,
_doFly: !1,
_flyDir: {
default: cc.v2(0, 0)
},
_flySpeed: 0,
_maxRange: 500,
_curRange: 0,
_power: 0,
_isCrit: !1,
_onceExec: !0,
bulletAtlas: cc.SpriteAtlas
},
onLoad: function() {
this._pbc = this.node.getComponent(cc.PhysicsBoxCollider);
},
init: function(e, a, t) {
this.gunData = e;
this._power = a;
this._isCrit = t;
var i = this.gunData.weaponid;
i > 1100 && (i -= 100);
this.getComponent(cc.Sprite).spriteFrame = this.bulletAtlas.getSpriteFrame(i + 1e3);
this._flySpeed = this.gunData.speed;
this._maxRange = this.gunData.range;
this._pbc.size = new cc.size(60, 30);
this._pbc.enabled = !0;
this._doFly = !0;
},
update: function(e) {
if (this._doFly) {
this.node.x += this._flyDir.x * this._flySpeed * e;
this.node.y += this._flyDir.y * this._flySpeed * e;
this._curRange += this._flyDir.mag() * e * 1e3;
if (this._curRange > this._maxRange) {
if (1005 == this.gunData.weaponid || 1105 == this.gunData.weaponid) {
this._pbc.size = new cc.size(120, 120);
this._pbc.apply();
}
this._doFly = !1;
}
} else this.doAnim();
},
doAnim: function() {
var e = this;
if (this._onceExec) {
this._onceExec = !1;
this.node.runAction(cc.sequence(cc.delayTime(.1), cc.callFunc(function() {
e._pbc.enabled = !1;
})));
var a = this.getComponent(cc.Sprite), t = 1;
this.node.runAction(cc.sequence(cc.callFunc(function() {
var i = e.gunData.weaponid;
i > 1100 && (i -= 100);
var n = e.bulletAtlas.getSpriteFrame(i + 1e3 + "_" + t);
if (null != n) {
a.spriteFrame = n;
++t;
} else e.node.destroy();
}), cc.delayTime(.1)).repeatForever());
}
},
onBeginContact: function(e, a, t) {
if (t.tag != this._belongTag && (t.tag == Tags.collider || t.tag == Tags.player || t.tag >= Tags.enemy)) {
if (1005 == this.gunData.weaponid || 1105 === this.gunData.weaponid) {
this._pbc.size = new cc.size(120, 120);
this._pbc.apply();
}
this._doFly = !1;
}
}
});
cc._RF.pop();
}, {} ],
1: [ function(e, a) {
function t() {
this._events = this._events || {};
this._maxListeners = this._maxListeners || void 0;
}
a.exports = t;
t.EventEmitter = t;
t.prototype._events = void 0;
t.prototype._maxListeners = void 0;
t.defaultMaxListeners = 10;
t.prototype.setMaxListeners = function(e) {
if (!(a = e, "number" == typeof a) || e < 0 || isNaN(e)) throw TypeError("n must be a positive number");
var a;
this._maxListeners = e;
return this;
};
t.prototype.emit = function(e) {
var a, t, s, r, c, l;
this._events || (this._events = {});
if ("error" === e && (!this._events.error || n(this._events.error) && !this._events.error.length)) {
if ((a = arguments[1]) instanceof Error) throw a;
var p = new Error('Uncaught, unspecified "error" event. (' + a + ")");
p.context = a;
throw p;
}
if (o(t = this._events[e])) return !1;
if (i(t)) switch (arguments.length) {
case 1:
t.call(this);
break;

case 2:
t.call(this, arguments[1]);
break;

case 3:
t.call(this, arguments[1], arguments[2]);
break;

default:
r = Array.prototype.slice.call(arguments, 1);
t.apply(this, r);
} else if (n(t)) {
r = Array.prototype.slice.call(arguments, 1);
s = (l = t.slice()).length;
for (c = 0; c < s; c++) l[c].apply(this, r);
}
return !0;
};
t.prototype.addListener = function(e, a) {
var s;
if (!i(a)) throw TypeError("listener must be a function");
this._events || (this._events = {});
this._events.newListener && this.emit("newListener", e, i(a.listener) ? a.listener : a);
this._events[e] ? n(this._events[e]) ? this._events[e].push(a) : this._events[e] = [ this._events[e], a ] : this._events[e] = a;
if (n(this._events[e]) && !this._events[e].warned && (s = o(this._maxListeners) ? t.defaultMaxListeners : this._maxListeners) && s > 0 && this._events[e].length > s) {
this._events[e].warned = !0;
console.error("(node) warning: possible EventEmitter memory leak detected. %d listeners added. Use emitter.setMaxListeners() to increase limit.", this._events[e].length);
"function" == typeof console.trace && console.trace();
}
return this;
};
t.prototype.on = t.prototype.addListener;
t.prototype.once = function(e, a) {
if (!i(a)) throw TypeError("listener must be a function");
var t = !1;
function n() {
this.removeListener(e, n);
if (!t) {
t = !0;
a.apply(this, arguments);
}
}
n.listener = a;
this.on(e, n);
return this;
};
t.prototype.removeListener = function(e, a) {
var t, o, s, r;
if (!i(a)) throw TypeError("listener must be a function");
if (!this._events || !this._events[e]) return this;
s = (t = this._events[e]).length;
o = -1;
if (t === a || i(t.listener) && t.listener === a) {
delete this._events[e];
this._events.removeListener && this.emit("removeListener", e, a);
} else if (n(t)) {
for (r = s; r-- > 0; ) if (t[r] === a || t[r].listener && t[r].listener === a) {
o = r;
break;
}
if (o < 0) return this;
if (1 === t.length) {
t.length = 0;
delete this._events[e];
} else t.splice(o, 1);
this._events.removeListener && this.emit("removeListener", e, a);
}
return this;
};
t.prototype.removeAllListeners = function(e) {
var a, t;
if (!this._events) return this;
if (!this._events.removeListener) {
0 === arguments.length ? this._events = {} : this._events[e] && delete this._events[e];
return this;
}
if (0 === arguments.length) {
for (a in this._events) "removeListener" !== a && this.removeAllListeners(a);
this.removeAllListeners("removeListener");
this._events = {};
return this;
}
if (i(t = this._events[e])) this.removeListener(e, t); else if (t) for (;t.length; ) this.removeListener(e, t[t.length - 1]);
delete this._events[e];
return this;
};
t.prototype.listeners = function(e) {
return this._events && this._events[e] ? i(this._events[e]) ? [ this._events[e] ] : this._events[e].slice() : [];
};
t.prototype.listenerCount = function(e) {
if (this._events) {
var a = this._events[e];
if (i(a)) return 1;
if (a) return a.length;
}
return 0;
};
t.listenerCount = function(e, a) {
return e.listenerCount(a);
};
function i(e) {
return "function" == typeof e;
}
function n(e) {
return "object" == typeof e && null !== e;
}
function o(e) {
return void 0 === e;
}
}, {} ],
ConfigManager: [ function(e, a) {
"use strict";
cc._RF.push(a, "1bd72n2n1JOz4R303K0b7TD", "ConfigManager");
var t = {
Skin: "data/skins.json"
}, i = {
allConfigs: {},
loadConfig: function(e, a) {
var i = t[e];
cc.loader.loadRes(i, function(t, i) {
if (t) {
console.log("加载出错了");
console.error(t.message || t);
} else {
var n = i;
this.allConfigs[e] = n;
a && a();
}
}.bind(this));
},
loadAllConfig: function(e) {
for (var a in t) t.hasOwnProperty(a) && this.loadConfig(a, e);
},
getAllConfig: function() {
return this.allConfigs;
}
};
a.exports = i;
cc._RF.pop();
}, {} ],
Consts: [ function(e, a) {
"use strict";
cc._RF.push(a, "fcba3fxLE5O3oI0GoUWFYYj", "Consts");
window.WS_SERVERS = {
TEST: "ws://192.168.25.242:19999/server",
INSPECT: "",
RELEASE: ""
};
window.HTTP_SERVERS = {
TEST: "http://130.94.20.170:8080",
INSPECT: "",
RELEASE: ""
};
window.GOOGLE_CLIENT_ID = "932357160387-ljqb3cdker0d3fb1p7g02dlidia2dnvp.apps.googleusercontent.com";
window.SERVER = "TEST";
window.VERSION = "1.0.0";
window.NameColor = [ "#0cf60b", "#09b2eb", "#fc01fc", "#fb7f03", "#ec0807", "#faf80d" ];
window.Tags = {
collider: 0,
player: 1,
item: 2,
bullet: 3,
empty: 4,
box: 5,
boom: 6,
enemy: 10
};
window.ItemType = {
weapon: 0,
item: 1
};
window.EquipType = {
damage: 0,
def: 1,
speed: 2,
crit: 3
};
window.ItemAttr = [ [ {
attr: .1,
des: "Damage +10%"
}, {
attr: .2,
des: "Damage +20%"
}, {
attr: .3,
des: "Damage +30%"
} ], [ {
attr: .1,
des: "Damage Reduction +10%"
}, {
attr: .2,
des: "Damage Reduction +20%"
}, {
attr: .3,
des: "Damage Reduction +30%"
} ], [ {
attr: .1,
des: "Move Speed +10%"
}, {
attr: .2,
des: "Move Speed +20%"
}, {
attr: .3,
des: "Move Speed +30%"
} ], [ {
attr: 1,
des: "Crit +10%"
}, {
attr: 2,
des: "Crit +20%"
}, {
attr: 3,
des: "Crit +30%"
} ] ];
window.TaskState = {
Unfinish: 0,
Canget: 1,
Got: 2
};
window.EventNames = {
EVENT_UPDATE_SHOP_CHOOSED_SHOW: "EVENT_UPDATE_SHOP_CHOOSED_SHOW",
EVENT_UPDATE_COIN_SHOW: "EVENT_UPDATE_COIN_SHOW",
EVENT_UPDATE_AMO_SHOW: "EVENT_UPDATE_AMO_SHOW",
EVENT_PLAYER_SHOOT: "EVENT_PLAYER_SHOOT",
EVENT_PLAYER_RELOAD: "EVENT_PLAYER_RELOAD",
EVENT_UPDATE_TOPBAR_SHOW: "EVENT_UPDATE_TOPBAR_SHOW",
EVENT_SHOW_GUN_UI: "EVENT_SHOW_GUN_UI",
EVENT_SHOW_ALLROLENUM_UI: "EVENT_SHOW_ALLROLENUM_UI",
EVENT_SHOW_RELOAD_UI: "EVENT_SHOW_RELOAD_UI",
EVENT_PICKUP_WEAPON: "EVENT_PICKUP_WEAPON",
EVENT_AIM: "EVENT_AIM",
EVENT_GAME_BEGIN: "EVENT_GAME_BEGIN",
EVENT_UPDATE_MIPMAP_PLAYER: "EVENT_UPDATE_MIPMAP_PLAYER",
EVENT_THEGAMESTART: "EVENT_THEGAMESTART",
EVENT_UPDATE_RANK_SHOW: "EVENT_UPDATE_RANK_SHOW",
EVENT_UPDATE_GAS_SHOW: "EVENT_UPDATE_GAS_SHOW",
EVENT_FLASH: "EVENT_FLASH",
EVENT_RESUME_HEALTH: "EVENT_RESUME_HEALTH",
EVENT_DROP_BOX: "EVENT_DROP_BOX",
EVENT_NOTYFY_BOX_DISMISS: "EVENT_NOTYFY_BOX_DISMISS",
EVENT_NOTYFY_BOOM_DISMISS: "EVENT_NOTYFY_BOOM_DISMISS",
EVENT_SHOW_BOXITEM: "EVENT_SHOW_BOXITEM",
EVENT_UPDATE_STAR_SHOW: "EVENT_UPDATE_STAR_SHOW",
EVENT_NOTIFY_ENEMY_MAPBOX: "EVENT_NOTIFY_ENEMY_MAPBOX",
EVENT_SHOW_ACTIVITYBTN: "EVENT_SHOW_ACTIVITYBTN"
};
cc._RF.pop();
}, {} ],
DailyPopup: [ function(e, a) {
"use strict";
cc._RF.push(a, "3aba0X4OkJLfae48HsS/dWc", "DailyPopup");
e("Utils");
cc.Class({
extends: cc.Component,
properties: {
dailyGroup: cc.Node,
dailyGotNum: {
default: 0,
type: cc.number,
visible: !1
},
closeBtn: cc.Node,
onceClick: !0
},
onLoad: function() {
this.dailyGotNum = cc.sys.localStorage.getItem("EatChicken_dailyGotNum");
if (null == this.dailyGotNum || null == this.dailyGotNum || "" == this.dailyGotNum) {
this.dailyGotNum = 0;
cc.sys.localStorage.setItem("EatChicken_dailyGotNum", 0);
} else this.dailyGotNum = parseInt(this.dailyGotNum);
this.initShow();
var e = cc.sequence(cc.delayTime(3), cc.scaleTo(.3, 1));
this.closeBtn.runAction(e);
if (GameApp.dataManager.globalData.curDailyGot) {
this.dailyGroup.children[this.dailyGotNum - 1].getComponent(cc.Button).interactable = !1;
this.dailyGroup.children[this.dailyGotNum - 1].children[0].active = !0;
} else this.dailyGroup.children[this.dailyGotNum].children[0].active = !0;
},
initShow: function() {
if (this.dailyGotNum > 0) for (var e = 0; e < this.dailyGotNum; e++) this.dailyGroup.children[e].children[1].runAction(cc.scaleTo(.5, 1).easing(cc.easeBackOut()));
},
getBtnClick: function(e, a) {
var t = parseInt(a);
if (!GameApp.dataManager.globalData.curDailyGot && this.dailyGotNum == t - 1) {
GameApp.audioManager.playEffect("click");
this.onceClick = !0;
this.dailyGroup.children[this.dailyGotNum].getComponent(cc.Button).interactable = !1;
GameApp.dataManager.globalData.curDailyGot = !0;
cc.sys.localStorage.setItem("EatChicken_dailyGotState", !0);
this.dailyGroup.children[this.dailyGotNum].children[1].runAction(cc.sequence(cc.scaleTo(.5, 1).easing(cc.easeBackOut()), cc.callFunc(function() {
var e = [ 1, 2, 1, 2, 1, 2, 1 ], a = [ 50, 5, 50, 5, 100, 5, 500 ];
if (1 == e[this.dailyGotNum]) {
GameApp.uiManager.showToast("Received " + a[this.dailyGotNum] + " coins");
GameApp.dataManager.addCoin(a[this.dailyGotNum]);
} else if (2 == e[this.dailyGotNum]) {
GameApp.uiManager.showToast("Received <color=#faf80d>" + GameApp.dataManager.getSkinDataById(27).name + "</color> shards x" + a[this.dailyGotNum]);
GameApp.dataManager.addPieceNum(27, a[this.dailyGotNum]);
}
this.dailyGotNum++;
7 == this.dailyGotNum && (this.dailyGotNum = 0);
cc.sys.localStorage.setItem("EatChicken_dailyGotNum", this.dailyGotNum);
}.bind(this), this)));
}
},
closeBtnClick: function() {
GameApp.audioManager.playEffect("click");
this.node.destroy();
}
});
cc._RF.pop();
}, {
Utils: "Utils"
} ],
DataManager: [ function(require, module, exports) {
cc._RF.push(module, "8ad44fXOFxB4J34LEZZE1b8", "DataManager");
/**录屏状态 */
window.RecordState = cc.Enum({
    READY: 0,
    RECORD: 1,
    PAUSE: 2
});
cc.Class({
    name: "DataManager",

    properties: {
        MD5Code: null,
        userData: {
            default: {},
        },
    },

    ctor() {
        this.userData = {
            isFirstPlay: true,
            playerName: "Pineapple",
            coinNum: 0,
            choosedSkinId: 1, //21~30是独立的spine文件
            unLockedSkinIdArr: [1],

            playedVideoNum: 0,
            havePieceNum: {
                26: 0,
                27: 0,
                28: 0,
                29: 0,
                30: 0,
            },
            box1NeedCoinNum: 100,
            box1RewardCoinNum: [50, 150],
            box2RewardCoinNum: [250, 500],

            //下面是人物基础属性
            baseHp: 100,
            baseDamage: 1,
            baseCrit: 0,
            baseSpeed: 200,
            baseCd: 0,
            baseDef: 0,
            baseRecovery: 1,

            //下面是战绩统计
            alDieNum: 0,
            allKillNum: 0,
            allPlayNum: 0,
            winNum: 0,
            top5Num: 0,
            winRate: 0,
            kd: 0,
            avgRank: 0,
            mostKill: 0,
            avgLifeTime: 0,
        }
        this.globalData = {
            days: 1,
            curDailyGot: false,

            shootInterval: 0,
            reloadInterval: 0,
            maxAmoNum: 20,
            curAmoNum: 20,

            maxHp: 100,
            curHp: 100,
            curDamage: 0,
            curCrit: 0,
            curSpeed: 200,
            curCd: 0,
            curDef: 0,
            curRecovery: 0,

            allRoleArr: [],
            allGunArr: [],
            allBoxArr: [],
            isInGame: false,//用于区分准备场景和游戏场景，准备场景是不会造成伤害的，也不显示一些UI
            inGameKillNum: [],
            gasConfig: null,
            getItemAttrArr: [{
                rank: 0,
                item: null
            }, {
                rank: 0,
                item: null
            }, {
                rank: 0,
                item: null
            }, {
                rank: 0,
                item: null
            }],//伤害，防御，移速，暴击
            equipItemAttr: [0, 0, 0, 0],//(装备带来的属性)伤害，防御，移速，暴击

            lifeTime: 0,


            //在线相关
            onLineTime: 0,//累计在线时长
            onLineGifts: [2, 2, 2],//0未完成，1可领取，2已领取
            onLineGiftCurNum: 0,//当前一批任务最大金币数和所需在线时长(+5)

            //活跃相关
            activeValue: 0,//活跃值
            activityGifts: [2, 2, 2],//0未完成，1可领取，2已领取
            activityNum: [0, 0, 0],//当前三个任务完成数量
            activityCurNum: [0, 0, 0],
            activityCurCoin: [0, 0, 0],

            progressGifts: [0, 0, 0, 0],//0是未达成，1是可领取，2是已领取

            activityAddNum: [1, 3, 1],//每阶段任务增量
            activityAddCoin: [50, 100, 100],//每阶段金币增量
            //////
            playerNameArr: [
                "Hannah",
                "Summer",
                "Violet",
                "Hana",
                "Rainbow",
                "Skye",
                "Jasmine",
                "Coral",
                "Justin",
                "Storm",
                "Yancy",
                "Jiro",
                "Spring",
                "Qiana",
                "Max",
                "Tori",
                "Ryan",
                "Shawn",
                "Crystal",
                "Neo",
                "Yong",
                "Tiger",
                "Cherry",
                "Harbor",
                "Penn",
                "Heidi",
                "Raymond",
                "Tyler"],
            recordPath: null,
            recordTimer: 0,
            recordState: RecordState.READY,
        }
        //皮肤
        this.jsonData = {
            SkinsData: [],
            WeaponData: [],
            RobotName: []
        }
    },
    initSomeAttr() {
        cc.game.on(cc.game.EVENT_HIDE, () => {
            console.log("进入后台前存储了数据");
            cc.sys.localStorage.setItem("EatChicken_onLineTime", parseInt(this.globalData.onLineTime));
        });

        var getState = cc.sys.localStorage.getItem("EatChicken_dailyGotState");
        if (getState == "true" || getState == true) {
            this.globalData.curDailyGot = true
        } else {
            this.globalData.curDailyGot = false
        }
        var tempOnLinetime = cc.sys.localStorage.getItem("EatChicken_onLineTime")
        if (tempOnLinetime == null || tempOnLinetime == undefined || tempOnLinetime == "") {
            tempOnLinetime = 0
            cc.sys.localStorage.setItem("EatChicken_onLineTime", 0)
        } else {
            tempOnLinetime = parseInt(tempOnLinetime)
        }
        this.globalData.onLineTime = tempOnLinetime

        var tempOnLineGifts = cc.sys.localStorage.getItem("EatChicken_onLineGifts")
        if (tempOnLineGifts == null || tempOnLineGifts == undefined || tempOnLineGifts == "") {
            tempOnLineGifts = [2, 2, 2]
            cc.sys.localStorage.setItem("EatChicken_onLineGifts", JSON.stringify(tempOnLineGifts))
        } else {
            tempOnLineGifts = JSON.parse(tempOnLineGifts)
        }
        this.globalData.onLineGifts = tempOnLineGifts


        var tempOnLineGiftCurNum = cc.sys.localStorage.getItem("EatChicken_onLineGiftCurNum")
        if (tempOnLineGiftCurNum == null || tempOnLineGiftCurNum == undefined || tempOnLineGiftCurNum == "") {
            tempOnLineGiftCurNum = 0
            cc.sys.localStorage.setItem("EatChicken_onLineGiftCurNum", 0)
        } else {
            tempOnLineGiftCurNum = parseInt(tempOnLineGiftCurNum)
        }
        this.globalData.onLineGiftCurNum = tempOnLineGiftCurNum



        var tempactiveValue = cc.sys.localStorage.getItem("EatChicken_activeValue")
        if (tempactiveValue == null || tempactiveValue == undefined || tempactiveValue == "") {
            tempactiveValue = 0
            cc.sys.localStorage.setItem("EatChicken_activeValue", 0)
        } else {
            tempactiveValue = parseInt(tempactiveValue)
        }
        this.globalData.activeValue = tempactiveValue

        var tempactivityGifts = cc.sys.localStorage.getItem("EatChicken_activityGifts")
        if (tempactivityGifts == null || tempactivityGifts == undefined || tempactivityGifts == "") {
            tempactivityGifts = [2, 2, 2]
            cc.sys.localStorage.setItem("EatChicken_activityGifts", JSON.stringify(tempactivityGifts))
        } else {
            tempactivityGifts = JSON.parse(tempactivityGifts)
        }
        this.globalData.activityGifts = tempactivityGifts

        var tempactivityNum = cc.sys.localStorage.getItem("EatChicken_activityNum")
        if (tempactivityNum == null || tempactivityNum == undefined || tempactivityNum == "") {
            tempactivityNum = [0, 0, 0]
            cc.sys.localStorage.setItem("EatChicken_activityNum", JSON.stringify(tempactivityNum))
        } else {
            tempactivityNum = JSON.parse(tempactivityNum)
        }
        this.globalData.activityNum = tempactivityNum

        var tempactivityCurNum = cc.sys.localStorage.getItem("EatChicken_activityCurNum")
        if (tempactivityCurNum == null || tempactivityCurNum == undefined || tempactivityCurNum == "") {
            tempactivityCurNum = [0, 0, 0]
            cc.sys.localStorage.setItem("EatChicken_activityCurNum", JSON.stringify(tempactivityCurNum))
        } else {
            tempactivityCurNum = JSON.parse(tempactivityCurNum)
        }
        this.globalData.activityCurNum = tempactivityCurNum

        var tempactivityCurCoin = cc.sys.localStorage.getItem("EatChicken_activityCurCoin")
        if (tempactivityCurCoin == null || tempactivityCurCoin == undefined || tempactivityCurCoin == "") {
            tempactivityCurCoin = [0, 0, 0]
            cc.sys.localStorage.setItem("EatChicken_activityCurCoin", JSON.stringify(tempactivityCurCoin))
        } else {
            tempactivityCurCoin = JSON.parse(tempactivityCurCoin)
        }
        this.globalData.activityCurCoin = tempactivityCurCoin

        var tempprogressGifts = cc.sys.localStorage.getItem("EatChicken_progressGifts")
        if (tempprogressGifts == null || tempprogressGifts == undefined || tempprogressGifts == "") {
            tempprogressGifts = [0, 0, 0, 0]
            cc.sys.localStorage.setItem("EatChicken_progressGifts", JSON.stringify(tempprogressGifts))
        } else {
            tempprogressGifts = JSON.parse(tempprogressGifts)
        }
        this.globalData.progressGifts = tempprogressGifts


        this.globalData.allRoleArr = []
        this.globalData.allGunArr = []
        this.globalData.allBoxArr = []
        this.globalData.inGameKillNum = []
        this.globalData.gasConfig = null
        this.globalData.getItemAttrArr = [{
            rank: 0,
            item: null
        }, {
            rank: 0,
            item: null
        }, {
            rank: 0,
            item: null
        }, {
            rank: 0,
            item: null
        }]//伤害，防御，移速，暴击
        this.globalData.equipItemAttr = [0, 0, 0, 0]
        this.globalData.maxHp = this.globalData.curHp = this.userData.baseHp
        this.globalData.curDamage = this.userData.baseDamage
        this.globalData.curCrit = this.userData.baseCrit
        this.globalData.curSpeed = this.userData.baseSpeed
        this.globalData.curCd = this.userData.baseCd
        this.globalData.curDef = this.userData.baseDef
        this.globalData.curRecovery = this.userData.baseRecovery

        // for (let i = 0; i < 30; i++) {
        //     this.globalData.inGameKillNum.push({
        //         _killNum: 0,
        //         _belongName: ""
        //     })
        // }
    },
    setPlayerName(_name) {
        this.userData.playerName = _name
        this.save()
    },
    normalizePlayerName() {
        if (!this.userData.playerName || /[\u4e00-\u9fff]/.test(this.userData.playerName)) {
            this.setPlayerName(Tools.getRandomElement(this.globalData.playerNameArr))
        }
    },
    coinReadContext() {
        const wallets = this.userData.coinWallets || {};
        const wallet = wallets[this.userData.coinAccount];
        return { revision: this._coinRevision || 0, pending: !!(wallet && wallet.dirty) };
    },
    applyServerCoins(profile, context) {
        if (!profile || !profile.google_id || !Number.isSafeInteger(profile.coin_num) || profile.coin_num < 0) return;
        const account = String(profile.google_id);
        const previous = this.userData.coinAccount;
        const wallets = this.userData.coinWallets || (this.userData.coinWallets = {});
        let wallet = wallets[account];
        if (!wallet) {
            // One-time migration: keep locally saved rewards from older builds.
            const balance = previous ? profile.coin_num : Math.max(this.userData.coinNum, profile.coin_num);
            wallet = wallets[account] = { balance: balance, dirty: balance !== profile.coin_num, revision: 0 };
        } else if (!wallet.dirty && !(context && context.pending) &&
                (!context || context.revision === (this._coinRevision || 0))) {
            wallet.balance = profile.coin_num;
        }
        this.userData.coinAccount = account;
        this._coinToken = GameApp.httpManager.token;
        this.userData.coinNum = wallet.balance;
        this._coinRevision = (this._coinRevision || 0) + 1;
        this.save();
        GameApp.eventManager.emit(EventNames.EVENT_UPDATE_COIN_SHOW);
        this.syncCoins();
    },
    markCoinsChanged() {
        this._coinRevision = (this._coinRevision || 0) + 1;
        const account = this.userData.coinAccount;
        if (account) {
            const wallets = this.userData.coinWallets || (this.userData.coinWallets = {});
            const old = wallets[account];
            wallets[account] = { balance: this.userData.coinNum, dirty: true,
                revision: (old ? old.revision : 0) + 1 };
        }
        this.save();
        this.syncCoins();
    },
    syncCoins() {
        const http = GameApp.httpManager;
        const account = this.userData.coinAccount;
        const wallet = (this.userData.coinWallets || {})[account];
        if (!http || !http.isLoggedIn() || this._coinToken !== http.token || !wallet || !wallet.dirty || this._coinUpload) return;
        const upload = { account: account, revision: wallet.revision, balance: wallet.balance };
        this._coinUpload = upload;
        http.updateUserInfo({ coin_num: upload.balance }, () => {
            this._coinUpload = null;
            const current = this.userData.coinWallets[upload.account];
            if (current && current.revision === upload.revision) current.dirty = false;
            this.save();
            this._coinRetryDelay = 0;
            this.syncCoins();
        }, () => {
            this._coinUpload = null;
            // Keep the pending balance on disk. Re-sending a balance is idempotent.
            if (!this._coinRetryTimer) {
                this._coinRetryDelay = Math.min((this._coinRetryDelay || 2500) * 2, 60000);
                this._coinRetryTimer = setTimeout(() => {
                    this._coinRetryTimer = null;
                    this.syncCoins();
                }, this._coinRetryDelay);
            }
        });
    },
    addCoin(_num) {
        this.userData.coinNum += _num
        this.markCoinsChanged()
        GameApp.eventManager.emit(EventNames.EVENT_UPDATE_COIN_SHOW)
        this.save()
    },
    reduceCoin(_num) {
        var a = this.userData.coinNum - _num
        if (a < 0) {
            return false
        } else {
            this.userData.coinNum = a
            this.markCoinsChanged()
            GameApp.eventManager.emit(EventNames.EVENT_UPDATE_COIN_SHOW)
            this.save()
            return true
        }
    },

    unLockSkin(_skinId) {
        if (this.userData.unLockedSkinIdArr.indexOf(_skinId) == -1) {
            this.userData.unLockedSkinIdArr.push(_skinId)
        }
    },
    addPieceNum(_pieceIndex, _num) {
        this.userData.havePieceNum[_pieceIndex] += _num
        var arr = [26, 27, 28, 29, 30]
        arr.forEach(index => {
            if (this.userData.havePieceNum[index] >= this.getSkinDataById(index).needpiece) {
                this.unLockSkin(index)
            }
        });
        this.save()
    },
    addPlayedVideoNum() {
        this.userData.playedVideoNum++
        var arr = [21, 22, 23, 24, 25]
        arr.forEach(index => {
            if (this.userData.playedVideoNum >= this.getSkinDataById(index).needgem) {
                this.unLockSkin(index)
            }
        });
        this.save()
    },
    getSkinDataById(_skinId) {
        return this.jsonData.SkinsData[_skinId - 1]
    },

    setChoosedSkinId(_val) {
        (_val > 30) && (_val = 1);
        (_val < 1) && (_val = 30);
        this.userData.choosedSkinId = _val
        this.addSkinAttr()
        this.save()
    },
    addSkinAttr() {
        var curSkinData = this.getSkinDataById(this.userData.choosedSkinId)
        this.globalData.maxHp = this.globalData.curHp = this.userData.baseHp + Math.floor(this.userData.baseHp * (curSkinData.att_hpmax / 100))
        this.globalData.curDamage = this.userData.baseDamage + curSkinData.att_damage / 100
        this.globalData.curCrit = this.userData.baseCrit + curSkinData.att_crit / 10
        this.globalData.curSpeed = this.userData.baseSpeed + Math.floor(this.userData.baseSpeed * (curSkinData.att_speed / 100))
        this.globalData.curCd = this.userData.baseCd + curSkinData.att_cd / 100
        this.globalData.curDef = this.userData.baseDef + curSkinData.att_defense / 100
        this.globalData.curRecovery = this.userData.baseRecovery + curSkinData.att_recovery / 100
    },
    getChoosedSkinId() {
        return this.userData.choosedSkinId
    },
    reduceHp(_num) {
        var a = this.globalData.curHp - _num
        if (a <= 0) {
            this.globalData.curHp = 0
            GameApp.eventManager.emit(EventNames.EVENT_UPDATE_TOPBAR_SHOW)
            return false
        } else {
            this.globalData.curHp = a
            GameApp.eventManager.emit(EventNames.EVENT_UPDATE_TOPBAR_SHOW)
            return true
        }
    },
    getResumeHealthNum() {
        return 10 * this.globalData.curRecovery
    },
    getSkillCD() {
        return 10 * (1 - this.globalData.curCd)
    },
    addHp(_num) {
        var a = this.globalData.curHp + _num
        if (a > this.globalData.maxHp) {
            this.globalData.curHp = this.globalData.maxHp
        } else {
            this.globalData.curHp = a
        }
        GameApp.eventManager.emit(EventNames.EVENT_UPDATE_TOPBAR_SHOW)
    },
    reduceAmo() {
        var a = this.globalData.curAmoNum - 1
        if (a < 0) {
            this.globalData.curAmoNum = 0
            GameApp.eventManager.emit(EventNames.EVENT_UPDATE_AMO_SHOW)
            return false
        } else {
            this.globalData.curAmoNum = a
            GameApp.eventManager.emit(EventNames.EVENT_UPDATE_AMO_SHOW)
            return true
        }
    },
    reloadAmo() {
        this.globalData.curAmoNum = this.globalData.maxAmoNum
        GameApp.eventManager.emit(EventNames.EVENT_UPDATE_AMO_SHOW)
    },
    addKillNum(_index, _belongName) {
        if (_index == 1) {
            _index = 0
        } else {
            _index -= 9
        }
        this.globalData.inGameKillNum[_index]._killNum++
        this.globalData.inGameKillNum[_index]._belongName = _belongName
        GameApp.eventManager.emit(EventNames.EVENT_UPDATE_RANK_SHOW)
        return this.globalData.inGameKillNum[_index]._killNum
    },
    equipBoxItem(_index) {
        var _rank = this.globalData.getItemAttrArr[_index].rank + 1
        this.globalData.getItemAttrArr[_index] = {
            rank: _rank,
            item: ItemAttr[_index][_rank - 1]
        }
        // var _num = 1
        // if (_index == 3) {
        //     _num = 0
        // }
        this.globalData.equipItemAttr[_index] = this.globalData.getItemAttrArr[_index].item.attr
        GameApp.eventManager.emit(EventNames.EVENT_UPDATE_STAR_SHOW)
    },
    getEquipItemAttr(_index) {
        return this.globalData.equipItemAttr[_index]
    },
    getEquipShowAttr() {
        var arr = []
        for (var i in this.globalData.getItemAttrArr) {
            var _rank = this.globalData.getItemAttrArr[i].rank
            if (_rank == 0) {
                arr.push(null)
            } else {
                arr.push(this.globalData.getItemAttrArr[i])
            }
        }
        return arr
    },
    getOnLineGiftsState(_index) {
        return this.globalData.onLineGifts[_index]
    },
    getActivityGiftsState(_index) {
        return this.globalData.activityGifts[_index]
    },
    setOnLineGiftsState(_index, _state) {
        this.globalData.onLineGifts[_index] = _state
        cc.sys.localStorage.setItem("EatChicken_onLineGifts", JSON.stringify(this.globalData.onLineGifts))
    },
    setActivityGiftsState(_index, _state) {
        this.globalData.activityGifts[_index] = _state
        cc.sys.localStorage.setItem("EatChicken_activityGifts", JSON.stringify(this.globalData.activityGifts))
    },
    getOnlineTimeMinute() {
        var minuteTime = 0
        var newtime = Tools.toTimeString2(this.globalData.onLineTime)
        minuteTime = Math.floor(newtime.hour * 60 + newtime.minute)
        return minuteTime
    },
    addActiveValue(_num) {
        var a = this.globalData.activeValue + _num
        if (a > 120) {
            a = 120
        }
        this.globalData.activeValue = a
        var arr = [30, 60, 90, 120]
        for (var i in arr) {
            if (this.globalData.progressGifts[i] == 0) {
                if (this.globalData.activeValue >= arr[i]) {
                    this.setProgressGifts(i, 1)
                }
            }
        }
        cc.sys.localStorage.setItem("EatChicken_activeValue", this.globalData.activeValue)
    },
    addActivityNum(_index, _num) { //更新对应任务完成数量
        this.globalData.activityNum[_index] += _num
        cc.sys.localStorage.setItem("EatChicken_activityNum", JSON.stringify(this.globalData.activityNum))
    },
    setProgressGifts(_index, _state) {
        this.globalData.progressGifts[_index] = _state
        cc.sys.localStorage.setItem("EatChicken_progressGifts", JSON.stringify(this.globalData.progressGifts))
    },
    save() {
        cc.sys.localStorage.setItem("EatChicken_UserData", JSON.stringify(this.userData))
    },
    //////////////////////////////////////////////////////////下卖弄是通用的
    changeRecordState(state) {
        this.globalData.recordState = state
    },
    setMD5Code(_data) {
        this.MD5Code = _data
    },

    getMD5Code() {
        return this.MD5Code
    },

});

cc._RF.pop();
}, {} ],
DropBox: [ function(e, a) {
"use strict";
cc._RF.push(a, "53d079b9kpBmqvST+YSa7z0", "DropBox");
cc.Class({
extends: cc.Component,
properties: {
boxIndex: 1231231,
_showToPlayer: !1,
progressBar: cc.ProgressBar,
_beginOpen: !1,
_hadOpen: !1,
_openTimer: 0,
_belongTagsArr: [],
other: null
},
onLoad: function() {
this._belongTagsArr = [];
},
init: function(e) {
this.boxIndex = e;
},
update: function(e) {
if (!this._hadOpen) {
if (this._beginOpen) {
this._openTimer += e;
if (this._openTimer >= 5) {
if (this._hadOpen) return;
this._hadOpen = !0;
GameApp.eventManager.emit(EventNames.EVENT_NOTYFY_BOX_DISMISS, this.boxIndex.toString());
if (0 == this._belongTagsArr.length) return;
-1 != this._belongTagsArr.indexOf(Tags.player) ? GameApp.eventManager.emit(EventNames.EVENT_SHOW_BOXITEM) : this.other && this.other.node.getComponent("Enemy").enemyEquipBoxItem();
}
} else {
this._openTimer -= e;
this._openTimer < 0 && (this._openTimer = 0);
}
this.progressBar.progress = this._openTimer / 5;
}
},
onBeginContact: function(e, a, t) {
if (t.tag == Tags.player || t.tag >= Tags.enemy) {
this._beginOpen = !0;
-1 == this._belongTagsArr.indexOf(t.tag) && this._belongTagsArr.push(t.tag);
}
},
onEndContact: function(e, a, t) {
if (t.tag == Tags.player || t.tag >= Tags.enemy) {
if (this._openTimer >= 5) {
this.other = t;
if (this._hadOpen) return;
this._hadOpen = !0;
GameApp.eventManager.emit(EventNames.EVENT_NOTYFY_BOX_DISMISS, this.boxIndex.toString());
if (0 == this._belongTagsArr.length) return;
-1 != this._belongTagsArr.indexOf(Tags.player) ? GameApp.eventManager.emit(EventNames.EVENT_SHOW_BOXITEM) : t.node.getComponent("Enemy").enemyEquipBoxItem();
return;
}
-1 != this._belongTagsArr.indexOf(t.tag) && Tools.removeArray(this._belongTagsArr, t.tag);
0 == this._belongTagsArr.length && (this._beginOpen = !1);
}
}
});
cc._RF.pop();
}, {} ],
Enemy: [ function(e, a) {
"use strict";
cc._RF.push(a, "db4d1xBOmVGm7LWfdofEM+7", "Enemy");
var t = e("JoystickCommon");
cc.Class({
extends: cc.Component,
properties: {
moveDir: {
default: cc.v2(0, 0),
displayName: "Move Dir",
tooltip: "移动方向"
},
_speedType: {
default: t.SpeedType.STOP,
displayName: "Speed Type",
type: t.SpeedType,
tooltip: "速度级别"
},
_moveSpeed: {
default: 0,
displayName: "Move Speed",
tooltip: "移动速度"
},
stopSpeed: {
default: 0,
type: cc.Integer,
tooltip: "停止时速度"
},
normalSpeed: {
default: 200,
type: cc.Integer,
tooltip: "正常速度"
},
fastSpeed: {
default: 200,
type: cc.Integer,
tooltip: "最快速度"
},
roleAnim: {
default: null,
type: sp.Skeleton,
tooltip: "角色的Spine动画组件"
},
_gunDir: {
default: cc.v2(1, 0)
},
gunAnim: {
default: null,
type: sp.Skeleton,
tooltip: "枪的Spine动画组件"
},
gunNode: {
default: null,
type: cc.Node,
tooltip: "枪节点"
},
_haveGun: !1,
_mapNoGun: !1,
_mapNoBox: !0,
thisName: "",
gunData: {
default: {}
},
skinData: {
default: {}
},
_pbc: cc.PhysicsBoxCollider,
nameUI: cc.Label,
bulletPrefab: cc.Prefab,
_choosedSkinId: 0,
hpBar: cc.ProgressBar,
amoBar: cc.ProgressBar,
starNode: cc.Node,
_maxHp: 100,
_curHp: 100,
_shootInterval: 0,
_reloadInterval: 0,
_maxAmoNum: 20,
_curAmoNum: 20,
_curDamage: 0,
_curCrit: 0,
_curSpeed: 200,
_curCd: 0,
_curDef: 0,
_curRecovery: 0,
getItemAttrArr: [],
equipItemAttr: [],
_shootFlag: !1,
_shootTimer: .3,
_reloadFlag: !1,
_reloadTimer: 0,
lastHitBullet: null,
_desTime: 0,
_desTime2: 0,
_isAim: !1,
_aimDir: null,
_aimTimer: 0,
_aimInterval: .1,
_isDie: !1,
_move: !1,
_isProtect: !1,
_isBlock: !1,
_isGas: !1,
_inGasTimer: 0,
_inGasInterval: .5
},
onLoad: function() {
this.getItemAttrArr = [ {
rank: 0,
item: null
}, {
rank: 0,
item: null
}, {
rank: 0,
item: null
}, {
rank: 0,
item: null
} ];
this.equipItemAttr = [ 0, 0, 0, 0 ];
GameApp.eventManager.on(EventNames.EVENT_THEGAMESTART, this.theGameStart.bind(this));
GameApp.eventManager.on(EventNames.EVENT_NOTIFY_ENEMY_MAPBOX, this.notifyMapBox.bind(this));
this._pbc = this.getComponent(cc.PhysicsBoxCollider);
},
onEnable: function() {},
onDisable: function() {},
onDestroy: function() {
GameApp.eventManager.removeListener(EventNames.EVENT_THEGAMESTART);
GameApp.eventManager.removeListener(EventNames.EVENT_NOTIFY_ENEMY_MAPBOX);
},
init: function(e, a) {
GameApp.dataManager.globalData.isInGame && this.roleProtect();
this._choosedSkinId = e;
this.skinData = GameApp.dataManager.jsonData.SkinsData[e - 1];
this.addSkinAttr();
this.initNameShow(a);
this.initSkinShow();
this.setSpeedType(t.SpeedType.FAST);
},
addSkinAttr: function() {
var e = this.skinData;
this._maxHp = this._curHp = GameApp.dataManager.userData.baseHp + Math.floor(GameApp.dataManager.userData.baseHp * (e.att_hpmax / 100));
this._curDamage = GameApp.dataManager.userData.baseDamage + e.att_damage / 100;
this._curCrit = GameApp.dataManager.userData.baseCrit + e.att_crit / 10;
this._curSpeed = GameApp.dataManager.userData.baseSpeed + Math.floor(GameApp.dataManager.userData.baseSpeed * (e.att_speed / 100));
this._curCd = GameApp.dataManager.userData.baseCd + e.att_cd / 100;
this._curDef = GameApp.dataManager.userData.baseDef + e.att_defense / 100;
this._curRecovery = GameApp.dataManager.userData.baseRecovery + e.att_recovery / 100;
},
roleProtect: function() {
this._isProtect = !0;
this.node.opacity = 0;
},
theGameStart: function() {
this.node.opacity = 255;
this._isProtect = !1;
},
notifyMapBox: function() {
this._mapNoBox = !1;
},
enemyEquipBoxItem: function() {
for (var e = [ 0, 1, 2, 3 ], a = 0; 3 == this.getItemAttrArr[a].rank; ) {
Tools.removeArray(e, a);
if (0 == e.length) return;
a = Tools.getRandomElement(e);
}
var t = this.getItemAttrArr[a].rank + 1;
this.getItemAttrArr[a] = {
rank: t,
item: ItemAttr[a][t - 1]
};
this.equipItemAttr[a] = this.getItemAttrArr[a].item.attr;
this.updateStarShow();
},
updateStarShow: function() {
for (var e = 0, a = 0; a < 4; a++) e += this.getItemAttrArr[a].rank;
if (0 == e) this.starNode.active = !1; else {
var t = parseInt((e - 1) / 3), i = e - 3 * t;
this.starNode.children[0].getComponent(cc.Sprite).spriteFrame = GameApp.uiManager.commonAtlas.getSpriteFrame("level_bg_" + (t + 1));
this.starNode.children[1].getComponent(cc.Sprite).spriteFrame = GameApp.uiManager.commonAtlas.getSpriteFrame("level_star_" + (t + 1) + "_" + i);
this.starNode.active = !0;
}
},
initNameShow: function(e) {
this.thisName = e;
this.nameUI.string = e;
GameApp.dataManager.globalData.isInGame || (this.hpBar.node.active = !1);
},
initSkinShow: function() {
if (this._choosedSkinId < 21) {
this.roleAnim.skeletonData = GameApp.uiManager.normalSkinData;
this.roleAnim.setSkin(this.skinData.skinname);
} else this.roleAnim.skeletonData = GameApp.uiManager.advanceSkinDataGroup[this._choosedSkinId - 21];
var e = this._choosedSkinId < 21 ? [ "await" ] : [ "await_fight_1" ];
this.roleAnim.setAnimation(0, e[0], !0);
},
move: function(e) {
if (this.moveDir) {
var a = 90 - cc.misc.radiansToDegrees(Math.atan2(this.moveDir.y, this.moveDir.x));
this.roleAnim.node.scaleX = a > 180 || a < 0 ? -1 : 1;
var t = this.node.position.add(this.moveDir.mul(this._moveSpeed * e));
this.node.setPosition(t);
}
},
doParser: function(e) {
this._desTime -= e;
this._desTime2 -= e;
if (this._isAim) {
if (this._desTime2 < 0) {
this._desTime2 = 1;
this._haveGun ? !this._isBlock && this.setDir(this._aimDir) : !this._isBlock && this.setDir(this._aimDir.rotate(180));
}
} else {
if (null != GameApp.dataManager.globalData.gasConfig) {
var a = cc.v2(GameApp.dataManager.globalData.gasConfig.safePosition).sub(cc.v2(this.node.position)), t = a.mag();
if (GameApp.dataManager.globalData.gasConfig.gasCircle > 0 && t > GameApp.dataManager.globalData.gasConfig.gasCircle / 2) {
this._inGasTimer -= e;
if (this._inGasTimer < 0) {
this._inGasTimer = this._inGasInterval;
this.beDamage(5, -1);
}
this._isGas = !0;
!this._isBlock && this.setDir(a.normalize());
return;
}
this._isGas = !1;
} else this._isGas = !1;
if (this._desTime < 0) if (this._isGas || this._mapNoGun || this._haveGun) if (!this._isGas && GameApp.dataManager.globalData.isInGame && !this._mapNoBox && this._haveGun) {
this._desTime = .3;
this.searchBox();
} else {
this._desTime = Tools.randomNum(1, 3);
var i = cc.v2(0, 1).rotate(cc.misc.radiansToDegrees(Tools.randomNum(0, 360)));
!this._isBlock && this.setDir(i);
} else {
this._desTime = .3;
!this._isBlock && this.searchGun();
}
}
},
searchGun: function() {
for (var e = GameApp.dataManager.globalData.allGunArr.concat(), a = 1e6, t = -1, i = 0; i < e.length; i++) {
var n = cc.v2(e[i].position).sub(cc.v2(this.node.position)).mag();
if (n < a) {
if (null != GameApp.dataManager.globalData.gasConfig && cc.v2(GameApp.dataManager.globalData.gasConfig.safePosition).sub(cc.v2(e[i].position)).mag() > GameApp.dataManager.globalData.gasConfig.gasCircle / 2) continue;
a = n;
t = i;
}
}
var o = null;
if (-1 == t) this._mapNoGun = !0; else {
var s = e[t];
o = cc.v2(s.position).sub(cc.v2(this.node.position)).normalize();
}
this.setDir(o);
},
searchBox: function() {
for (var e = GameApp.dataManager.globalData.allBoxArr.concat(), a = 1e6, t = -1, i = 0; i < e.length; i++) {
var n = cc.v2(e[i].position).sub(cc.v2(this.node.position)).mag();
if (n < 10) {
this.setDir(cc.v2(0, 0));
return;
}
if (n < a) {
if (null != GameApp.dataManager.globalData.gasConfig && cc.v2(GameApp.dataManager.globalData.gasConfig.safePosition).sub(cc.v2(e[i].position)).mag() > GameApp.dataManager.globalData.gasConfig.gasCircle / 2) continue;
a = n;
t = i;
}
}
var o = cc.v2(0, 0);
if (-1 == t) this._mapNoBox = !0; else {
var s = e[t];
o = cc.v2(s.position).sub(cc.v2(this.node.position)).normalize();
}
this.setDir(o);
},
setSpeedType: function(e) {
if (!this._isDie && this._speedType != e) {
this._speedType = e;
var a = this._choosedSkinId < 21 ? [ "await", "run2", "run2" ] : [ "await_fight_1", "run", "run" ];
this.roleAnim.setAnimation(0, a[e], !0);
}
},
setDir: function(e) {
if (!this._isDie) {
e && 0 == e.mag() ? this.setSpeedType(t.SpeedType.STOP) : this.setSpeedType(t.SpeedType.FAST);
this.moveDir = e;
this._isAim || this.setGunDir(e);
}
},
setGunDir: function(e) {
null == e && (e = this.moveDir);
this._gunDir = e;
this._aimDir = e;
if (this._haveGun) {
this.gunNode.rotation = -cc.misc.radiansToDegrees(Math.atan2(e.y, e.x));
var a = 90 - this.gunNode.rotation;
this.gunNode.scaleY = a > 180 || a < 0 ? -1 : 1;
}
},
update: function(e) {
if (!this._isDie) {
this.doParser(e);
switch (this._speedType) {
case t.SpeedType.STOP:
this._moveSpeed = this.stopSpeed;
break;

case t.SpeedType.NORMAL:
this._moveSpeed = this.normalSpeed;
break;

case t.SpeedType.FAST:
this._moveSpeed = this._curSpeed + Math.floor(this._curSpeed * this.equipItemAttr[EquipType.speed]);
}
this.move(e);
if (!this._isProtect) {
this._aimTimer -= e;
if (this._aimTimer < 0) {
this._aimTimer = this._aimInterval;
this.aimToNearest();
}
if (this._isAim) {
this._shootTimer -= e;
if (this._shootTimer < 0 && !this._reloadFlag) {
this._shootTimer = this._shootInterval;
this.shoot();
}
}
if (this._reloadFlag) {
this._reloadTimer -= e;
if (this._reloadFlag && this._reloadTimer < 0) {
this._reloadFlag = !1;
this.reloadAmo();
}
}
}
}
},
lateUpdate: function() {},
aimToNearest: function() {
this._haveGun || (this.gunData.range = 400);
var e = GameApp.dataManager.globalData.allRoleArr.concat();
Tools.removeArray(e, this.getComponent("Enemy"));
for (var a = 1e6, t = -1, i = 0; i < e.length; i++) {
var n = cc.v2(e[i].node.position).sub(cc.v2(this.node.position)).mag();
if (n < a && n < 1.4 * this.gunData.range) {
a = n;
t = i;
}
}
var o = null;
if (-1 == t) this._isAim = !1; else {
var s = e[t].node;
o = cc.v2(s.position).sub(cc.v2(this.node.position)).normalize();
this._isAim = !0;
}
this.setGunDir(o);
},
shoot: function() {
if (this._haveGun) {
if (this.reduceAmo()) {
this.gunAnim.setAnimation(0, "attack_" + this.gunData.skinname, !1);
var e = Math.ceil(this.gunData.power * (this._curDamage + this.equipItemAttr[EquipType.damage])), a = !1;
if (Tools.isCrit(this._curCrit + this.equipItemAttr[EquipType.crit])) {
e *= 2;
a = !0;
}
if (1002 == this.gunData.weaponid) {
GameApp.uiManager.isInMapSight(this.node) && GameApp.audioManager.playEffect("shot_shoot", .3, !1);
var t = cc.instantiate(this.bulletPrefab), i = cc.instantiate(this.bulletPrefab), n = cc.instantiate(this.bulletPrefab), o = this.node.parent.parent.convertToNodeSpaceAR(this.gunNode.children[0].convertToWorldSpaceAR(cc.v2(0, 0)));
t.parent = i.parent = n.parent = this.node.parent.parent;
t.setPosition(o);
i.setPosition(o);
n.setPosition(o);
t.rotation = this.gunNode.rotation;
i.rotation = this.gunNode.rotation + 30;
n.rotation = this.gunNode.rotation - 30;
var s = cc.v2(this._gunDir), r = t.getComponent("Bullet");
r._belongTag = this._pbc.tag;
r._belongName = this.thisName;
r._flyDir = s;
r.init(this.gunData, e, a);
var c = i.getComponent("Bullet");
c._belongTag = this._pbc.tag;
c._belongName = this.thisName;
c._flyDir = s.rotate(-cc.misc.degreesToRadians(30));
c.init(this.gunData, e, a);
var l = n.getComponent("Bullet");
l._belongTag = this._pbc.tag;
l._belongName = this.thisName;
l._flyDir = s.rotate(-cc.misc.degreesToRadians(-30));
l.init(this.gunData, e, a);
} else {
1003 == this.gunData.weaponid ? GameApp.uiManager.isInMapSight(this.node) && GameApp.audioManager.playEffect("charge_shoot", .3, !1) : 1005 == this.gunData.weaponid && GameApp.uiManager.isInMapSight(this.node) && GameApp.audioManager.playEffect("missile_shoot", .3, !1);
var p = cc.instantiate(this.bulletPrefab), d = this.node.parent.parent.convertToNodeSpaceAR(this.gunNode.children[0].convertToWorldSpaceAR(cc.v2(0, 0)));
p.parent = this.node.parent.parent;
p.setPosition(d);
p.rotation = this.gunNode.rotation;
var h = p.getComponent("Bullet");
h._belongTag = this._pbc.tag;
h._belongName = this.thisName;
h._flyDir = this._gunDir;
h.init(this.gunData, e, a);
}
this.updateAmoShow();
} else this.reload();
0 == this._curAmoNum && this.reload();
}
},
reduceAmo: function() {
var e = this._curAmoNum - 1;
if (e < 0) {
this._curAmoNum = 0;
this.updateAmoShow();
return !1;
}
this._curAmoNum = e;
this.updateAmoShow();
return !0;
},
reload: function() {
if (this._haveGun && !this._reloadFlag) {
GameApp.uiManager.isInMapSight(this.node) && GameApp.audioManager.playEffect("reload", .6);
this.gunAnim.setAnimation(0, "reload_" + this.gunData.skinname, !1);
this._reloadTimer = this._reloadInterval;
this._reloadFlag = !0;
}
},
reloadAmo: function() {
this._curAmoNum = this._maxAmoNum;
this.updateAmoShow();
},
updateAmoShow: function() {
this.amoBar.progress = this._curAmoNum / this._maxAmoNum;
},
updateHpShow: function() {
this.hpBar.progress = this._curHp / this._maxHp;
},
equipWeapon: function(e) {
GameApp.uiManager.isInMapSight(this.node) && GameApp.audioManager.playEffect("pick_item", .6);
this.gunData = GameApp.dataManager.jsonData.WeaponData[e];
this._shootInterval = this.gunData.shootdelay;
this._reloadInterval = this.gunData.reloaddelay;
this._maxAmoNum = this.gunData.clipnum;
this.reloadAmo();
this.gunNode.active = !0;
this.gunAnim.skeletonData = e < 3 ? GameApp.uiManager.gunSkinDataGroup[0] : GameApp.uiManager.gunSkinDataGroup[1];
this.gunAnim.setSkin(this.gunData.skinname);
this._haveGun = !0;
this.setGunDir(this.moveDir);
},
getItem: function() {},
onBeginContact: function(e, a, t) {
var i = this;
if (!this._isDie && a.tag != Tags.empty) if (t.tag == Tags.item) {
var n = t.node.getComponent("GroundItem");
if (n.itemType._type == ItemType.weapon) {
var o = n.itemType._kind;
if (!this._haveGun) {
Tools.removeArray(GameApp.dataManager.globalData.allGunArr, t.node);
this.equipWeapon(o);
t.node.destroy();
}
} else n.itemType._type == ItemType.item && this.getItem();
} else if (t.tag == Tags.bullet) {
if (!GameApp.dataManager.globalData.isInGame) return;
var s = t.node.getComponent("Bullet");
if (s._belongTag == a.tag) return;
if (t.node == this.lastHitBullet) return;
this.lastHitBullet = t.node;
this.beDamage(s._power, s._belongTag, s._belongName, s._isCrit, s.gunData.weaponid);
} else if (t.tag == Tags.collider) {
this._isBlock = !0;
this.moveDir && this.moveDir.rotateSelf(cc.misc.degreesToRadians(Tools.randomNum(90, 180)));
this.scheduleOnce(function() {
i._isBlock = !1;
}, .5);
} else t.tag == Tags.boom && this.beDamage(999, -2);
},
reduceHp: function(e) {
var a = this._curHp - e;
if (a <= 0) {
this._curHp = 0;
this.updateHpShow();
return !1;
}
this._curHp = a;
this.updateHpShow();
return !0;
},
beDamage: function(e, a, t, i, n) {
var o = this;
GameApp.uiManager.isInMapSight(this.node) && GameApp.uiManager.showGameObject("InfoLabel", function(a) {
var t = a.parent.convertToNodeSpaceAR(o.node.convertToWorldSpaceAR(cc.v2(.5, .5)));
a.setPosition(t);
var n = Math.ceil(e * o._curDef) + Math.ceil(e * o.equipItemAttr[EquipType.def]), s = "<color=red>-" + (e -= n) + "</color>";
i && (s = "<color=red>CRIT -" + e + "</color>");
n && (s += "<color=#0fffff> DEF -" + n + "</color>");
a.getComponent(cc.RichText).string = "<b>" + s + "</b>";
var r = cc.v2(Tools.randomNum(60, 100), Tools.randomNum(60, 100)), c = [ t, cc.v2(t.x + r.x - 20, t.y + r.y + 20), t.add(r) ], l = cc.sequence(cc.spawn(cc.fadeIn(.2), cc.scaleTo(.3, 1.5), cc.bezierTo(.3, c)), cc.delayTime(.5), cc.fadeOut(.3), cc.callFunc(function() {
a.destroy();
}));
a.runAction(l);
}, this.node.parent.parent);
if (this.reduceHp(e)) ; else {
GameApp.uiManager.isInMapSight(this.node) && GameApp.audioManager.playEffect("maleDeath", .5);
this.node.parent = GameApp.uiManager.getGame("GameMap").getChildByName("DeadObjectNode");
this._pbc.enabled = !1;
this._isDie = !0;
if (-1 == a) GameApp.uiManager.showToast(this.thisName + " was eliminated by poison gas"); else if (-2 == a) GameApp.uiManager.showToast(this.thisName + " was eliminated by bombing"); else {
var s = GameApp.dataManager.addKillNum(a, t);
t == GameApp.dataManager.userData.playerName && (t = "<color=#0fffff>" + t + "</color>");
if (s > 1) {
var r = s > 5 ? 5 : s;
GameApp.audioManager.playEffect("kill" + r, .5);
GameApp.uiManager.showToast(t, null, s);
} else GameApp.uiManager.showToast(t + " killed " + this.thisName);
if (1 == a) {
cc.log("玩家杀人了");
GameApp.dataManager.addActivityNum(1, 1);
1102 == n && GameApp.dataManager.addActivityNum(0, 1);
}
}
if (this._haveGun) {
var c = GameApp.uiManager.gameRoot.children[0].getComponent("GameMap");
GameApp.uiManager.showGameObject("GroundItem", function(e) {
var a = c.allGunNode.convertToNodeSpaceAR(o.node.convertToWorldSpaceAR(cc.v2(0, 0)));
e.parent = c.allGunNode;
e.setPosition(a);
var t = {
_type: ItemType.weapon,
_kind: Tools.getIndex(GameApp.dataManager.jsonData.WeaponData, o.gunData)
};
e.getComponent("GroundItem").init(t);
GameApp.dataManager.globalData.allGunArr.push(e);
});
}
this.node.stopActionByTag(1);
var l = this._choosedSkinId < 21 ? [ "dead" ] : [ "dead2" ];
this.roleAnim.setAnimation(0, l[0], !1);
this.gunNode.active = !1;
Tools.removeArray(GameApp.dataManager.globalData.allRoleArr, this.node.getComponent("Enemy"));
GameApp.eventManager.emit(EventNames.EVENT_SHOW_ALLROLENUM_UI);
}
}
});
cc._RF.pop();
}, {
JoystickCommon: "JoystickCommon"
} ],
EventManager: [ function(e, a) {
"use strict";
cc._RF.push(a, "00aeeK/GotGDrrLxg+sYtgT", "EventManager");
var t = e("events").EventEmitter;
cc.Class({
name: "EventManager",
properties: {
_eventEmitter: t
},
ctor: function() {
this._eventEmitter = new t();
this._eventEmitter.setMaxListeners(0);
},
on: function(e, a) {
this._eventEmitter.on(e, a);
},
once: function(e, a) {
this._eventEmitter.once(e, a);
},
emit: function(e, a, t) {
a && t ? this._eventEmitter.emit(e, a, t) : a ? this._eventEmitter.emit(e, a) : this._eventEmitter.emit(e);
},
removeListener: function(e, a) {
if (a) return this._eventEmitter.removeListener(e, a);
this._eventEmitter.removeAllListeners(e);
}
});
cc._RF.pop();
}, {
events: 1
} ],
GameApp: [ function(require, module, exports) {
cc._RF.push(module, "d852dPR0w5Ho5tjM6fqnxy9", "GameApp");
const AudioManager = require('AudioManager');
const UIManager = require('UIManager');
const DataManager = require('DataManager');
const EventManager = require('EventManager');
const HttpManager = require('HttpManager');
const GoogleLoginManager = require('GoogleLoginManager');
const AdManager = require('AdManager');

let GameApp = cc.Class({
    properties: {
        eventManager: EventManager,
        dataManager: DataManager,
        audioManager: AudioManager,
        httpManager: HttpManager,
        googleLoginManager: GoogleLoginManager,
        uiManager: UIManager,
    },

    ctor() {
        this.eventManager = new EventManager();
        this.dataManager = new DataManager();
        this.audioManager = new AudioManager();
        this.httpManager = new HttpManager();
        this.googleLoginManager = new GoogleLoginManager();
        this.uiManager = null;
    },

    Start() {
        // 初始化Google登录
        this.googleLoginManager.init((success) => {
            if (success) {
                console.log('Google Sign-In initialized');
            } else {
                console.error('Failed to initialize Google Sign-In');
            }
        });
        // 初始化AdMob广告（预加载插屏/激励视频）
        window.AdManager = window.AdManager || new AdManager();
        window.AdManager.init();
    },
});
if (!CC_EDITOR) {
    console.log('初始化GameApp');
    window.GameApp = new GameApp();
    window.GameApp.Start();
}

cc._RF.pop();
}, {"AudioManager":"AudioManager","UIManager":"UIManager","DataManager":"DataManager","EventManager":"EventManager","HttpManager":"HttpManager","GoogleLoginManager":"GoogleLoginManager","AdManager":"AdManager"} ],
GameMap: [ function(e, a) {
"use strict";
cc._RF.push(a, "fc94bOW2txGwZfe6BFh7ITa", "GameMap");
var t;
cc.Class({
extends: cc.Component,
properties: (t = {
tiledMap: cc.TiledMap,
objectPrefab: cc.Prefab,
colliderPrefab: cc.Prefab,
groundItemPrefab: cc.Prefab,
allObjectNode: cc.Node,
allColliderNode: cc.Node,
allGunNode: cc.Node,
otherGunPos: cc.Node,
enemySpawnPosGroupNode: cc.Node,
paratrooperNode: cc.Node,
cloudNode: cc.Node,
mapAtlas: cc.SpriteAtlas,
_timer0: .1,
_timer: .1,
readyToSort: !1,
gasPanel: cc.Node,
dropPanel: cc.Node,
boomPanel: cc.Node,
safeCircle: 10240,
safePosition: cc.v2(0, 0),
_gasState: 0
}, t.safeCircle = 0, t._dropTime = 0, t._mipBoxGroup = [], t),
onLoad: function() {
GameApp.eventManager.on(EventNames.EVENT_UPDATE_GAS_SHOW, this.updateGasShow.bind(this));
GameApp.eventManager.on(EventNames.EVENT_DROP_BOX, this.dropBox.bind(this));
GameApp.eventManager.on(EventNames.EVENT_NOTYFY_BOX_DISMISS, this.notifyBoxDismiss.bind(this));
GameApp.eventManager.on(EventNames.EVENT_DROP_BOOM, this.dropBoom.bind(this));
this.initMapShow();
},
onDestroy: function() {
GameApp.eventManager.removeListener(EventNames.EVENT_UPDATE_GAS_SHOW);
GameApp.eventManager.removeListener(EventNames.EVENT_DROP_BOX);
GameApp.eventManager.removeListener(EventNames.EVENT_NOTYFY_BOX_DISMISS);
GameApp.eventManager.removeListener(EventNames.EVENT_DROP_BOOM);
},
init: function(e, a, t) {
var i = this;
this.showCloud(t);
this.showParatrooperPlayer(e, a);
this.schedule(function() {
i.showParatrooperEnemy(e, Tools.randomNum(0, 100) / 100);
}, .1, 29, .5);
this.initGas();
},
update: function(e) {
this.gasCountDown(e);
if (this.readyToSort) {
this._timer -= e;
if (this._timer < 0) {
this._timer = this._timer0;
this.sortAll();
}
}
},
initGas: function() {
this.gasPanel.children[1].width = this.gasPanel.children[1].height = 300 / 204 * 10240;
this.gasPanel.children[1].runAction(cc.sequence(cc.fadeTo(1, 200), cc.fadeTo(.8, 255)).repeatForever());
},
updateGasShow: function(e, a) {
this._gasState = e;
this.safeCircle = a.safeCircle / 204 * 10240;
this.safePosition.x = a.safePosition.x / 204 * 10240;
this.safePosition.y = a.safePosition.y / 204 * 10240;
GameApp.dataManager.globalData.gasConfig = {
safePosition: this.gasPanel.children[1].position,
gasCircle: this.gasPanel.children[1].width
};
},
gasCountDown: function(e) {
if (!(this.safeCircle < 0) && 2 == this._gasState) {
if (this.gasPanel.children[1].width <= this.safeCircle) {
this.gasPanel.children[1].width = this.gasPanel.children[1].height = this.safeCircle;
if (this.safeCircle <= 0) {
this.safeCircle -= 50;
return;
}
return;
}
var a = e * (10 / 204) * 10240;
this.gasPanel.children[1].width -= a;
this.gasPanel.children[1].height -= a;
GameApp.dataManager.globalData.gasConfig = {
safePosition: this.gasPanel.children[1].position,
gasCircle: this.gasPanel.children[1].width
};
if (50 == this.safeCircle) return;
if (Tools.isIntersect(this.gasPanel.children[1].position, this.gasPanel.children[1].width / 2, this.safePosition, this.safeCircle / 2) && Math.abs(this.gasPanel.children[1].width - this.safeCircle) > .01) {
var t = (this.gasPanel.children[1].y - this.safePosition.y) / (this.gasPanel.children[1].x - this.safePosition.x), i = a * parseFloat(Math.sqrt(1 / (t * t + 1)));
this.gasPanel.children[1].x += 1 * (this.gasPanel.children[1].x < this.safePosition.x ? 1 : -1) * i;
this.gasPanel.children[1].y = t * (this.gasPanel.children[1].x - this.safePosition.x) + this.safePosition.y;
GameApp.dataManager.globalData.gasConfig = {
safePosition: this.gasPanel.children[1].position,
gasCircle: this.gasPanel.children[1].width
};
}
}
},
dropBox: function(e) {
var a = this;
e = e.div(204).mul(10240);
GameApp.uiManager.showGameObject("DropBox", function(t) {
a._mipBoxGroup.push(t);
GameApp.dataManager.globalData.allBoxArr.push(t);
t.setPosition(e);
t.getComponent("DropBox").init(Tools.getIndex(a._mipBoxGroup, t));
GameApp.eventManager.emit(EventNames.EVENT_NOTIFY_ENEMY_MAPBOX);
}, this.dropPanel);
},
notifyBoxDismiss: function(e) {
Tools.removeArray(GameApp.dataManager.globalData.allBoxArr, this._mipBoxGroup[parseInt(e)]);
this._mipBoxGroup[parseInt(e)].destroy();
},
dropBoom: function(e, a) {
e = e.div(204).mul(10240);
a = 10240 * a / 204;
for (var t = [], i = 0; i < 10; i++) t.push(Tools.pointOfRandom(e, a / 2, 0));
this.dropItBoom(t, 0);
},
dropItBoom: function(e, a) {
var t = this;
if (a >= e.length) GameApp.eventManager.emit(EventNames.EVENT_NOTYFY_BOOM_DISMISS); else {
var i = Tools.randomNum(0, 2, !0);
this.node.runAction(cc.sequence(cc.delayTime(i), cc.callFunc(function() {
GameApp.uiManager.showGameObject("Boom", function(t) {
t.setPosition(e[a]);
t.children[0].getComponent(sp.Skeleton).setAnimation(0, "animation", !0);
t.children[0].runAction(cc.sequence(cc.moveBy(1, cc.v2(0, -220)), cc.fadeOut(0)));
t.children[1].runAction(cc.sequence(cc.delayTime(1), cc.callFunc(function() {
GameApp.audioManager.playEffect("boom");
var e = t.getComponent(cc.PhysicsBoxCollider);
e.enabled = !0;
var a = t.children[1].getComponent(sp.Skeleton);
a.setAnimation(0, "boom1", !1);
a.setCompleteListener(function() {
e.enabled = !1;
t.destroy();
});
})));
}, t.boomPanel);
t.dropItBoom(e, ++a);
})));
}
},
initMapShow: function() {
var e = this;
GameApp.dataManager.globalData.allRoleArr = [];
GameApp.dataManager.globalData.allGunArr = [];
var a = this.tiledMap.getLayer("wall");
this.tiledMap.getObjectGroup("dynamic")._objects.forEach(function(t) {
var i = cc.instantiate(e.objectPrefab);
i.getComponent(cc.Sprite).spriteFrame = e.mapAtlas.getSpriteFrame(t.name.split(".")[0]);
i.parent = e.allColliderNode;
var n = a.getPositionAt(e.getTilePos(cc.v2(t.x, t.y)));
i.setPosition(n);
var o = e.allObjectNode.convertToNodeSpaceAR(i.convertToWorldSpaceAR(cc.v2(0, 0)));
i.parent = e.allObjectNode;
i.setPosition(o);
});
this.tiledMap.getObjectGroup("collision")._objects.forEach(function(a) {
var t = cc.instantiate(e.colliderPrefab), i = t.getComponent(cc.PhysicsBoxCollider);
i.size = cc.size(a.width, a.height);
i.offset = cc.v2(a.width / 2, -a.height / 2);
i.apply();
e.allColliderNode.addChild(t);
t.setPosition(cc.v2(a.x, a.y));
i.tag = Tags.collider;
});
},
showParatrooperPlayer: function(e, a) {
var t = this;
GameApp.uiManager.showGameObject("ParatrooperPlayer", function(i) {
var n = i.getComponent("ParatrooperPlayer");
n.init(t.enemySpawnPosGroupNode.children);
GameApp.uiManager.getUI("GameUI").getComponent("GameUI").joystick.getComponent("Joystick").player = n;
var o = 0, s = 0;
if (0 == e) {
o = (t.enemySpawnPosGroupNode.children[3].x - t.enemySpawnPosGroupNode.children[0].x) * a - t.enemySpawnPosGroupNode.children[3].x;
s = (t.enemySpawnPosGroupNode.children[3].y - t.enemySpawnPosGroupNode.children[0].y) * a - t.enemySpawnPosGroupNode.children[3].y;
} else {
o = (t.enemySpawnPosGroupNode.children[1].x - t.enemySpawnPosGroupNode.children[2].x) * a - t.enemySpawnPosGroupNode.children[1].x;
s = (t.enemySpawnPosGroupNode.children[1].y - t.enemySpawnPosGroupNode.children[2].y) * a - t.enemySpawnPosGroupNode.children[1].y;
}
i.setPosition(o, s);
}, this.paratrooperNode);
},
showParatrooperEnemy: function(e, a) {
var t = this;
GameApp.uiManager.showGameObject("ParatrooperEnemy", function(i) {
i.getComponent("ParatrooperEnemy").init(t.enemySpawnPosGroupNode.children);
var n = 0, o = 0;
if (0 == e) {
n = (t.enemySpawnPosGroupNode.children[3].x - t.enemySpawnPosGroupNode.children[0].x) * a - t.enemySpawnPosGroupNode.children[3].x;
o = (t.enemySpawnPosGroupNode.children[0].y - t.enemySpawnPosGroupNode.children[3].y) * a - t.enemySpawnPosGroupNode.children[0].y;
} else {
n = (t.enemySpawnPosGroupNode.children[1].x - t.enemySpawnPosGroupNode.children[2].x) * a - t.enemySpawnPosGroupNode.children[1].x;
o = (t.enemySpawnPosGroupNode.children[1].y - t.enemySpawnPosGroupNode.children[2].y) * a - t.enemySpawnPosGroupNode.children[1].y;
}
i.setPosition(n, o);
var s = cc.v2(0, 10).rotate(cc.misc.radiansToDegrees(Tools.randomNum(0, 360)));
i.runAction(cc.repeatForever(cc.moveBy(.1, s)));
}, this.paratrooperNode);
},
showCloud: function(e) {
var a = this, t = 2;
e && (t = 1);
GameApp.uiManager.mapCamera.zoomRatio = .3;
var i = .3 / (3.6 + 3 * t) / 100 * 5, n = cc.sequence(cc.callFunc(function() {
GameApp.uiManager.mapCamera.zoomRatio >= .8 ? GameApp.uiManager.mapCamera.zoomRatio = .8 : GameApp.uiManager.mapCamera.zoomRatio += i;
}), cc.delayTime(.05)).repeatForever();
this.cloudNode.runAction(n);
t = t || 2;
this.cloudNode.runAction(cc.sequence(cc.callFunc(function() {
a.cloudNode.children[0].active = !0;
}), cc.delayTime(.3), cc.callFunc(function() {
GameApp.audioManager.playEffect("skydivingBegin", null, 1);
a.cloudNode.children[1].active = !0;
}), cc.delayTime(.3), cc.callFunc(function() {
a.cloudNode.children[2].active = !0;
}), cc.delayTime(.3), cc.callFunc(function() {
a.cloudNode.children[3].active = !0;
}), cc.delayTime(t), cc.callFunc(function() {
GameApp.audioManager.playEffect("skydivingWind", null, 2);
a.cloudNode.children[0].active = !1;
}), cc.delayTime(.3), cc.callFunc(function() {
a.cloudNode.children[1].active = !0;
}), cc.delayTime(.3), cc.callFunc(function() {
a.cloudNode.children[2].active = !0;
}), cc.delayTime(.3), cc.callFunc(function() {
a.cloudNode.children[3].active = !0;
}), cc.delayTime(t), cc.callFunc(function() {
a.cloudNode.children[0].active = !1;
}), cc.delayTime(.3), cc.callFunc(function() {
a.cloudNode.children[1].active = !1;
}), cc.delayTime(.3), cc.callFunc(function() {
a.cloudNode.children[2].active = !0;
}), cc.delayTime(.3), cc.callFunc(function() {
a.cloudNode.children[3].active = !0;
}), cc.delayTime(t), cc.callFunc(function() {
a.cloudNode.children[0].active = !1;
}), cc.delayTime(.3), cc.callFunc(function() {
a.cloudNode.children[1].active = !1;
}), cc.delayTime(.3), cc.callFunc(function() {
a.cloudNode.children[2].active = !1;
}), cc.delayTime(.3), cc.callFunc(function() {
a.cloudNode.children[3].active = !0;
}), cc.delayTime(t), cc.callFunc(function() {
a.gameBegin(e);
})));
},
gameBegin: function(e) {
var a = this;
GameApp.dataManager.globalData.isInGame = !0;
this.cloudNode.destroy();
GameApp.uiManager.mapCamera.zoomRatio = .8;
GameApp.audioManager.playEffect("skydivingToGround", null, 1);
GameApp.eventManager.emit(EventNames.EVENT_GAME_BEGIN);
var t = this.paratrooperNode.children[0].position;
this.paratrooperNode.destroyAllChildren();
this.showGun();
this.showPlayer(t);
e ? this.node.runAction(cc.sequence(cc.delayTime(5), cc.callFunc(function() {
a.showEnemy();
}))) : this.showEnemy();
},
showGun: function() {
var e = this, a = this.tiledMap.getLayer("wall");
this.tiledMap.getObjectGroup("grass")._objects.forEach(function(t) {
var i = cc.instantiate(e.groundItemPrefab);
i.parent = e.allColliderNode;
var n = a.getPositionAt(e.getTilePos(cc.v2(t.x, t.y)));
i.setPosition(n);
var o = e.allGunNode.convertToNodeSpaceAR(i.convertToWorldSpaceAR(cc.v2(0, 0)));
i.parent = e.allGunNode;
i.setPosition(o);
var s = {
_type: ItemType.weapon,
_kind: Tools.randomNum(0, 5)
};
i.getComponent("GroundItem").init(s);
GameApp.dataManager.globalData.allGunArr.push(i);
});
this.otherGunPos.children.forEach(function(a) {
var t = cc.instantiate(e.groundItemPrefab), i = e.allGunNode.convertToNodeSpaceAR(a.convertToWorldSpaceAR(cc.v2(0, 0)));
t.parent = e.allGunNode;
t.setPosition(i);
var n = {
_type: ItemType.weapon,
_kind: Tools.randomNum(0, 5)
};
t.getComponent("GroundItem").init(n);
GameApp.dataManager.globalData.allGunArr.push(t);
});
},
getTilePos: function(e) {
var a = this.tiledMap.node.getContentSize(), t = this.tiledMap.getTileSize(), i = Math.floor(e.x / t.width), n = Math.floor((a.height - e.y) / t.height);
return cc.v2(i, n);
},
showPlayer: function(e) {
GameApp.uiManager.showGameObject("Player", function(a) {
a.setPosition(e);
var t = a.getComponent("Player");
GameApp.uiManager.getUI("GameUI").getComponent("GameUI").joystick.getComponent("Joystick").player = t;
t.init();
GameApp.dataManager.globalData.allRoleArr.push(t);
}, this.allObjectNode);
},
showEnemy: function() {
for (var e = this, a = [], t = this.enemySpawnPosGroupNode.children, i = 0; i < 30; i++) a.push(cc.v2(Tools.randomNum(t[0].x, t[1].x), Tools.randomNum(t[2].y, t[0].y)));
for (var n = Tags.enemy, o = 0; o < a.length; o++) o + 1 != GameApp.dataManager.userData.choosedSkinId && GameApp.uiManager.showGameObject("Enemy", function(t) {
t.getComponent(cc.PhysicsBoxCollider).tag = n++;
t.setPosition(a[o]);
var i = t.getComponent("Enemy");
i.init(o + 1, GameApp.dataManager.jsonData.RobotName[o]);
GameApp.dataManager.globalData.inGameKillNum.push({
_killNum: 0,
_belongName: GameApp.dataManager.jsonData.RobotName[o]
});
GameApp.dataManager.globalData.allRoleArr.push(i);
e.readyToSort = !0;
}, this.allObjectNode);
GameApp.eventManager.emit(EventNames.EVENT_SHOW_ALLROLENUM_UI);
GameApp.eventManager.emit(EventNames.EVENT_UPDATE_RANK_SHOW);
},
sortAll: function() {
var e = this.allObjectNode.children.concat(), a = [], t = [];
for (var i in e) if (GameApp.uiManager.isInMapSight(e[i])) {
a.push({
y: e[i].y,
index: i
});
t.push(i);
}
a.sort(function(e, a) {
return a.y - e.y;
});
for (var n in a) e[a[n].index].setSiblingIndex(a[n]);
}
});
cc._RF.pop();
}, {} ],
GameUI: [ function(e, a) {
"use strict";
cc._RF.push(a, "22560Ckc7ZILqFwWW4hovUj", "GameUI");
var t = e("Utils");
cc.Class({
extends: cc.Component,
properties: {
joystick: {
default: null,
type: cc.Node,
tooltip: "摇杆的脚本"
},
btnArr: {
default: [],
type: [ cc.Node ]
},
soundNode: cc.Node,
gameUIPanel: cc.Node,
shootBtn: cc.Node,
reloadBtnNode: cc.Node,
amoUI: cc.Label,
allRoleNumUI: cc.Label,
weaponBtnNode: cc.Node,
mipmapNode: cc.Node,
prepareTopNode: cc.Node,
countDownSpGroup: [ cc.SpriteFrame ],
rankGroup: [ cc.Node ],
_shootFlag: !1,
_shootTimer: 0,
_reloadFlag: !1,
_reloadTimer: 0,
_theGameBegin: !1,
_protectTimeCountDown: 8,
_onceCountDownAnim: !1,
_onceGasCountDownAnim: !1,
gasNodeUI: cc.Node,
safeNode: cc.Node,
gasNode: cc.Node,
boomNode: cc.Node,
_gasState: 0,
_gasCountDownTimer: 40,
_gasCountDownInterval: 20,
safeCircle: 150,
_boxCountDownTimer: 20,
_boxCountDownInterval: 50,
_dropTime: 0,
_boomCountDownTimer: 30,
_boomCountDownInterval: 50,
tipNode: cc.Node,
flashBtn: cc.Node,
flashCDUI: cc.Label,
healthBtn: cc.Node,
healthCDUI: cc.Label,
_flashTimer: 0,
_flashInCD: !1,
_healthTimer: 0,
_healthInCD: !1,
mipNode: cc.Node,
_mipBoxGroup: [],
boxAttrNodeGroup: [ cc.Node ],
equipAttrNodeGroup: [ cc.Node ]
},
onLoad: function() {
this._gasState = 0;
this._gasCountDownTimer = 40;
this._gasCountDownInterval = 20;
this.safeCircle = 150;
this._boxCountDownTimer = 20;
this._boxCountDownInterval = 50;
this._boomCountDownTimer = 30;
this._boomCountDownInterval = 50;
GameApp.eventManager.on(EventNames.EVENT_UPDATE_AMO_SHOW, this.updateAmoShow.bind(this));
GameApp.eventManager.on(EventNames.EVENT_SHOW_GUN_UI, this.updateGunUIShow.bind(this));
GameApp.eventManager.on(EventNames.EVENT_SHOW_RELOAD_UI, this.updateReloadUIShow.bind(this));
GameApp.eventManager.on(EventNames.EVENT_SHOW_ALLROLENUM_UI, this.updateAllRoleNumUIShow.bind(this));
GameApp.eventManager.on(EventNames.EVENT_GAME_BEGIN, this.gameBegin.bind(this));
GameApp.eventManager.on(EventNames.EVENT_UPDATE_MIPMAP_PLAYER, this.updateMipmapPlayer.bind(this));
GameApp.eventManager.on(EventNames.EVENT_UPDATE_RANK_SHOW, this.updateRankShow.bind(this));
GameApp.eventManager.on(EventNames.EVENT_NOTYFY_BOX_DISMISS, this.notifyBoxDismiss.bind(this));
GameApp.eventManager.on(EventNames.EVENT_NOTYFY_BOOM_DISMISS, this.notifyBoomDismiss.bind(this));
GameApp.eventManager.on(EventNames.EVENT_SHOW_BOXITEM, this.showBoxItemUI.bind(this));
this.shootBtn.on(cc.Node.EventType.TOUCH_START, this.onTouchBegin, this);
this.shootBtn.on(cc.Node.EventType.TOUCH_END, this.onTouchLeave, this);
this.shootBtn.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchLeave, this);
this.weaponBtnNode.children[0].runAction(cc.rotateBy(.2, 90).repeatForever());
if (GameApp.dataManager.userData.isFirstPlay) {
this.tipNode.active = !0;
this.tipNode.children[0].runAction(cc.sequence(cc.moveTo(.5, cc.v2(0, 10)), cc.moveTo(.5, cc.v2(0, -10))).repeatForever());
}
this.updateSoundBtnShow();
},
onDestroy: function() {
GameApp.eventManager.removeListener(EventNames.EVENT_UPDATE_AMO_SHOW);
GameApp.eventManager.removeListener(EventNames.EVENT_SHOW_GUN_UI);
GameApp.eventManager.removeListener(EventNames.EVENT_SHOW_RELOAD_UI);
GameApp.eventManager.removeListener(EventNames.EVENT_SHOW_ALLROLENUM_UI);
GameApp.eventManager.removeListener(EventNames.EVENT_GAME_BEGIN);
GameApp.eventManager.removeListener(EventNames.EVENT_UPDATE_MIPMAP_PLAYER);
GameApp.eventManager.removeListener(EventNames.EVENT_UPDATE_RANK_SHOW);
GameApp.eventManager.removeListener(EventNames.EVENT_NOTYFY_BOX_DISMISS);
GameApp.eventManager.removeListener(EventNames.EVENT_NOTYFY_BOOM_DISMISS);
GameApp.eventManager.removeListener(EventNames.EVENT_SHOW_BOXITEM);
},
init: function(e, a, t) {
GameApp.uiManager.showGame("GameMap", function(i) {
i.getComponent("GameMap").init(e, a, t);
});
GameApp.uiManager.showToast("Find a weapon quickly after landing");
},
gameBegin: function() {
this._theGameBegin = !0;
this.gameUIPanel.active = !0;
},
update: function(e) {
this._shootTimer -= e;
if (this._shootFlag && this._shootTimer < 0 && !this._reloadFlag) {
this._shootTimer = GameApp.dataManager.globalData.shootInterval;
this.shoot();
}
if (this._reloadFlag) {
this._reloadTimer -= e;
if (this._reloadFlag && this._reloadTimer < 0) {
this._reloadFlag = !1;
GameApp.dataManager.reloadAmo();
}
}
this.gasCountDown(e);
this.boxCountDown(e);
this.boomCountDown(e);
this.duleFlash(e);
this.duleHealth(e);
this._theGameBegin && this.protectCcountDown(e);
},
duleFlash: function(e) {
this._flashTimer -= e;
if (this._flashTimer < 0) {
this._flashInCD = !1;
this.flashBtn.children[0].active = !0;
this.flashBtn.children[1].active = !1;
}
this._flashInCD ? this.flashCDUI.string = Math.floor(this._flashTimer) : this.flashCDUI.string = "";
},
duleHealth: function(e) {
this._healthTimer -= e;
if (this._healthTimer < 0) {
this._healthInCD = !1;
this.healthBtn.children[0].active = !0;
this.healthBtn.children[1].active = !1;
}
this._healthInCD ? this.healthCDUI.string = Math.floor(this._healthTimer) : this.healthCDUI.string = "";
},
protectCcountDown: function(e) {
this._protectTimeCountDown -= e;
if (this._protectTimeCountDown < 6) {
this.prepareTopNode.children[1].active = !0;
this.protectCcountDownAnim();
this.prepareTopNode.children[1].getComponent(cc.Sprite).spriteFrame = this.countDownSpGroup[Math.floor(this._protectTimeCountDown - 1)];
}
if (Math.floor(this._protectTimeCountDown) <= 0) {
GameApp.eventManager.emit(EventNames.EVENT_THEGAMESTART);
this.prepareTopNode.active = !1;
this._theGameBegin = !1;
}
},
protectCcountDownAnim: function() {
var e = this;
if (!this._onceCountDownAnim) {
this._onceCountDownAnim = !0;
GameApp.audioManager.playEffect("waitSceneCutDown");
var a = cc.sequence(cc.scaleTo(.2, 1.5), cc.scaleTo(.3, 1), cc.delayTime(.5), cc.callFunc(function() {
e._onceCountDownAnim = !1;
}));
this.prepareTopNode.children[1].runAction(a);
}
},
gasCountDown: function(e) {
this._gasCountDownTimer -= e;
switch (this._gasState) {
case 0:
this.quietGasState();
break;

case 1:
this.refreshCircleAndCD(e);
break;

case 2:
this.reduceCircleAndTip(e);
}
},
quietGasState: function() {
if (this._gasCountDownTimer < 16) {
this.gasNodeUI.children[0].active = !0;
this.gasNodeUI.children[1].active = !0;
this.gasNodeUI.children[2].active = !1;
this.gasNodeUI.children[3].getComponent(cc.RichText).string = "Poison Gas Countdown";
this.gasNodeUI.active = !0;
this.safeNode.children[0].active = !0;
this.safeNode.children[0].width = this.safeNode.children[0].height = this.safeCircle + 5;
var e = this.gasNode.width;
300 == e && (e = 204);
0 == this.safeCircle ? this.safeNode.setPosition(this.gasNode.position) : this.safeNode.setPosition(Tools.pointOfRandom(this.safeNode.position, e / 2, this.safeCircle / 2));
this.safeNode.width = this.safeNode.height = this.safeCircle;
GameApp.audioManager.playEffect("gasAlert");
GameApp.audioManager.playEffect("noticeGasComing");
this.safeNode.children[0].runAction(cc.sequence(cc.spawn(cc.scaleTo(0, 1), cc.fadeIn(0)), cc.spawn(cc.scaleTo(1, 1.3), cc.fadeOut(1))).repeat(2));
this._gasState = 1;
}
},
refreshCircleAndCD: function() {
this.gasNodeUI.children[0].getComponent(cc.RichText).string = Math.floor(this._gasCountDownTimer) + "s";
if (this._gasCountDownTimer < 0) {
this.gasNodeUI.children[0].active = !1;
this.gasNodeUI.children[1].active = !1;
this.gasNodeUI.children[2].active = !0;
this.gasNodeUI.children[3].getComponent(cc.RichText).string = "<color=#0fffff>Poison gas is spreading</color>";
GameApp.audioManager.playEffect("noticeGasDiffusion");
this.gasNodeUI.children[2].runAction(cc.sequence(cc.fadeOut(.3), cc.fadeIn(.5)).repeatForever());
this._gasState = 2;
GameApp.eventManager.emit(EventNames.EVENT_UPDATE_GAS_SHOW, 2, {
safeCircle: this.safeCircle,
safePosition: this.safeNode.position
});
}
},
reduceCircleAndTip: function(e) {
if (!(this.safeCircle < 0)) if (this.gasNode.width <= this.safeCircle) {
this._gasCountDownTimer = this._gasCountDownInterval;
this.gasNode.width = this.gasNode.height = this.safeCircle;
this.safeCircle -= 50;
this.gasNodeUI.active = !1;
if (this.safeCircle < 0) {
GameApp.audioManager.playEffect("noticeGasNoWay");
return;
}
this._gasState = 0;
} else {
this.gasNode.width -= 10 * e;
this.gasNode.height -= 10 * e;
if (0 != this.safeCircle && Tools.isIntersect(this.gasNode.position, this.gasNode.width / 2, this.safeNode.position, this.safeCircle / 2) && Math.abs(this.gasNode.width - this.safeCircle) > .05) {
var a = (this.gasNode.y - this.safeNode.y) / (this.gasNode.x - this.safeNode.x), t = 10 * e * parseFloat(Math.sqrt(1 / (a * a + 1)));
this.gasNode.x += 1 * (this.gasNode.x < this.safeNode.x ? 1 : -1) * t;
this.gasNode.y = a * (this.gasNode.x - this.safeNode.x) + this.safeNode.y;
}
}
},
boxCountDown: function(e) {
if (!(this._dropTime >= 2)) {
this._boxCountDownTimer -= e;
if (this._boxCountDownTimer < 0) {
this._boxCountDownTimer = this._boxCountDownInterval;
this.dropBox();
}
}
},
boomCountDown: function(e) {
if (!(this._dropTime >= 2)) {
this._boomCountDownTimer -= e;
if (this._boomCountDownTimer < 0) {
this._boomCountDownTimer = this._boomCountDownInterval;
this.dropBoom();
}
}
},
dropBox: function() {
var e = this;
GameApp.audioManager.playEffect("noticeExpShow");
for (var a = [ 10, 6, 3, 2 ], t = function(a) {
GameApp.uiManager.showGameObject("MipBox", function(t) {
e._mipBoxGroup.push(t);
var i = Tools.pointOfRandom(e.safeNode.position, e.safeCircle / 2, 0);
t.setPosition(i);
var n = e.mipNode.convertToNodeSpaceAR(t.convertToWorldSpaceAR(cc.v2(.5, .5)));
GameApp.eventManager.emit(EventNames.EVENT_DROP_BOX, n, e._dropTime + "" + a);
t.children[0].runAction(cc.sequence(cc.scaleTo(1, 4), cc.scaleTo(0, 1), cc.fadeOut(0)).repeat(2));
}, e.mipNode);
}, i = 0; i < a[this._dropTime]; i++) t(i);
this._dropTime++;
},
dropBoom: function() {
if (!(this.safeCircle <= 0)) {
GameApp.audioManager.playEffect("noticeBoomComing");
this.boomNode.active = !0;
this.boomNode.setPosition(Tools.pointOfRandom(this.safeNode.position, this.safeCircle / 2, this.boomNode.width / 2));
GameApp.eventManager.emit(EventNames.EVENT_DROP_BOOM, this.mipNode.convertToNodeSpaceAR(this.boomNode.convertToWorldSpaceAR(cc.v2(.5, .5))), this.boomNode.width);
}
},
notifyBoxDismiss: function(e) {
this._mipBoxGroup[parseInt(e)].destroy();
},
notifyBoomDismiss: function() {
this.boomNode.active = !1;
},
showBoxItemUI: function() {
var e = this;
this.boxAttrNodeGroup.forEach(function(e) {
e.active = !1;
});
var a = Tools.randomNum(3, 4);
Tools.getRandomAmountElementUnRepeat([ 0, 1, 2, 3 ], a).nodeArr.forEach(function(a) {
var t = GameApp.dataManager.globalData.getItemAttrArr[a].rank;
if (3 == t) e.boxAttrNodeGroup[a].active = !1; else {
var i = {
rank: t + 1,
item: ItemAttr[a][t]
};
e.boxAttrNodeGroup[a].children[0].getComponent(cc.Label).string = "Lv." + i.rank;
e.boxAttrNodeGroup[a].children[1].getComponent(cc.Label).string = i.item.des;
e.boxAttrNodeGroup[a].children[2].runAction(cc.rotateBy(.2, 90).repeatForever());
e.boxAttrNodeGroup[a].active = !0;
}
});
},
boxItemUIBtnClick: function(e, a) {
var t = parseInt(a) - 1;
GameApp.dataManager.equipBoxItem(t);
this.boxAttrNodeGroup.forEach(function(e) {
e.active = !1;
});
this.updateEquipShowUI();
},
updateEquipShowUI: function() {
var e = GameApp.dataManager.getEquipShowAttr();
for (var a in this.equipAttrNodeGroup) if (null == e[a]) this.equipAttrNodeGroup[a].active = !1; else {
this.equipAttrNodeGroup[a].children[0].getComponent(cc.Label).string = "Lv." + e[a].rank;
this.equipAttrNodeGroup[a].children[1].getComponent(cc.Label).string = e[a].item.des;
this.equipAttrNodeGroup[a].active = !0;
}
},
onTouchBegin: function() {
this._shootFlag = !0;
},
onTouchLeave: function() {
this._shootFlag = !1;
GameApp.eventManager.emit(EventNames.EVENT_AIM, !1);
},
shoot: function() {
GameApp.eventManager.emit(EventNames.EVENT_AIM, !0);
GameApp.eventManager.emit(EventNames.EVENT_PLAYER_SHOOT);
},
updateAmoShow: function() {
this.amoUI.string = GameApp.dataManager.globalData.curAmoNum;
GameApp.eventManager.emit(EventNames.EVENT_UPDATE_TOPBAR_SHOW);
},
updateGunUIShow: function(e, a) {
if (a) {
this.weaponBtnNode.getComponent(cc.Sprite).spriteFrame = GameApp.uiManager.commonAtlas.getSpriteFrame("ui_weapon_" + a.weaponid);
this.weaponBtnNode.children[1].children[0].getComponent(cc.Label).string = a.name;
}
this.weaponBtnNode.active = e;
},
updateReloadUIShow: function(e) {
this.reloadBtnNode.active = e;
},
updateAllRoleNumUIShow: function() {
var e = GameApp.dataManager.globalData.allRoleArr.length;
1 == e && GameApp.dataManager.globalData.allRoleArr[0]._pbc.tag == Tags.player && null == GameApp.uiManager.getPopup("OverPopup") && GameApp.uiManager.showPopup("OverPopup", function(a) {
a.getComponent("OverPopup").init(!0, e);
});
this.allRoleNumUI.string = e + " alive";
},
updateMipmapPlayer: function(e) {
this.mipmapNode.children[2].setPosition(e);
},
updateMipmapBox: function() {},
updateRankShow: function() {
var e = GameApp.dataManager.globalData.inGameKillNum.concat();
e.sort(function(e, a) {
return a._killNum - e._killNum;
});
for (var a = 0; a < 5; a++) {
var t = e[a]._belongName;
t == GameApp.dataManager.userData.playerName && (t = "<color=#0fffff>" + e[a]._belongName + "</color>");
this.rankGroup[a].children[0].getComponent(cc.RichText).string = t;
this.rankGroup[a].children[1].getComponent(cc.Label).string = e[a]._killNum;
}
},
reloadBtnClick: function() {
GameApp.audioManager.playEffect("click");
if (!this._reloadFlag) {
this._reloadTimer = GameApp.dataManager.globalData.reloadInterval;
this._reloadFlag = !0;
GameApp.eventManager.emit(EventNames.EVENT_PLAYER_RELOAD);
}
},
weaponBtnClick: function() {
GameApp.audioManager.playEffect("click");
GameApp.eventManager.emit(EventNames.EVENT_PICKUP_WEAPON);
},
flashBtnClick: function() {
if (this._flashInCD) GameApp.uiManager.showToast("Skill is on cooldown"); else {
this.tipNode.active = !1;
GameApp.eventManager.emit(EventNames.EVENT_FLASH);
this.flashBtn.children[0].active = !1;
this.flashBtn.children[1].active = !0;
this._flashTimer = GameApp.dataManager.getSkillCD();
this._flashInCD = !0;
}
},
healthBtnClick: function() {
GameApp.audioManager.playEffect("click");
if (this._healthInCD) GameApp.uiManager.showToast("Skill is on cooldown"); else {
GameApp.eventManager.emit(EventNames.EVENT_RESUME_HEALTH);
this.healthBtn.children[0].active = !1;
this.healthBtn.children[1].active = !0;
this._healthTimer = GameApp.dataManager.getSkillCD();
this._healthInCD = !0;
}
},
backBtnClick: function() {
GameApp.uiManager.showUI("LoginUI");
},
soundBtnClick: function() {
GameApp.audioManager.playEffect("click");
var e = !GameApp.audioManager._effectOn;
GameApp.audioManager.setEffect(e);
this.updateSoundBtnShow();
},
updateSoundBtnShow: function() {
this.soundNode.children[0].active = GameApp.audioManager._effectOn;
this.soundNode.children[1].active = !GameApp.audioManager._effectOn;
},
updateRecordBtnShow: function() {
this.btnArr[0].active = GameApp.dataManager.globalData.recordState == RecordState.RECORD;
this.btnArr[1].active = GameApp.dataManager.globalData.recordState == RecordState.PAUSE || GameApp.dataManager.globalData.recordState == RecordState.READY;
},
recordBtnClick: function() {
GameApp.audioManager.playEffect("click");
var e = this;
switch (GameApp.dataManager.globalData.recordState) {
case RecordState.RECORD:
t.pauseRecord(function() {
GameApp.dataManager.changeRecordState(RecordState.PAUSE);
e.updateRecordBtnShow();
});
break;

case RecordState.PAUSE:
t.resumeRecord(function() {
GameApp.dataManager.changeRecordState(RecordState.RECORD);
e.updateRecordBtnShow();
});
break;

case RecordState.READY:
console.log("录屏bug了");
}
}
});
cc._RF.pop();
}, {
Utils: "Utils"
} ],
GiftPopup: [ function(require, module, exports) {
cc._RF.push(module, "97122PwMglKv7Cq3WJKcLoh", "GiftPopup");
const Utils = require("Utils")
cc.Class({
    extends: cc.Component,

    properties: {
        closeBtnNode: cc.Node,
        sureBtnNode: cc.Node,
        nextUIName: "",
        _popupType: 1,

        titleUI: cc.Label,
        coinSp: cc.Node,
        coinInfo: cc.Node,
        speedSp: cc.Node,
        speedInfo: cc.Node,
        onceClick: {
            default: true,
            visible: false
        }
    },


    onLoad() {
        this.node.runAction(cc.sequence(cc.delayTime(3), cc.callFunc(() => {
            this.closeBtnNode.active = true
        })))
        Tools.scaleUpAndDowm(this.sureBtnNode)
    },
    init(_name, _type) {
        this.nextUIName = _name
        this._popupType = _type
        if (_type == 1) {
            this.titleUI.string = "Coin Pack"
            this.coinSp.active = true
            this.coinInfo.active = true
        } else if (_type == 2) {
            this.titleUI.string = "Speed Boost Pack"
            this.speedSp.active = true
            this.speedInfo.active = true
        }

    },

    sureBtnClick() {
        if (!this.onceClick) return;
        this.onceClick = false
        GameApp.audioManager.playEffect('click')
        var self = this

        if (window.tt || cc.sys.isNative) {
            Utils.addVideo("addVideo", function () { //看完了
                self.onceClick = true
                if (self._popupType == 1) {
                    GameApp.uiManager.showToast("Received 500 coins")
                    GameApp.dataManager.addCoin(500)
                    self.closeBtnClick()
                } else if (self._popupType == 2) {
                    GameApp.uiManager.showToast("Received speed boost")
                    self.closeBtnClick2(true)
                }

            }, function (_info) { //没看完
                self.onceClick = true
                _info ? GameApp.uiManager.showToast(_info) : GameApp.uiManager.showToast("Video not finished!")
            })
        } else {
            if (self._popupType == 1) {
                if (window.wx) {
                    GameApp.uiManager.showToast("Coming Soon!")
                    self.closeBtnClick()
                    return
                }
                GameApp.uiManager.showToast("Bonus: received 500 coins")
                GameApp.dataManager.addCoin(500)
                self.closeBtnClick()
            } else if (self._popupType == 2) {
                if (window.wx) {
                    GameApp.uiManager.showToast("Coming Soon!")
                    self.closeBtnClick2(true)
                    return
                }
                GameApp.uiManager.showToast("Bonus: received speed boost")
                self.closeBtnClick2(true)
            }
        }

    },
    closeBtnClick() {
        if (this._popupType == 1) {
            GameApp.audioManager.playEffect('click')
            GameApp.uiManager.closePopup("GiftPopup")
            GameApp.uiManager.showUI(this.nextUIName)
        } else if (this._popupType == 2) {
            this.closeBtnClick2(false)
        }
    },
    closeBtnClick2(_speedUp) {
        GameApp.audioManager.playEffect('click')
        GameApp.uiManager.closePopup("GiftPopup")
        GameApp.uiManager.getUI("PrepareUI").getComponent("PrepareUI").showPlaneUI(_speedUp)
    }
});

cc._RF.pop();
}, {"Utils":"Utils"} ],
GoogleLoginManager: [ function(e, a) {
"use strict";
cc._RF.push(a, "e490d70cedKdYERV/aVdmQT", "GoogleLoginManager");
cc.Class({
name: "GoogleLoginManager",
properties: {
clientId: {
default: "",
visible: !1
},
isWebPlatform: !1
},
ctor: function() {
this.clientId = "932357160387-ljqb3cdker0d3fb1p7g02dlidia2dnvp.apps.googleusercontent.com";
this.isWebPlatform = cc.sys.isBrowser;
},
setClientId: function(e) {
this.clientId = e;
},
init: function(e) {
if (this.isWebPlatform) if ("undefined" == typeof google) {
var a = document.createElement("script");
a.src = "https://accounts.google.com/gsi/client";
a.async = !0;
a.defer = !0;
a.onload = function() {
console.log("Google Sign-In API loaded");
e && e(!0);
};
a.onerror = function() {
console.error("Failed to load Google Sign-In API");
e && e(!1);
};
document.head.appendChild(a);
} else e && e(!0); else {
console.log("Native platform detected, using mock login");
e && e(!0);
}
},
signIn: function(e, a) {
this.isWebPlatform ? this.webSignIn(e, a) : this.mockSignIn(e, a);
},
webSignIn: function(e, a) {
var t = this;
if ("undefined" != typeof google) {
google.accounts.id.initialize({
client_id: this.clientId,
callback: function(i) {
t.handleCredentialResponse(i, e, a);
}
});
google.accounts.id.prompt();
} else {
console.error("Google Sign-In API not loaded");
a && a("Google Sign-In API not loaded");
}
},
mockSignIn: function(e) {
console.log("Mock Google login for native platform");
var a = {
id: "mock_user_001",
email: "test@example.com",
name: "TestPlayer",
picture: ""
}, t = this.createMockJwt(a);
e && e({
idToken: t,
userInfo: a,
isMock: !0
});
},
createMockJwt: function(e) {
return btoa(JSON.stringify({
alg: "none",
typ: "JWT"
})) + "." + btoa(JSON.stringify({
sub: e.id,
email: e.email,
name: e.name,
picture: e.picture
})) + "." + btoa("mock_signature");
},
showLoginButton: function(e, a, t) {
var i = this;
if (this.isWebPlatform) if ("undefined" != typeof google) {
google.accounts.id.renderButton(e, {
theme: "filled_blue",
size: "large",
type: "standard",
text: "signin_with",
shape: "rectangular",
logo_alignment: "left",
width: 200
});
google.accounts.id.initialize({
client_id: this.clientId,
callback: function(e) {
i.handleCredentialResponse(e, a, t);
}
});
} else {
console.error("Google Sign-In API not loaded");
t && t("Google Sign-In API not loaded");
} else console.log("Login button not available on native platform, use signIn() instead");
},
handleCredentialResponse: function(e, a, t) {
console.log("Google login response:", e);
if (e.credential) {
var i = this.decodeJwt(e.credential);
console.log("User info:", i);
a && a({
idToken: e.credential,
userInfo: i
});
} else {
console.error("Google login failed: no credential");
t && t("Google login failed");
}
},
decodeJwt: function(e) {
try {
var a = e.split(".");
if (3 !== a.length) return null;
var t = a[1], i = atob(t);
return JSON.parse(i);
} catch (e) {
console.error("Failed to decode JWT:", e);
return null;
}
},
isSignedIn: function() {
return GameApp.httpManager && GameApp.httpManager.isLoggedIn();
},
signOut: function() {
this.isWebPlatform && "undefined" != typeof google && google.accounts.id.disableAutoSelect();
GameApp.httpManager && GameApp.httpManager.logout();
}
});
cc._RF.pop();
}, {} ],
GroundItem: [ function(e, a) {
"use strict";
cc._RF.push(a, "3ac97Fj4dlJab4T+HVu8epF", "GroundItem");
cc.Class({
extends: cc.Component,
properties: {
itemType: {
default: {}
}
},
onLoad: function() {
this.getComponent(cc.PhysicsBoxCollider).tag = Tags.item;
this.doAnim();
},
doAnim: function() {
this.node.children[0].runAction(cc.sequence(cc.fadeOut(.6), cc.fadeIn(.3)).repeatForever());
this.node.children[1].runAction(cc.sequence(cc.moveBy(.5, cc.v2(0, 10)), cc.moveBy(.5, cc.v2(0, -10))).repeatForever());
},
init: function(e) {
e && (this.itemType = e);
if (this.itemType._type == ItemType.weapon) {
this.node.children[2].active = !1;
this.node.children[1].getComponent(cc.Sprite).spriteFrame = GameApp.uiManager.commonAtlas.getSpriteFrame("item_weapon_" + GameApp.dataManager.jsonData.WeaponData[e._kind].skinname);
} else {
this.node.children[2].getComponent(cc.Label).string = GameApp.dataManager.jsonData.WeaponData[this.itemType._kind].name;
this.node.children[2].active = !0;
this.node.children[1].getComponent(cc.Sprite).spriteFrame = GameApp.uiManager.commonAtlas.getSpriteFrame("item_equip_1_valid");
}
}
});
cc._RF.pop();
}, {} ],
GunUI: [ function(e, a) {
"use strict";
cc._RF.push(a, "5b571QytXtMKbQD0qJWJTvK", "GunUI");
cc.Class({
extends: cc.Component,
properties: {},
backBtnClick: function() {
GameApp.audioManager.playEffect("click");
GameApp.uiManager.showUI("LoginUI");
}
});
cc._RF.pop();
}, {} ],
HttpManager: [ function(require, module, exports) {
cc._RF.push(module, "6d1ebVOlxRGWrrrxT1Vt0Gw", "HttpManager");
/**
 * HTTP请求管理器
 * 处理与服务器通信的所有HTTP请求
 */
cc.Class({
    name: "HttpManager",

    properties: {
        baseUrl: {
            default: '',
            visible: false
        },
        token: {
            default: '',
            visible: false
        }
    },

    ctor() {
        this.baseUrl = this.getDefaultBaseUrl();
        this.token = '';
        // 从本地存储加载token
        const savedToken = cc.sys.localStorage.getItem('EatChicken_Token');
        if (savedToken) {
            this.token = savedToken;
        }
    },

    getDefaultBaseUrl() {
        const serverKey = window.SERVER || 'TEST';
        const httpServers = window.HTTP_SERVERS || {};
        return httpServers[serverKey] || httpServers.TEST || 'http://130.94.20.170:8080';
    },

    /**
     * 设置服务器地址
     */
    setBaseUrl(url) {
        this.baseUrl = url;
    },

    /**
     * 设置认证token
     */
    setToken(token) {
        this.token = token;
        cc.sys.localStorage.setItem('EatChicken_Token', token);
    },

    /**
     * 清除token
     */
    clearToken() {
        this.token = '';
        cc.sys.localStorage.removeItem('EatChicken_Token');
    },

    /**
     * 检查是否已登录
     */
    isLoggedIn() {
        return this.token !== '';
    },

    /**
     * 发送HTTP请求
     */
    request(method, path, data, callback, errorCallback) {
        const url = this.baseUrl + path;
        const xhr = new XMLHttpRequest();
        
        let completed = false;
        const fail = (message, status) => {
            if (completed) return;
            completed = true;
            if (errorCallback) errorCallback(message, status);
        };
        xhr.onreadystatechange = function() {
            if (xhr.readyState !== 4 || completed) return;
            if (xhr.status >= 200 && xhr.status < 300) {
                let response;
                try { response = JSON.parse(xhr.responseText); }
                catch (e) { fail('Invalid server response', xhr.status); return; }
                completed = true;
                if (callback) callback(response);
            } else {
                fail(xhr.responseText || 'Unable to reach server', xhr.status);
            }
        };
        xhr.open(method, url, true);
        xhr.timeout = 15000;
        xhr.onerror = () => fail('Unable to reach server', 0);
        xhr.ontimeout = () => fail('Server request timed out', 0);
        xhr.setRequestHeader('Content-Type', 'application/json');
        
        if (this.token) {
            xhr.setRequestHeader('Authorization', 'Bearer ' + this.token);
        }

        if (data) {
            xhr.send(JSON.stringify(data));
        } else {
            xhr.send();
        }
    },

    /**
     * GET请求
     */
    get(path, callback, errorCallback) {
        this.request('GET', path, null, callback, errorCallback);
    },

    /**
     * POST请求
     */
    post(path, data, callback, errorCallback) {
        this.request('POST', path, data, callback, errorCallback);
    },

    /**
     * PUT请求
     */
    put(path, data, callback, errorCallback) {
        this.request('PUT', path, data, callback, errorCallback);
    },

    /**
     * DELETE请求
     */
    delete(path, callback, errorCallback) {
        this.request('DELETE', path, null, callback, errorCallback);
    },

    /**
     * Google登录
     */
    googleLogin(idToken, callback, errorCallback) {
        this.post('/api/auth/google', { id_token: idToken }, (response) => {
            if (response.code === 0) {
                this.setToken(response.data.token);
                GameApp.dataManager.applyServerCoins(response.data);
                if (callback) {
                    callback(response.data);
                }
            } else {
                if (errorCallback) {
                    errorCallback(response.message || 'Login failed');
                }
            }
        }, errorCallback);
    },

    /**
     * 获取用户信息
     */
    getUserInfo(callback, errorCallback) {
        const token = this.token;
        const context = GameApp.dataManager.coinReadContext();
        this.get('/api/user/info', (response) => {
            if (token !== this.token) return;
            if (response.code === 0) {
                GameApp.dataManager.applyServerCoins(response.data, context);
                if (callback) {
                    callback(response.data);
                }
            } else {
                if (errorCallback) {
                    errorCallback(response.message || 'Get user info failed', response.code);
                }
            }
        }, (error, status) => {
            if (token === this.token && errorCallback) errorCallback(error, status);
        });
    },

    /**
     * 更新用户信息
     */
    updateUserInfo(data, callback, errorCallback) {
        this.put('/api/user/info', data, (response) => {
            if (response.code === 0) {
                if (callback) {
                    callback(response.data);
                }
            } else {
                if (errorCallback) {
                    errorCallback(response.message || 'Update user info failed');
                }
            }
        }, errorCallback);
    },

    /**
     * 登出
     */
    logout() {
        this.clearToken();
    }
});

cc._RF.pop();
}, {} ],
JoystickCommon: [ function(e, a, t) {
"use strict";
cc._RF.push(a, "51150qsnGhKl4PsmdrbeVCq", "JoystickCommon");
t.__esModule = !0;
t.default = void 0;
var i = {
JoystickType: cc.Enum({
FIXED: 0,
FOLLOW: 1
}),
DirectionType: cc.Enum({
FOUR: 4,
EIGHT: 8,
ALL: 0
}),
SpeedType: cc.Enum({
STOP: 0,
NORMAL: 1,
FAST: 2
})
};
t.default = i;
a.exports = t.default;
cc._RF.pop();
}, {} ],
Joystick: [ function(e, a) {
"use strict";
cc._RF.push(a, "a085ato4b5AsrP+bIxB9yZe", "Joystick");
var t, i = (t = e("JoystickCommon")) && t.__esModule ? t : {
default: t
};
cc.Class({
extends: cc.Component,
properties: {
dot: {
default: null,
type: cc.Node,
displayName: "杆子",
tooltip: "摇杆操纵点"
},
ring: {
default: null,
type: cc.Node,
displayName: "底部圈子",
tooltip: "摇杆背景节点"
},
player: {
default: null,
type: cc.Node,
displayName: "操控角色",
tooltip: "操控角色"
},
joystickType: {
default: i.default.JoystickType.FIXED,
type: i.default.JoystickType,
displayName: "触摸类型",
tooltip: "定死的还是随触摸位置变化的"
},
directionType: {
default: i.default.DirectionType.ALL,
type: i.default.DirectionType,
displayName: "方向限制",
tooltip: "四向，八向，万向"
},
_stickPos: {
default: null,
type: cc.Node,
tooltip: "摇杆所在位置"
},
_touchLocation: {
default: null,
type: cc.Node,
tooltip: "触摸位置"
}
},
onLoad: function() {
this._radius = this.ring.width / 2;
this._initTouchEvent();
this.joystickType == i.default.JoystickType.FOLLOW && (this.node.opacity = 0);
},
_initTouchEvent: function() {
this.node.on(cc.Node.EventType.TOUCH_START, this._touchStartEvent, this);
this.node.on(cc.Node.EventType.TOUCH_MOVE, this._touchMoveEvent, this);
this.node.on(cc.Node.EventType.TOUCH_END, this._touchEndEvent, this);
this.node.on(cc.Node.EventType.TOUCH_CANCEL, this._touchEndEvent, this);
},
_touchStartEvent: function(e) {
if (null != this.player && null != this.player) {
var a = this.node.convertToNodeSpaceAR(e.getLocation());
if (this.joystickType === i.default.JoystickType.FIXED) {
this._stickPos = this.ring.getPosition();
var t = a.sub(this.ring.getPosition()).mag();
this._radius > t && this.dot.setPosition(a);
} else if (this.joystickType === i.default.JoystickType.FOLLOW) {
this._stickPos = a;
this.node.opacity = 255;
this._touchLocation = e.getLocation();
this.ring.setPosition(a);
this.dot.setPosition(a);
}
}
},
_touchMoveEvent: function(e) {
if (this.joystickType === i.default.JoystickType.FOLLOW && this._touchLocation === e.getLocation()) return !1;
var a = this.ring.convertToNodeSpaceAR(e.getLocation()), t = a.mag(), n = this._stickPos.x + a.x, o = this._stickPos.y + a.y, s = cc.v2(n, o).sub(this.ring.getPosition()).normalize();
if (this._radius > t) this.dot.setPosition(cc.v2(n, o)); else {
var r = this._stickPos.x + s.x * this._radius, c = this._stickPos.y + s.y * this._radius;
this.dot.setPosition(cc.v2(r, c));
}
if (null != this.player && null != this.player) {
this.player.setSpeedType(i.default.SpeedType.FAST);
this.player.setDir(s);
}
},
_touchEndEvent: function() {
this.dot.setPosition(this.ring.getPosition());
this.joystickType == i.default.JoystickType.FOLLOW && (this.node.opacity = 0);
null != this.player && null != this.player && this.player.setSpeedType(i.default.SpeedType.STOP);
}
});
cc._RF.pop();
}, {
JoystickCommon: "JoystickCommon"
} ],
JsonPath: [ function(e, a) {
"use strict";
cc._RF.push(a, "fdeeeZx8DNNF7H5MiqQJ5Cm", "JsonPath");
a.exports = {
SkinsData: "data/skins",
WeaponData: "data/weapon",
RobotName: "data/robotName"
};
cc._RF.pop();
}, {} ],
LaunchScript: [ function(e, a) {
"use strict";
cc._RF.push(a, "3bba0wL+YtCjqothlcKDRgB", "LaunchScript");
cc.Class({
extends: cc.Component,
properties: {
Player: {
default: null,
type: sp.Skeleton,
displayName: "玩家动画"
}
},
start: function() {
this.loadSkeletonDataResources();
},
loadSkeletonDataResources: function() {},
getSkeletonDataByName: function(e) {
for (var a = 0; a < cc.SkeletonData.length; a++) {
var t = cc.SkeletonData[a];
if (t.name === e) return t;
}
}
});
cc._RF.pop();
}, {} ],
LoginUI: [ function(require, module, exports) {
cc._RF.push(module, "8f722V7x2lPAZMMnHF0xOA7", "LoginUI");
const Utils = require("Utils")
cc.Class({
    extends: cc.Component,

    properties: {
        coinUI: cc.Label,
        nameUI: cc.EditBox,
        curPlayerAnim: sp.Skeleton,
        onceClick: {
            default: true,
            visible: false
        },
        moreBtn: cc.Node,
        moreSprites: [cc.SpriteFrame],
        spriteIndex: 0,
        activityBtnNode: cc.Node,
        originActivityBtnPos: null,
        googleLoginBtn: cc.Node,
        loginStatusLabel: cc.Label,
    },


    onLoad() {
        GameApp.eventManager.on(EventNames.EVENT_SHOW_ACTIVITYBTN, this.showActivityBtn.bind(this))
        GameApp.eventManager.on(EventNames.EVENT_UPDATE_COIN_SHOW, this.updateCoinShow.bind(this))

        // 检查是否已登录
        this.checkLoginState()

        GameApp.dataManager.initSomeAttr()

        // if (window.tt) {
        //     const systemInfo = tt.getSystemInfoSync();
        //     if (systemInfo.platform !== "ios" && systemInfo.appName != "XiGua") {
        //         this.moreBtn.active = true
        //         Tools.scaleUpAndDowm(this.moreBtn)
        //         this.moreBtn.runAction(cc.sequence(cc.callFunc(() => {
        //             this.moreBtn.children[0].getComponent(cc.Sprite).spriteFrame = this.moreSprites[this.spriteIndex]
        //             this.spriteIndex++
        //             if (this.spriteIndex == this.moreSprites.length) {
        //                 this.spriteIndex = 0
        //             }
        //         }), cc.delayTime(2)).repeatForever())
        //     } else {
        //         this.moreBtn.active = false
        //     }
        // } else {
        //     this.moreBtn.active = true
        //     Tools.scaleUpAndDowm(this.moreBtn)
        //     this.moreBtn.runAction(cc.sequence(cc.callFunc(() => {
        //         this.moreBtn.children[0].getComponent(cc.Sprite).spriteFrame = this.moreSprites[this.spriteIndex]
        //         this.spriteIndex++
        //         if (this.spriteIndex == this.moreSprites.length) {
        //             this.spriteIndex = 0
        //         }
        //     }), cc.delayTime(2)).repeatForever())
        // }

        GameApp.dataManager.initSomeAttr()
        GameApp.dataManager.setChoosedSkinId(GameApp.dataManager.userData.choosedSkinId)
        this.updateCoinShow()
        this.updateNameShow()
        this.initSkinShow()
        this.originActivityBtnPos = this.activityBtnNode.position
        this.showActivityBtn()
        // if (window.tt) {
        //     var phone = tt.getSystemInfoSync();
        //     var w = phone.screenWidth
        //     var h = phone.screenHeight;
        //     Utils.addBanner("addBanner", {
        //         top: h - (200 * 9 / 16),
        //         left: w / 2 - 100,
        //         width: 200
        //     }, null, null)
        // }

        var passDays = cc.sys.localStorage.getItem("EatChicken_passDays")
        if (passDays == null || passDays == undefined || passDays == "") {
            passDays = 0
            cc.sys.localStorage.setItem("EatChicken_passDays", 0)
        } else {
            passDays = parseInt(passDays)
        }

        var days = 0
        let date = new Date();
        date = parseInt(date.getTime() / 1000)
        var dailyDate = cc.sys.localStorage.getItem("EatChicken_dailyDate")
        if (dailyDate == null || dailyDate == undefined || dailyDate == "") {
            cc.sys.localStorage.setItem("EatChicken_dailyDate", date)
            days = 1
        } else {
            dailyDate = parseInt(dailyDate)
            console.log(date)
            console.log(dailyDate)
            if (date >= dailyDate) {
                var newDate = date - dailyDate
                var newtime = Tools.toTimeString2(newDate)
                days = Math.floor(newtime.hour / 24) + 1
            } else {
                console.log("现在时间比之前时间早，调时间了？")
                cc.sys.localStorage.setItem("EatChicken_dailyDate", date)
                days = 1
                cc.sys.localStorage.setItem("EatChicken_passDays", 0)
                passDays = 0
            }
        }

        if (days - passDays > 0) {
            console.log("执行了天数加一")
            passDays += (days - passDays)
            GameApp.dataManager.globalData.curDailyGot = false
            cc.sys.localStorage.setItem("EatChicken_dailyGotState", false);
            GameApp.dataManager.globalData.activeValue = 0
            cc.sys.localStorage.setItem("EatChicken_activeValue", GameApp.dataManager.globalData.activeValue)
            GameApp.dataManager.globalData.progressGifts = [0, 0, 0, 0]
            cc.sys.localStorage.setItem("EatChicken_progressGifts", JSON.stringify(GameApp.dataManager.globalData.progressGifts))
        }
        cc.sys.localStorage.setItem("EatChicken_passDays", passDays)
        var des = passDays
        des = des % 7
        if (des == 0) {
            des = 7
        }
        GameApp.dataManager.globalData.days = des
        console.log(GameApp.dataManager.globalData.curDailyGot)
        if (!GameApp.dataManager.globalData.curDailyGot) {
            GameApp.uiManager.showPopup('DailyPopup')
        }
        // GameApp.uiManager.showPopup('DailyPopup')

        if (GameApp.dataManager.globalData.recordState == RecordState.READY) {
            Utils.startRecord(function () {
                GameApp.dataManager.changeRecordState(RecordState.RECORD)
            }, function (res) {
                GameApp.uiManager.showToast("Reached max recording time!")
                if (res.videoPath != null && res.videoPath != '') {
                    GameApp.dataManager.globalData.recordPath = res.videoPath
                    Utils.recorder.stop()
                }
            })
        }
        // 底部横幅广告暂不展示；保留 AdManager，以便激励视频和插屏广告继续可用。
    },
    onDestroy() {
        GameApp.eventManager.removeListener(EventNames.EVENT_SHOW_ACTIVITYBTN)
        GameApp.eventManager.removeListener(EventNames.EVENT_UPDATE_COIN_SHOW)
        // 离开主页隐藏横幅
        if (window.AdManager) {
            window.AdManager.hideBanner()
        }
    },
    // update (dt) {},

    soloBtnClick() {
        GameApp.audioManager.playEffect('click');
        GameApp.uiManager.showPopup('GiftPopup', (node) => {
            node.getComponent("GiftPopup").init("PrepareUI", 1)
        })
    },
    onNameChanged(event) {
        // GameApp.dataManager.setPlayerName(event.string)
        GameApp.dataManager.setPlayerName(Tools.getRandomElement(GameApp.dataManager.globalData.playerNameArr))
        this.updateNameShow()
    },

    updateCoinShow() {
        this.coinUI.string = GameApp.dataManager.userData.coinNum
    },

    updateNameShow() {
        // this.nameUI.string = GameApp.dataManager.userData.playerName
        this.nameUI.node.children[0].getComponent(cc.Label).string = GameApp.dataManager.userData.playerName
    },

    initSkinShow() {
        if (GameApp.dataManager.userData.choosedSkinId < 21) {
            this.curPlayerAnim.skeletonData = GameApp.uiManager.normalSkinData;
            this.curPlayerAnim.setSkin(GameApp.dataManager.getSkinDataById(GameApp.dataManager.getChoosedSkinId()).skinname)
        } else {
            this.curPlayerAnim.skeletonData = GameApp.uiManager.advanceSkinDataGroup[GameApp.dataManager.userData.choosedSkinId - 21]
        }
        if (GameApp.dataManager.userData.choosedSkinId < 21) {
            this.curPlayerAnim.setAnimation(0, 'await', true)
        } else {
            this.curPlayerAnim.setAnimation(0, 'await_main_1', false)
            this.curPlayerAnim.setCompleteListener(() => {
                this.curPlayerAnim.setAnimation(0, 'await_main_' + Tools.randomNum(1, 3), false)
            })
        }
    },
    
    coinBtnClick() {
        if (window.wx) {
            GameApp.uiManager.showToast("Coming Soon!")
            return
        }


        if (!this.onceClick) return;
        this.onceClick = false
        GameApp.audioManager.playEffect('click')
        var self = this

        if (window.tt || cc.sys.isNative) {
            Utils.addVideo("addVideo", function () { //看完了
                self.onceClick = true
                GameApp.uiManager.showToast("Received 500 coins")
                GameApp.dataManager.addCoin(500)
                self.updateCoinShow()
            }, function (_info) { //没看完
                self.onceClick = true
                _info ? GameApp.uiManager.showToast(_info) : GameApp.uiManager.showToast("Video not finished!")
            })
        } else {
            self.onceClick = true
            GameApp.uiManager.showToast("Not on device, received 500 coins")
            GameApp.dataManager.addCoin(500)
            self.updateCoinShow()
        }

    },
    skinBtnClick() {
        GameApp.audioManager.playEffect('click')
        GameApp.uiManager.showUI('SkinUI')
    },
    boxBtnClick() {
        GameApp.audioManager.playEffect('click')
        GameApp.uiManager.showUI('BoxUI')
    },
    rankBtnClick() {
        GameApp.audioManager.playEffect('click')
        GameApp.uiManager.showUI('RankUI')
    },
    weaponBtnClick() {
        GameApp.audioManager.playEffect('click')
        GameApp.uiManager.showUI('GunUI')
    },
    shopBtnClick() {
        GameApp.audioManager.playEffect('click')
    },
    shareBtnClick() {
        GameApp.audioManager.playEffect('click')
        // The Android build does not support the legacy mini-game share API.
        // Use the rewarded-ad flow here so coins are granted only after AdMob
        // reports that the viewer earned the reward.
        if (cc.sys.isNative) {
            Utils.addVideo("addVideo", () => {
                GameApp.uiManager.showToast("Thanks for your support! 50 coins gift")
                GameApp.dataManager.addCoin(50)
            }, (_info) => {
                GameApp.uiManager.showToast(_info || "Video not available. Please try again.")
            })
            return
        }
        Utils.shareFromHomePage(() => {
            GameApp.uiManager.showToast("Thanks for your support! 50 coins gift")
            GameApp.dataManager.addCoin(50)
        }, () => {
            GameApp.uiManager.showToast("Share failed!")
        })
    },
    moreGameBtnClick() {
        this.showActivityBtn()
        if (window.tt) {
            const systemInfo = tt.getSystemInfoSync();
            // iOS 不支持，建议先检测再使用
            if (systemInfo.platform !== "ios") {
                // 打开互跳弹窗
                tt.showMoreGamesModal({
                    appLaunchOptions: [
                        {
                            appId: "ttXXXXXX",
                            query: "foo=bar&baz=qux",
                            extraData: {}
                        }
                        // {...}
                    ],
                    success(res) {
                        console.log("success", res.errMsg);
                    },
                    fail(res) {
                        console.log("fail", res.errMsg);
                    }
                });
            }
        }
    },
    showActivityBtn() {
        this.activityBtnNode.getComponent(cc.Button).interactable = true
        this.activityBtnNode.stopAllActions()
        this.activityBtnNode.runAction(cc.sequence(cc.moveTo(0.2, cc.v2(this.originActivityBtnPos).add(cc.v2(90, 0))).easing(cc.easeBackOut()), cc.callFunc(() => {
            this.activityBtnNode.runAction(cc.sequence(cc.moveBy(0.8, cc.v2(20, 0)).easing(cc.easeBounceOut(4)), cc.moveBy(0.2, cc.v2(-20, 0)), cc.moveBy(0.5, cc.v2(20, 0)).easing(cc.easeBounceOut(4)), cc.moveBy(0.2, cc.v2(-20, 0)), cc.delayTime(1)).repeatForever())
        })))
    },
    activityBtnClick() {
        GameApp.audioManager.playEffect('click')
        this.activityBtnNode.getComponent(cc.Button).interactable = false
        this.activityBtnNode.stopAllActions()
        this.activityBtnNode.runAction(cc.moveTo(0.2, this.originActivityBtnPos))
        GameApp.uiManager.showPopup("ActivityPopup")
    },

    /**
     * Google登录按钮点击
     */
    googleLoginBtnClick() {
        GameApp.audioManager.playEffect('click');
        
        if (this.loginStatusLabel) {
            this.loginStatusLabel.string = "登录中...";
        }
        
        // 调用Google登录
        GameApp.googleLoginManager.signIn(
            (result) => {
                console.log("Google login success:", result);
                
                // 发送登录请求到服务器
                GameApp.httpManager.googleLogin(
                    result.idToken,
                    (userData) => {
                        console.log("Server login success:", userData);
                        
                        // 保存登录状态
                        cc.sys.localStorage.setItem("EatChicken_IsGoogleLogin", "true");
                        
                        if (this.loginStatusLabel) {
                            this.loginStatusLabel.string = "登录成功!";
                        }
                        
                        // 更新用户信息
                        if (userData.name) {
                            GameApp.dataManager.setPlayerName(userData.name);
                            this.updateNameShow();
                        }
                        
                        // 延迟后进入游戏
                        setTimeout(() => {
                            this.soloBtnClick();
                        }, 1000);
                    },
                    (error) => {
                        console.error("Server login failed:", error);
                        if (this.loginStatusLabel) {
                            this.loginStatusLabel.string = "登录失败，请重试";
                        }
                        GameApp.uiManager.showToast("登录失败: " + error);
                    }
                );
            },
            (error) => {
                console.error("Google login failed:", error);
                if (this.loginStatusLabel) {
                    this.loginStatusLabel.string = "Google登录失败";
                }
                GameApp.uiManager.showToast("Google登录失败: " + error);
            }
        );
    },

    /**
     * 检查登录状态
     */
    checkLoginState() {
        const isGoogleLogin = cc.sys.localStorage.getItem("EatChicken_IsGoogleLogin");
        const token = cc.sys.localStorage.getItem("EatChicken_Token");
        
        if (isGoogleLogin === "true" && token) {
            // 已登录，验证token
            GameApp.httpManager.getUserInfo(
                (userData) => {
                    console.log("Auto login success:", userData);
                    if (this.loginStatusLabel) {
                        this.loginStatusLabel.string = "欢迎回来, " + (userData.name || "玩家");
                    }
                    // 更新用户信息
                    if (userData.name) {
                        GameApp.dataManager.setPlayerName(userData.name);
                        this.updateNameShow();
                    }
                    this.updateCoinShow();
                },
                (error, status) => {
                    if (status !== 401) {
                        console.warn('Cloud unavailable; keeping local progress:', error);
                        return;
                    }
                    console.log("Token expired, need re-login");
                    if (this.loginStatusLabel) {
                        this.loginStatusLabel.string = "请重新登录";
                    }
                    // token过期，清除登录状态
                    GameApp.httpManager.clearToken();
                    cc.sys.localStorage.removeItem("EatChicken_IsGoogleLogin");
                }
            );
        } else {
            // 未登录
            if (this.loginStatusLabel) {
                this.loginStatusLabel.string = "点击Google登录";
            }
        }
    },
});

cc._RF.pop();
}, {"Utils":"Utils"} ],
OpenBoxPopup: [ function(require, module, exports) {
cc._RF.push(module, "9a84fG3r59NkL5igHRQlhjW", "OpenBoxPopup");
const Utils = require("Utils")

cc.Class({
    extends: cc.Component,

    properties: {
        boxAnim: sp.Skeleton,
        delayShowPanel: cc.Node, //children 0是图，1是字
        _itemType: 1,
        _itemNum: 0,
        _pieceIndex: 0,

        onceClick: {
            default: true,
            visible: false
        }
    },

    onLoad() {

    },
    init(_skinData, _type, _num, _pieceIndex) {
        this._itemType = _type
        this._itemNum = _num
        this._pieceIndex = _pieceIndex
        switch (_type) {
            case 1: this.addCoin(_num); break;
            case 2: this.addPiece(_num, _pieceIndex); break;
        }
        this.initSkinShow(_skinData)
    },
    initSkinShow(_skinData) {
        this.boxAnim.skeletonData = _skinData
        var arr = ['appear', 'big--small', 'open', 'open_await']//, 'last_open_await'
        var i = 0
        this.boxAnim.setAnimation(0, arr[i++], false)
        this.boxAnim.setCompleteListener(() => {
            if (i > arr.length - 1) return;
            var loop = (i == arr.length - 1)
            if (i == arr.length - 2) {
                this.node.runAction(cc.sequence(cc.delayTime(0.8), cc.callFunc(() => {
                    this.delayShowPanel.active = true
                    Tools.scaleUpAndDowm(this.delayShowPanel.children[2])
                })))
            }
            this.boxAnim.setAnimation(0, arr[i++], loop)
        })
    },
    sureBtnClick() {
        if (window.wx) {
            GameApp.uiManager.showToast("Coming Soon!")
            return
        }
        if (!this.onceClick) return;
        this.onceClick = false
        GameApp.audioManager.playEffect('click')
        var self = this
        if (window.tt || cc.sys.isNative) {
            Utils.addVideo("addVideo", function () { //看完了
                self.onceClick = true
                GameApp.dataManager.addPlayedVideoNum()
                switch (self._itemType) {
                    case 1: GameApp.dataManager.addCoin(self._itemNum); GameApp.uiManager.showToast("Received " + self._itemNum * 2 + " coins"); break;
                    case 2: GameApp.dataManager.addPieceNum(self._pieceIndex, self._itemNum); GameApp.uiManager.showToast("Received <color=#faf80d>" + GameApp.dataManager.getSkinDataById(self._pieceIndex).name + "</color> shards x" + self._itemNum * 2); break;
                }
                GameApp.uiManager.closePopup("OpenBoxPopup")
            }, function (_info) { //没看完
                self.onceClick = true
                _info ? GameApp.uiManager.showToast(_info) : GameApp.uiManager.showToast("Video not finished!")
            })
        } else {
            self.onceClick = true
            GameApp.dataManager.addPlayedVideoNum()
            switch (self._itemType) {
                case 1: GameApp.dataManager.addCoin(self._itemNum); GameApp.uiManager.showToast("Obtained Coins*" + self._itemNum * 2); break;
                case 2: GameApp.dataManager.addPieceNum(self._pieceIndex, self._itemNum); GameApp.uiManager.showToast("Obtained<color=#faf80d>" + GameApp.dataManager.getSkinDataById(self._pieceIndex).name + "</color> Fragment*" + self._itemNum * 2); break;
            }
            GameApp.uiManager.closePopup("OpenBoxPopup")
        }
    },
    skipBtnClick() {
        GameApp.audioManager.playEffect('click')
        var self = this
        switch (self._itemType) {
            case 1: GameApp.uiManager.showToast("Received " + self._itemNum + " coins"); break;
            case 2: GameApp.uiManager.showToast("Received <color=#faf80d>" + GameApp.dataManager.getSkinDataById(self._pieceIndex).name + "</color> shards x" + self._itemNum); break;
        }
        GameApp.uiManager.closePopup("OpenBoxPopup")
    },
    addCoin(_num) {
        this.delayShowPanel.children[1].getComponent(cc.RichText).string = "Coins x" + _num
    },
    addPiece(_num, _pieceIndex) {
        this.setpieceIcon(_pieceIndex);
        this.delayShowPanel.children[1].getComponent(cc.RichText).string = "<color=#faf80d>" + GameApp.dataManager.getSkinDataById(_pieceIndex).name + "</color> shards x" + _num
    },
    setpieceIcon(id) {
        var self = this
        cc.loader.loadRes("texture/skin_piece/card_p_" + id, cc.SpriteFrame, function (err, spriteFrame) {
            self.delayShowPanel.children[0].getComponent(cc.Sprite).spriteFrame = spriteFrame
        });
    },
});

cc._RF.pop();
}, {"Utils":"Utils"} ],
OverPopup: [ function(require, module, exports) {
cc._RF.push(module, "9381aqM1mNENZMWDyiPSiym", "OverPopup");
const Utils = require("Utils")
cc.Class({
    extends: cc.Component,

    properties: {
        winTitle: cc.Node,
        winSprite: cc.Node,
        loseTitle: cc.Node,
        nameUI: cc.Label,
        rankUI: cc.Label,
        killUI: cc.Label,
        allRewardUI: cc.Label,
        rankRewardUI: cc.Label,
        killRewardUI: cc.Label,
        rewardBtnNode: cc.Button,
        homeBtnNode: cc.Node,
        onceClick: {
            default: true,
            visible: false
        },
        clickedShare: {
            default: false,
            visible: false
        },
    },


    onLoad() {
        // Utils.addInsertAd("addInsertAd")
        this.normalizeResultFontSizes()
        this.node.runAction(cc.sequence(cc.delayTime(3), cc.callFunc(() => {
            this.homeBtnNode.active = true
        })))
        Tools.scaleUpAndDowm(this.rewardBtnNode.node)
    },
    normalizeResultFontSizes() {
        var primaryLabels = [this.rankUI, this.killUI, this.allRewardUI]
        primaryLabels.forEach(function (label) {
            label.fontSize = 44
            label.lineHeight = 44
        })

        var secondaryLabels = [this.rankRewardUI, this.killRewardUI]
        secondaryLabels.forEach(function (label) {
            label.fontSize = 30
            label.lineHeight = 30
        })
    },
    init(_isWin, rank) {
        if (_isWin) {
            rank = 1
            this.winTitle.active = true
            this.winSprite.active = true
            GameApp.dataManager.userData.winNum++
            GameApp.dataManager.addActivityNum(2, 1)
        } else {
            this.loseTitle.active = true
            GameApp.dataManager.userData.alDieNum++
        }
        if (rank <= 5) {
            GameApp.dataManager.userData.top5Num++
        }

        this.nameUI.string = GameApp.dataManager.userData.playerName
        this.rankUI.string = rank
        var killNum = GameApp.dataManager.globalData.inGameKillNum[0]._killNum

        GameApp.dataManager.userData.allKillNum += killNum

        this.killUI.string = killNum
        var rankCoin = (30 - rank) * 50
        var killCoin = 100 * killNum
        var allCoin = rankCoin + killCoin
        this.allRewardUI.string = allCoin
        this.rankRewardUI.string = rankCoin
        this.killRewardUI.string = killCoin

        GameApp.dataManager.userData.allPlayNum++
        GameApp.dataManager.userData.winRate = (GameApp.dataManager.userData.winNum / GameApp.dataManager.userData.allPlayNum).toFixed(2)
        GameApp.dataManager.userData.kd = (GameApp.dataManager.userData.allKillNum / (GameApp.dataManager.userData.alDieNum == 0 ? 1 : GameApp.dataManager.userData.alDieNum)).toFixed(2)
        GameApp.dataManager.userData.avgRank = parseInt((GameApp.dataManager.userData.avgRank + rank) / GameApp.dataManager.userData.allPlayNum)
        GameApp.dataManager.userData.mostKill = killNum > GameApp.dataManager.userData.mostKill ? killNum : GameApp.dataManager.userData.mostKill
        GameApp.dataManager.userData.avgLifeTime = parseInt((GameApp.dataManager.userData.avgLifeTime + GameApp.dataManager.globalData.lifeTime) / GameApp.dataManager.userData.allPlayNum)
        GameApp.dataManager.addCoin(allCoin)
    },
    homeBtnClick() {
        GameApp.audioManager.playEffect('click')
        var self = this
        if (window.AdManager) {
            window.AdManager.showInterstitial(function () {
                GameApp.uiManager.showUI("LoginUI")
            })
        } else {
            GameApp.uiManager.showUI("LoginUI")
        }
    },
    rewardBtnClick() {
        if (window.wx) {
            GameApp.uiManager.showToast("Coming Soon!")
            return
        }
        if (!this.onceClick) return;
        this.onceClick = false
        GameApp.audioManager.playEffect('click')
        var self = this
        if (window.tt) {
            Utils.addVideo("addVideo", function () { //看完了
                self.onceClick = true
                GameApp.dataManager.addPlayedVideoNum()
                GameApp.uiManager.showPopup('OpenBoxPopup', (node) => {
                    var getNum = Tools.randomNum(100, 1000)
                    GameApp.dataManager.addCoin(getNum)
                    node.getComponent('OpenBoxPopup').init(GameApp.uiManager.boxSkinDataGroup[1], 1, getNum)
                    self.onceClick = true
                    self.rewardBtnNode.interactable = false
                }, false)
            }, function (_info) { //没看完
                self.onceClick = true
                _info ? GameApp.uiManager.showToast(_info) : GameApp.uiManager.showToast("Video not finished!")
            })
        } else if (window.AdManager) {
            // 原生 Android：展示 AdMob 激励视频，看完给奖励
            window.AdManager.showRewarded(function () { //看完了
                self.onceClick = true
                GameApp.dataManager.addPlayedVideoNum()
                GameApp.uiManager.showPopup('OpenBoxPopup', (node) => {
                    var getNum = Tools.randomNum(100, 1000)
                    GameApp.dataManager.addCoin(getNum)
                    node.getComponent('OpenBoxPopup').init(GameApp.uiManager.boxSkinDataGroup[1], 1, getNum)
                    self.onceClick = true
                    self.rewardBtnNode.interactable = false
                }, false)
            }, function (_info) { //没看完
                self.onceClick = true
                _info ? GameApp.uiManager.showToast(_info) : GameApp.uiManager.showToast("Video not finished!")
            })
        } else {
            // 兜底：Web/编辑器无广告时直接给奖励
            self.onceClick = true
            GameApp.dataManager.addPlayedVideoNum()
            GameApp.uiManager.showPopup('OpenBoxPopup', (node) => {
                var getNum = Tools.randomNum(100, 1000)
                GameApp.dataManager.addCoin(getNum)
                node.getComponent('OpenBoxPopup').init(GameApp.uiManager.boxSkinDataGroup[1], 1, getNum)
                self.onceClick = true
                self.rewardBtnNode.interactable = false
            }, false)
        }
    },
    recordBtnClick() {
        if (!this.onceClick) return
        this.onceClick = false
        var self = this
        GameApp.audioManager.playEffect('click')
        if (this.clickedShare) {
            Utils.shareRecord(GameApp.dataManager.globalData.recordPath, function () {
                // GameApp.dataManager.changeRecordState(RecordState.RECORD)
                self.onceClick = true
                console.log("分享完成了")
            }, function () {
                self.onceClick = true
                console.log("分享失败了")
            })
            GameApp.dataManager.changeRecordState(RecordState.READY)
            return;
        }
        if (GameApp.dataManager.globalData.recordTimer < 3) {
            self.onceClick = true
            GameApp.uiManager.showToast("Recording too short (min 3s)!")
            // console.log("请过一会儿再分享")
            return;
        } else {
            console.log("结束了")
            var self = this
            Utils.stopRecord(function (res) {
                if (res != null) {
                    GameApp.dataManager.globalData.recordPath = res.videoPath
                }
                self.clickedShare = true
                GameApp.dataManager.changeRecordState(RecordState.READY)
                Utils.shareRecord(GameApp.dataManager.globalData.recordPath, function () {
                    // GameApp.dataManager.changeRecordState(RecordState.RECORD)
                    self.onceClick = true
                    console.log("分享完成了")
                }, function () {
                    self.onceClick = true
                    console.log("分享失败了")
                })

            })

        }
    },
});

cc._RF.pop();
}, {"Utils":"Utils"} ],
ParatrooperEnemy: [ function(e, a) {
"use strict";
cc._RF.push(a, "bf863F2RelJYKW79OD4Wy5c", "ParatrooperEnemy");
cc.Class({
extends: cc.Component,
properties: {
_borderGroup: []
},
init: function(e) {
this._borderGroup = e;
},
update: function() {
var e = this.node.position;
e.x < this._borderGroup[0].x && (e.x = this._borderGroup[0].x);
e.x > this._borderGroup[1].x && (e.x = this._borderGroup[1].x);
e.y > this._borderGroup[0].y && (e.y = this._borderGroup[0].y);
e.y < this._borderGroup[2].y && (e.y = this._borderGroup[2].y);
this.node.setPosition(e);
}
});
cc._RF.pop();
}, {} ],
ParatrooperPlayer: [ function(e, a) {
"use strict";
cc._RF.push(a, "248fc4jZoZIZJMVVhMKdpCk", "ParatrooperPlayer");
var t = e("JoystickCommon");
cc.Class({
extends: cc.Component,
properties: {
moveDir: {
default: cc.v2(1, 0),
displayName: "Move Dir",
tooltip: "移动方向"
},
_speedType: {
default: t.SpeedType.STOP,
displayName: "Speed Type",
type: t.SpeedType,
tooltip: "速度级别"
},
_moveSpeed: {
default: 0,
displayName: "Move Speed",
tooltip: "移动速度"
},
stopSpeed: {
default: 0,
type: cc.Integer,
tooltip: "停止时速度"
},
fastSpeed: {
default: 100,
type: cc.Integer,
tooltip: "最快速度"
},
_borderGroup: []
},
onLoad: function() {},
onEnable: function() {},
onDisable: function() {},
onDestroy: function() {},
init: function(e) {
this._borderGroup = e;
},
move: function() {
var e = this.node.position.add(this.moveDir.mul(this._moveSpeed / 60));
e.x < this._borderGroup[0].x && (e.x = this._borderGroup[0].x);
e.x > this._borderGroup[1].x && (e.x = this._borderGroup[1].x);
e.y > this._borderGroup[0].y && (e.y = this._borderGroup[0].y);
e.y < this._borderGroup[2].y && (e.y = this._borderGroup[2].y);
this.node.setPosition(e);
},
setSpeedType: function(e) {
this._isDie || this._speedType != e && (this._speedType = e);
},
setDir: function(e) {
this.moveDir = e;
},
update: function() {
switch (this._speedType) {
case t.SpeedType.STOP:
this._moveSpeed = this.stopSpeed;
break;

case t.SpeedType.NORMAL:
case t.SpeedType.FAST:
this._moveSpeed = this.fastSpeed;
}
this.move();
},
lateUpdate: function() {
GameApp.uiManager.mapCamera.node.setPosition(this.node.position);
}
});
cc._RF.pop();
}, {
JoystickCommon: "JoystickCommon"
} ],
PlaneUI: [ function(e, a) {
"use strict";
cc._RF.push(a, "31f24zVlipJbrVcAJ0zIaIp", "PlaneUI");
cc.Class({
extends: cc.Component,
properties: {
planeNode: cc.Node,
mapNode: cc.Node,
_chooseType: 0,
_speedUp: !1
},
onLoad: function() {},
init: function(e) {
this._speedUp = e;
var a = Tools.randomNum(0, 3);
this._chooseType = a % 2;
this.planeNode.setPosition(this.node.children[0].convertToNodeSpaceAR(this.mapNode.children[a].convertToWorldSpaceAR(cc.v2(0, 0))));
this.planeNode.angle = [ -135, 135, 45, -45 ][a];
switch (a) {
case 0:
this.planeNode.runAction(cc.moveTo(5, this.mapNode.children[2].position));
break;

case 1:
this.planeNode.runAction(cc.moveTo(5, this.mapNode.children[3].position));
break;

case 2:
this.planeNode.runAction(cc.moveTo(5, this.mapNode.children[0].position));
break;

case 3:
this.planeNode.runAction(cc.moveTo(5, this.mapNode.children[1].position));
}
GameApp.audioManager.playEffect("plane", 1, 2);
},
jumpBtnClick: function() {
var e = this;
GameApp.audioManager.playEffect("click");
this.planeNode.stopAllActions();
GameApp.uiManager.showUI("GameUI", function(a) {
var t = 0, i = 0;
if (0 == e._chooseType) {
t = cc.v2(e.mapNode.children[0].position).sub(e.mapNode.children[2].position).mag();
i = cc.v2(e.planeNode.position).sub(e.mapNode.children[0].position).mag();
} else {
t = cc.v2(e.mapNode.children[1].position).sub(e.mapNode.children[3].position).mag();
i = cc.v2(e.planeNode.position).sub(e.mapNode.children[3].position).mag();
}
var n = i / t;
a.getComponent("GameUI").init(e._chooseType, n, e._speedUp);
});
}
});
cc._RF.pop();
}, {} ],
Player: [ function(e, a) {
"use strict";
cc._RF.push(a, "175c9l71jJIOK/erMuxWhel", "Player");
var t = e("JoystickCommon");
cc.Class({
extends: cc.Component,
properties: {
moveDir: {
default: cc.v2(1, 0),
displayName: "Move Dir",
tooltip: "移动方向"
},
_speedType: {
default: t.SpeedType.STOP,
displayName: "Speed Type",
type: t.SpeedType,
tooltip: "速度级别"
},
_moveSpeed: {
default: 0,
displayName: "Move Speed",
tooltip: "移动速度"
},
stopSpeed: {
default: 0,
type: cc.Integer,
tooltip: "停止时速度"
},
roleAnim: {
default: null,
type: sp.Skeleton,
tooltip: "角色的Spine动画组件"
},
_gunDir: {
default: cc.v2(1, 0)
},
gunAnim: {
default: null,
type: sp.Skeleton,
tooltip: "枪的Spine动画组件"
},
gunNode: {
default: null,
type: cc.Node,
tooltip: "枪节点"
},
_haveGun: !1,
gunData: {
default: {}
},
skinData: {
default: {}
},
_pbc: cc.PhysicsBoxCollider,
nameUI: cc.Label,
bulletPrefab: cc.Prefab,
tempGroundWeapon: null,
hpBar: cc.ProgressBar,
amoBar: cc.ProgressBar,
starNode: cc.Node,
lastHitBullet: null,
_isAim: !1,
_aimTimer: 0,
_aimInterval: .05,
_stepTimer: 0,
_stepInterval: .3,
_isDie: !1,
arrowNode: cc.Node,
_mapNoGun: !1,
_isProtect: !1,
_isGas: !1,
_inGasTimer: 0,
_inGasInterval: .5
},
onLoad: function() {
GameApp.eventManager.on(EventNames.EVENT_PLAYER_SHOOT, this.shoot.bind(this));
GameApp.eventManager.on(EventNames.EVENT_PLAYER_RELOAD, this.reload.bind(this));
GameApp.eventManager.on(EventNames.EVENT_PICKUP_WEAPON, this.pickUpWeapon.bind(this));
GameApp.eventManager.on(EventNames.EVENT_UPDATE_TOPBAR_SHOW, this.updatePlayerTopBarShow.bind(this));
GameApp.eventManager.on(EventNames.EVENT_AIM, this.aimState.bind(this));
GameApp.eventManager.on(EventNames.EVENT_THEGAMESTART, this.theGameStart.bind(this));
GameApp.eventManager.on(EventNames.EVENT_FLASH, this.doFlash.bind(this));
GameApp.eventManager.on(EventNames.EVENT_RESUME_HEALTH, this.doResumeHealth.bind(this));
GameApp.eventManager.on(EventNames.EVENT_UPDATE_STAR_SHOW, this.updateStarShow.bind(this));
this._pbc = this.getComponent(cc.PhysicsBoxCollider);
this._pbc.tag = Tags.player;
},
onEnable: function() {},
onDisable: function() {},
onDestroy: function() {
GameApp.eventManager.removeListener(EventNames.EVENT_PLAYER_SHOOT);
GameApp.eventManager.removeListener(EventNames.EVENT_PLAYER_RELOAD);
GameApp.eventManager.removeListener(EventNames.EVENT_PICKUP_WEAPON);
GameApp.eventManager.removeListener(EventNames.EVENT_UPDATE_TOPBAR_SHOW);
GameApp.eventManager.removeListener(EventNames.EVENT_AIM);
GameApp.eventManager.removeListener(EventNames.EVENT_THEGAMESTART);
GameApp.eventManager.removeListener(EventNames.EVENT_FLASH);
GameApp.eventManager.removeListener(EventNames.EVENT_RESUME_HEALTH);
GameApp.eventManager.removeListener(EventNames.EVENT_UPDATE_STAR_SHOW);
},
init: function() {
GameApp.dataManager.globalData.isInGame && this.roleProtect();
this.skinData = GameApp.dataManager.jsonData.SkinsData[GameApp.dataManager.userData.choosedSkinId - 1];
this.initNameShow();
this.initSkinShow();
},
roleProtect: function() {
GameApp.audioManager.playEffect("noticeFindGun", .5);
if (!this._haveGun) {
this._isProtect = !0;
this.arrowNode.active = !0;
}
this.node.opacity = 100;
},
theGameStart: function() {
this._isProtect = !1;
this.node.opacity = 255;
},
doFlash: function() {
this._isDie || this.move(null, !0);
},
doResumeHealth: function() {
this._isDie || this.resumeHealth(GameApp.dataManager.getResumeHealthNum());
},
resumeHealth: function(e) {
var a = this;
this.node.runAction(cc.sequence(cc.callFunc(function() {
GameApp.uiManager.showGameObject("InfoLabel", function(a) {
a.getComponent(cc.RichText).string = "<b><color=green>+" + e + "</color></b>";
var t = cc.callFunc(function() {
GameApp.dataManager.addHp(e);
a.setPosition(0, 110);
}), i = cc.sequence(t, cc.spawn(cc.fadeIn(.2), cc.scaleTo(0, 1.5), cc.moveTo(.3, cc.v2(0, 190))), cc.fadeOut(.3), cc.callFunc(function() {
a.destroy();
}));
a.runAction(i);
}, a.node);
}), cc.delayTime(.3)).repeat(4));
},
updateStarShow: function() {
for (var e = 0, a = 0; a < 4; a++) e += GameApp.dataManager.globalData.getItemAttrArr[a].rank;
if (0 == e) this.starNode.active = !1; else {
var t = parseInt((e - 1) / 3), i = e - 3 * t;
this.starNode.children[0].getComponent(cc.Sprite).spriteFrame = GameApp.uiManager.commonAtlas.getSpriteFrame("level_bg_" + (t + 1));
this.starNode.children[1].getComponent(cc.Sprite).spriteFrame = GameApp.uiManager.commonAtlas.getSpriteFrame("level_star_" + (t + 1) + "_" + i);
this.starNode.active = !0;
}
},
initNameShow: function() {
this.nameUI.string = GameApp.dataManager.userData.playerName;
},
initSkinShow: function() {
if (GameApp.dataManager.userData.choosedSkinId < 21) {
this.roleAnim.skeletonData = GameApp.uiManager.normalSkinData;
this.roleAnim.setSkin(this.skinData.skinname);
} else this.roleAnim.skeletonData = GameApp.uiManager.advanceSkinDataGroup[GameApp.dataManager.userData.choosedSkinId - 21];
var e = GameApp.dataManager.userData.choosedSkinId < 21 ? [ "await" ] : [ "await_fight_1" ];
this.roleAnim.setAnimation(0, e[0], !0);
},
updatePlayerTopBarShow: function() {
this.hpBar.progress = GameApp.dataManager.globalData.curHp / GameApp.dataManager.globalData.maxHp;
this.amoBar.progress = GameApp.dataManager.globalData.curAmoNum / GameApp.dataManager.globalData.maxAmoNum;
},
move: function(e, a) {
if (a) {
var t = GameApp.uiManager.getGame("GameMap").getComponent("GameMap").enemySpawnPosGroupNode.children, i = this.node.position.add(this.moveDir.mul(1e3));
i.x < t[0].x && (i.x = t[0].x);
i.x > t[1].x && (i.x = t[1].x);
i.y > t[0].y && (i.y = t[0].y);
i.y < t[2].y && (i.y = t[2].y);
this.node.setPosition(i);
GameApp.audioManager.playEffect("flash");
} else {
if (0 != this._moveSpeed) {
this._stepTimer -= e;
if (this._stepTimer < 0) {
this._stepTimer = this._stepInterval;
GameApp.audioManager.playEffect("run", .3);
}
}
var n = 90 - cc.misc.radiansToDegrees(Math.atan2(this.moveDir.y, this.moveDir.x));
this.roleAnim.node.scaleX = n > 180 || n < 0 ? -1 : 1;
var o = this.node.position.add(this.moveDir.mul(this._moveSpeed * e));
this.node.setPosition(o);
GameApp.eventManager.emit(EventNames.EVENT_UPDATE_MIPMAP_PLAYER, cc.v2(this.node.x / 50, this.node.y / 50));
}
},
setSpeedType: function(e) {
if (!this._isDie && this._speedType != e) {
this._speedType = e;
var a = GameApp.dataManager.userData.choosedSkinId < 21 ? [ "await", "run2", "run2" ] : [ "await_fight_1", "run", "run" ];
this.roleAnim && this.roleAnim.setAnimation(0, a[e], !0);
}
},
setDir: function(e) {
if (!this._isDie) {
this.moveDir = e;
this._isAim || this.setGunDir(e);
}
},
setGunDir: function(e) {
if (this._haveGun && this.gunNode) {
null == e && (e = this.moveDir);
this._gunDir = e;
this.gunNode.rotation = -cc.misc.radiansToDegrees(Math.atan2(e.y, e.x));
var a = 90 - this.gunNode.rotation;
this.gunNode.scaleY = a > 180 || a < 0 ? -1 : 1;
}
},
setArrowDir: function(e) {
this.arrowNode.setPosition(cc.v2(this.arrowNode.parent.position).add(e.mul(100)));
this.arrowNode.children[0].children[0].setPosition(cc.v2(this.arrowNode.children[0].position).add(e.mul(30)));
this.arrowNode.children[0].children[0].rotation = -cc.misc.radiansToDegrees(Math.atan2(e.y, e.x));
},
update: function(e) {
if (!this._isDie) {
GameApp.dataManager.globalData.isInGame && (GameApp.dataManager.globalData.lifeTime += e);
switch (this._speedType) {
case t.SpeedType.STOP:
this._moveSpeed = this.stopSpeed;
break;

case t.SpeedType.NORMAL:
this._moveSpeed = GameApp.dataManager.globalData.curSpeed;
break;

case t.SpeedType.FAST:
this._moveSpeed = GameApp.dataManager.globalData.curSpeed + Math.floor(GameApp.dataManager.globalData.curSpeed * GameApp.dataManager.getEquipItemAttr(EquipType.speed));
}
this.move(e);
this.checkGas(e);
if (!this._haveGun && !this._mapNoGun) {
this._aimTimer -= e;
if (this._aimTimer < 0) {
this._aimTimer = this._aimInterval;
this.arrowToNearestGun();
}
}
if (!this._isProtect) if (this._isAim) {
this._aimTimer -= e;
if (this._aimTimer < 0) {
this._aimTimer = this._aimInterval;
this.aimToNearest();
}
} else this._aimTimer = 0;
}
},
lateUpdate: function() {
GameApp.uiManager.mapCamera.node.setPosition(this.node.position);
},
checkGas: function(e) {
if (null != GameApp.dataManager.globalData.gasConfig) if (cc.v2(GameApp.dataManager.globalData.gasConfig.safePosition).sub(cc.v2(this.node.position)).mag() > GameApp.dataManager.globalData.gasConfig.gasCircle / 2) {
this._inGasTimer -= e;
if (this._inGasTimer < 0) {
this._inGasTimer = this._inGasInterval;
this.beDamage(5, -1);
}
this._isGas = !0;
} else this._isGas = !1; else this._isGas = !1;
},
aimState: function(e) {
if (!this._isDie && this._haveGun) {
this._isAim = e;
this._isAim && this.aimToNearest();
}
},
aimToNearest: function() {
var e = GameApp.dataManager.globalData.allRoleArr.concat();
Tools.removeArray(e, this.getComponent("Player"));
for (var a = 1e6, t = -1, i = 0; i < e.length; i++) {
var n = cc.v2(e[i].node.position).sub(cc.v2(this.node.position)).mag();
if (n < a && n < 1.4 * this.gunData.range) {
a = n;
t = i;
}
}
var o = null;
if (-1 == t) this._isAim = !1; else {
this._isAim = !0;
var s = e[t].node;
o = cc.v2(s.position).sub(cc.v2(this.node.position)).normalize();
}
this.setGunDir(o);
},
arrowToNearestGun: function() {
for (var e = GameApp.dataManager.globalData.allGunArr.concat(), a = 1e6, t = -1, i = 0; i < e.length; i++) {
var n = cc.v2(e[i].position).sub(cc.v2(this.node.position)).mag();
if (n < a) {
a = n;
t = i;
}
}
var o = null;
if (-1 == t) {
this._mapNoGun = !0;
this.arrowNode.active = !1;
} else {
var s = e[t];
o = cc.v2(s.position).sub(cc.v2(this.node.position)).normalize();
this.setArrowDir(o);
}
},
shoot: function() {
if (!this._isDie && this._haveGun) {
if (GameApp.dataManager.reduceAmo()) {
this.gunAnim.setAnimation(0, "attack_" + this.gunData.skinname, !1);
var e = Math.ceil(this.gunData.power * (GameApp.dataManager.globalData.curDamage + GameApp.dataManager.getEquipItemAttr(EquipType.damage))), a = !1;
if (Tools.isCrit(GameApp.dataManager.globalData.curCrit + GameApp.dataManager.getEquipItemAttr(EquipType.crit))) {
e *= 2;
a = !0;
}
if (1002 == this.gunData.weaponid) {
GameApp.audioManager.playEffect("shot_shoot", .6);
var t = cc.instantiate(this.bulletPrefab), i = cc.instantiate(this.bulletPrefab), n = cc.instantiate(this.bulletPrefab), o = this.node.parent.parent.convertToNodeSpaceAR(this.gunNode.children[0].convertToWorldSpaceAR(cc.v2(0, 0)));
t.parent = i.parent = n.parent = this.node.parent.parent;
t.setPosition(o);
i.setPosition(o);
n.setPosition(o);
t.rotation = this.gunNode.rotation;
i.rotation = this.gunNode.rotation + 30;
n.rotation = this.gunNode.rotation - 30;
var s = cc.v2(this._gunDir), r = t.getComponent("Bullet");
r._belongTag = this._pbc.tag;
r._belongName = GameApp.dataManager.userData.playerName;
r._flyDir = s;
r.init(this.gunData, e, a);
var c = i.getComponent("Bullet");
c._belongTag = this._pbc.tag;
c._belongName = GameApp.dataManager.userData.playerName;
c._flyDir = s.rotate(-cc.misc.degreesToRadians(30));
c.init(this.gunData, e, a);
var l = n.getComponent("Bullet");
l._belongTag = this._pbc.tag;
l._belongName = GameApp.dataManager.userData.playerName;
l._flyDir = s.rotate(-cc.misc.degreesToRadians(-30));
l.init(this.gunData, e, a);
} else {
1003 == this.gunData.weaponid || 1103 == this.gunData.weaponid ? GameApp.audioManager.playEffect("charge_shoot", .6) : 1005 == this.gunData.weaponid || 1105 == this.gunData.weaponid ? GameApp.audioManager.playEffect("missile_shoot", .6) : 1102 == this.gunData.weaponid && GameApp.audioManager.playEffect("shot_shoot", .6);
var p = cc.instantiate(this.bulletPrefab), d = this.node.parent.parent.convertToNodeSpaceAR(this.gunNode.children[0].convertToWorldSpaceAR(cc.v2(0, 0)));
p.parent = this.node.parent.parent;
p.setPosition(d);
p.rotation = this.gunNode.rotation;
var h = p.getComponent("Bullet");
h._belongTag = this._pbc.tag;
h._belongName = GameApp.dataManager.userData.playerName;
h._flyDir = this._gunDir;
h.init(this.gunData, e, a);
}
this.updatePlayerTopBarShow();
} else GameApp.uiManager.getUI(GameApp.uiManager.uiRoot.children[0].name).getComponent(GameApp.uiManager.uiRoot.children[0].name).reloadBtnClick();
0 == GameApp.dataManager.globalData.curAmoNum && GameApp.uiManager.getUI(GameApp.uiManager.uiRoot.children[0].name).getComponent(GameApp.uiManager.uiRoot.children[0].name).reloadBtnClick();
}
},
reload: function() {
if (!this._isDie && this._haveGun) {
GameApp.audioManager.playEffect("reload", .6);
this.gunAnim.setAnimation(0, "reload_" + this.gunData.skinname, !1);
}
},
equipWeapon: function(e) {
GameApp.audioManager.playEffect("pick_item", .6);
this.gunData = GameApp.dataManager.jsonData.WeaponData[e];
this._haveGun = !0;
this.arrowNode.active = !1;
GameApp.eventManager.emit(EventNames.EVENT_SHOW_RELOAD_UI, !0);
GameApp.dataManager.globalData.shootInterval = this.gunData.shootdelay;
GameApp.dataManager.globalData.reloadInterval = this.gunData.reloaddelay;
GameApp.dataManager.globalData.maxAmoNum = this.gunData.clipnum;
GameApp.dataManager.reloadAmo();
this.gunNode.active = !0;
this.gunAnim.skeletonData = e < 3 ? GameApp.uiManager.gunSkinDataGroup[0] : GameApp.uiManager.gunSkinDataGroup[1];
this.gunAnim.setSkin(this.gunData.skinname);
this.setGunDir(this.moveDir);
},
getItem: function() {},
onBeginContact: function(e, a, t) {
if (a.tag != Tags.empty) if (t.tag == Tags.item) {
var i = t.node.getComponent("GroundItem");
if (i.itemType._type == ItemType.weapon) {
this.tempGroundWeapon = i;
if (this._haveGun) GameApp.eventManager.emit(EventNames.EVENT_SHOW_GUN_UI, !0, GameApp.dataManager.jsonData.WeaponData[i.itemType._kind]); else {
Tools.removeArray(GameApp.dataManager.globalData.allGunArr, t.node);
this.pickUpWeapon();
}
} else i.itemType._type == ItemType.item && this.getItem();
} else if (t.tag == Tags.bullet) {
if (!GameApp.dataManager.globalData.isInGame) return;
if (this._isDie) return;
var n = t.node.getComponent("Bullet");
if (n._belongTag == a.tag) return;
if (t.node == this.lastHitBullet) return;
this.lastHitBullet = t.node;
this.beDamage(n._power, n._belongTag, n._belongName, n._isCrit);
} else if (t.tag == Tags.boom) {
if (this._isDie) return;
this.beDamage(999, -2);
}
},
onEndContact: function(e, a, t) {
if (a.tag != Tags.empty && t.tag == Tags.item) {
var i = t.node.getComponent("GroundItem");
if (i.itemType._type == ItemType.weapon) {
this.tempGroundWeapon = null;
GameApp.eventManager.emit(EventNames.EVENT_SHOW_GUN_UI, !1);
} else i.itemType._type, ItemType.item;
}
},
pickUpWeapon: function() {
var e = this.tempGroundWeapon.itemType._kind;
if (this._haveGun) {
var a = {
_type: ItemType.weapon,
_kind: GameApp.dataManager.jsonData.WeaponData.indexOf(this.gunData)
};
this.tempGroundWeapon.init(a);
GameApp.eventManager.emit(EventNames.EVENT_SHOW_GUN_UI, !0, this.gunData);
} else this.tempGroundWeapon.node.destroy();
this.equipWeapon(e);
},
beDamage: function(e, a, t, i) {
var n = this;
GameApp.uiManager.showGameObject("InfoLabel", function(a) {
var t = a.parent.convertToNodeSpaceAR(n.node.convertToWorldSpaceAR(cc.v2(.5, .5)));
a.setPosition(t);
var o = Math.ceil(e * GameApp.dataManager.globalData.curDef) + Math.ceil(e * GameApp.dataManager.getEquipItemAttr(EquipType.def)), s = "<color=red>-" + (e -= o) + "</color>";
i && (s = "<color=red>CRIT -" + e + "</color>");
o && (s += "<color=#0fffff> DEF -" + o + "</color>");
a.getComponent(cc.RichText).string = "<b>" + s + "</b>";
var r = cc.v2(Tools.randomNum(60, 100), Tools.randomNum(60, 100)), c = [ t, cc.v2(t.x + r.x - 20, t.y + r.y + 20), t.add(r) ], l = cc.sequence(cc.spawn(cc.fadeIn(.2), cc.scaleTo(.3, 1.5), cc.bezierTo(.3, c)), cc.delayTime(.5), cc.fadeOut(.3), cc.callFunc(function() {
a.destroy();
}));
a.runAction(l);
}, this.node.parent.parent);
if (GameApp.dataManager.reduceHp(e)) ; else {
GameApp.audioManager.playEffect("maleDeath", .5);
this.node.parent = GameApp.uiManager.getGame("GameMap").getChildByName("DeadObjectNode");
this._pbc.enabled = !1;
this._isDie = !0;
if (-1 == a) GameApp.uiManager.showToast(GameApp.dataManager.userData.playerName + " was eliminated by poison gas"); else if (-2 == a) GameApp.uiManager.showToast(GameApp.dataManager.userData.playerName + " was eliminated by bombing"); else {
var o = GameApp.dataManager.addKillNum(a, t);
if (o > 1) {
var s = o > 5 ? 5 : o;
GameApp.audioManager.playEffect("kill" + s, .5);
GameApp.uiManager.showToast(t, null, o);
} else GameApp.uiManager.showToast(t + " killed " + GameApp.dataManager.userData.playerName);
}
if (this._haveGun) {
var r = GameApp.uiManager.gameRoot.children[0].getComponent("GameMap");
GameApp.uiManager.showGameObject("GroundItem", function(e) {
var a = r.allGunNode.convertToNodeSpaceAR(n.node.convertToWorldSpaceAR(cc.v2(0, 0)));
e.parent = r.allGunNode;
e.setPosition(a);
var t = {
_type: ItemType.weapon,
_kind: Tools.getIndex(GameApp.dataManager.jsonData.WeaponData, n.gunData)
};
e.getComponent("GroundItem").init(t);
GameApp.dataManager.globalData.allGunArr.push(e);
});
}
var c = GameApp.dataManager.userData.choosedSkinId < 21 ? [ "dead" ] : [ "dead2" ];
this.roleAnim.setAnimation(0, c[0], !1);
this.gunNode.active = !1;
Tools.removeArray(GameApp.dataManager.globalData.allRoleArr, this.node.getComponent("Player"));
var l = GameApp.dataManager.globalData.allRoleArr.length;
null == GameApp.uiManager.getPopup("OverPopup") && GameApp.uiManager.showPopup("OverPopup", function(e) {
e.getComponent("OverPopup").init(!1, l + 1);
});
GameApp.eventManager.emit(EventNames.EVENT_SHOW_ALLROLENUM_UI);
}
}
});
cc._RF.pop();
}, {
JoystickCommon: "JoystickCommon"
} ],
PrefabPath: [ function(e, a) {
"use strict";
cc._RF.push(a, "d25dcKl/4dFeZ+1ROEIEuTd", "PrefabPath");
a.exports = {
ToastUI: "uiPrefab/ToastUI",
SplashUI: "uiPrefab/SplashUI",
LoginUI: "uiPrefab/LoginUI",
SkinUI: "uiPrefab/SkinUI",
SkinInfoPopup: "uiPrefab/SkinInfoPopup",
BoxUI: "uiPrefab/BoxUI",
GunUI: "uiPrefab/GunUI",
RankUI: "uiPrefab/RankUI",
GiftPopup: "uiPrefab/GiftPopup",
OpenBoxPopup: "uiPrefab/OpenBoxPopup",
PrepareUI: "uiPrefab/PrepareUI",
PrepareMap: "uiPrefab/PrepareMap",
Player: "game/Player",
Enemy: "game/Enemy",
GroundItem: "game/GroundItem",
PlaneUI: "uiPrefab/PlaneUI",
GameUI: "uiPrefab/GameUI",
GameMap: "uiPrefab/GameMap",
ParatrooperPlayer: "game/ParatrooperPlayer",
ParatrooperEnemy: "game/ParatrooperEnemy",
InfoLabel: "game/InfoLabel",
DropBox: "game/DropBox",
MipBox: "game/MipBox",
Boom: "game/Boom",
OverPopup: "uiPrefab/OverPopup",
DailyPopup: "uiPrefab/DailyPopup",
ActivityPopup: "uiPrefab/ActivityPopup"
};
cc._RF.pop();
}, {} ],
PrepareMap: [ function(e, a) {
"use strict";
cc._RF.push(a, "f0242hMp5pE/YgD+xqZxRob", "PrepareMap");
cc.Class({
extends: cc.Component,
properties: {
tiledMap: cc.TiledMap,
objectPrefab: cc.Prefab,
colliderPrefab: cc.Prefab,
groundItemPrefab: cc.Prefab,
waitLabel: cc.Node,
allObjectNode: cc.Node,
allColliderNode: cc.Node,
allGunNode: cc.Node,
enemySpawnPosGroupNode: cc.Node,
mapAtlas: cc.SpriteAtlas,
_timer0: .1,
_timer: .1,
readyToSort: !1
},
onLoad: function() {
this.initMapShow();
this.showPlayer();
this.showEnemy();
},
update: function(e) {
if (this.readyToSort) {
this._timer -= e;
if (this._timer < 0) {
this._timer = this._timer0;
this.sortAll();
}
}
},
initMapShow: function() {
var e = this;
GameApp.dataManager.globalData.allRoleArr = [];
GameApp.dataManager.globalData.allGunArr = [];
var a = this.tiledMap.getLayer("wall");
this.tiledMap.getObjectGroup("dynamic")._objects.forEach(function(t) {
var i = cc.instantiate(e.objectPrefab);
i.getComponent(cc.Sprite).spriteFrame = e.mapAtlas.getSpriteFrame(t.name.split(".")[0]);
i.parent = e.allColliderNode;
var n = a.getPositionAt(e.getTilePos(cc.v2(t.x, t.y)));
i.setPosition(n);
var o = e.allObjectNode.convertToNodeSpaceAR(i.convertToWorldSpaceAR(cc.v2(0, 0)));
i.parent = e.allObjectNode;
i.setPosition(o);
});
this.tiledMap.getObjectGroup("collision")._objects.forEach(function(a) {
var t = cc.instantiate(e.colliderPrefab), i = t.getComponent(cc.PhysicsBoxCollider);
i.size = cc.size(a.width, a.height);
i.offset = cc.v2(a.width / 2, -a.height / 2);
i.apply();
e.allColliderNode.addChild(t);
t.setPosition(cc.v2(a.x, a.y));
i.tag = Tags.collider;
});
this.tiledMap.getObjectGroup("gun")._objects.forEach(function(t) {
var i = cc.instantiate(e.groundItemPrefab);
i.parent = e.allColliderNode;
var n = a.getPositionAt(e.getTilePos(cc.v2(t.x, t.y)));
i.setPosition(n);
var o = e.allGunNode.convertToNodeSpaceAR(i.convertToWorldSpaceAR(cc.v2(0, 0)));
i.parent = e.allGunNode;
i.setPosition(o);
var s = {
_type: ItemType.weapon,
_kind: Tools.randomNum(0, 5)
};
i.getComponent("GroundItem").init(s);
GameApp.dataManager.globalData.allGunArr.push(i);
});
},
getTilePos: function(e) {
var a = this.tiledMap.node.getContentSize(), t = this.tiledMap.getTileSize(), i = Math.floor(e.x / t.width), n = Math.floor((a.height - e.y) / t.height);
return cc.v2(i, n);
},
showPlayer: function() {
var e = this;
GameApp.uiManager.showGameObject("Player", function(a) {
var t = a.getComponent("Player");
GameApp.uiManager.getUI("PrepareUI").getComponent("PrepareUI").joystick.getComponent("Joystick").player = t;
t.init();
GameApp.dataManager.globalData.allRoleArr.push(t);
e.readyToSort = !0;
}, this.allObjectNode);
},
showEnemy: function() {
for (var e = this.enemySpawnPosGroupNode.children, a = Tags.enemy, t = 0; t < 5; t++) t + 1 != GameApp.dataManager.userData.choosedSkinId && GameApp.uiManager.showGameObject("Enemy", function(i) {
i.getComponent(cc.PhysicsBoxCollider).tag = a++;
i.setPosition(cc.v2(Tools.randomNum(e[0].x, e[1].x), Tools.randomNum(e[2].y, e[0].y)));
var n = i.getComponent("Enemy");
n.init(t + 1, GameApp.dataManager.jsonData.RobotName[t]);
GameApp.dataManager.globalData.allRoleArr.push(n);
}, this.allObjectNode);
var i = function() {
if (30 != t) {
t + 1 == GameApp.dataManager.userData.choosedSkinId || GameApp.uiManager.showGameObject("Enemy", function(i) {
i.getComponent(cc.PhysicsBoxCollider).tag = a++;
i.setPosition(cc.v2(Tools.randomNum(e[0].x, e[1].x), Tools.randomNum(e[2].y, e[0].y)));
var n = i.getComponent("Enemy");
n.init(t + 1, GameApp.dataManager.jsonData.RobotName[t]);
GameApp.dataManager.globalData.allRoleArr.push(n);
GameApp.eventManager.emit(EventNames.EVENT_SHOW_ALLROLENUM_UI);
}, this.allObjectNode);
t++;
}
}.bind(this);
this.schedule(i, .5, 25, 0);
},
sortAll: function() {
var e = this.allObjectNode.children.concat(), a = [], t = [];
for (var i in e) if (GameApp.uiManager.isInMapSight(e[i])) {
a.push({
y: e[i].y,
index: i
});
t.push(i);
}
a.sort(function(e, a) {
return a.y - e.y;
});
for (var n in a) e[a[n].index].setSiblingIndex(t[n]);
}
});
cc._RF.pop();
}, {} ],
PrepareUI: [ function(e, a) {
"use strict";
cc._RF.push(a, "2e391TZyyJPmYBLDqA+YUbL", "PrepareUI");
cc.Class({
extends: cc.Component,
properties: {
joystick: {
default: null,
type: cc.Node,
tooltip: "摇杆的脚本"
},
soundNode: cc.Node,
shootBtn: cc.Node,
reloadBtnNode: cc.Node,
amoUI: cc.Label,
allRoleNumUI: cc.Label,
weaponBtnNode: cc.Node,
prepareTopNode: cc.Node,
countDownSpGroup: [ cc.SpriteFrame ],
_shootFlag: !1,
_shootTimer: 0,
_reloadFlag: !1,
_reloadTimer: 0,
_timeCountDown: 20,
_onceCountDownAnim: !1,
_onceExecute: !0
},
onLoad: function() {
var e = this;
GameApp.dataManager.globalData.isInGame = !1;
GameApp.eventManager.on(EventNames.EVENT_UPDATE_AMO_SHOW, this.updateAmoShow.bind(this));
GameApp.eventManager.on(EventNames.EVENT_SHOW_GUN_UI, this.updateGunUIShow.bind(this));
GameApp.eventManager.on(EventNames.EVENT_SHOW_RELOAD_UI, this.updateReloadUIShow.bind(this));
GameApp.eventManager.on(EventNames.EVENT_SHOW_ALLROLENUM_UI, this.updateAllRoleNumUIShow.bind(this));
this.shootBtn.on(cc.Node.EventType.TOUCH_START, this.onTouchBegin, this);
this.shootBtn.on(cc.Node.EventType.TOUCH_END, this.onTouchLeave, this);
this.shootBtn.on(cc.Node.EventType.TOUCH_CANCEL, this.onTouchLeave, this);
GameApp.uiManager.showGame("PrepareMap");
this.weaponBtnNode.children[0].runAction(cc.rotateBy(.2, 90).repeatForever());
this.prepareTopNode.children[0].runAction(cc.sequence(cc.callFunc(function() {
e.prepareTopNode.children[0].children[0].active = !0;
}), cc.delayTime(.4), cc.callFunc(function() {
e.prepareTopNode.children[0].children[1].active = !0;
}), cc.delayTime(.4), cc.callFunc(function() {
e.prepareTopNode.children[0].children[2].active = !0;
}), cc.delayTime(.4), cc.callFunc(function() {
e.prepareTopNode.children[0].children[0].active = !1;
e.prepareTopNode.children[0].children[1].active = !1;
e.prepareTopNode.children[0].children[2].active = !1;
}), cc.delayTime(.4)).repeatForever());
this._timeCountDown = 20;
GameApp.dataManager.globalData.inGameKillNum.push({
_killNum: 0,
_belongName: GameApp.dataManager.userData.playerName
});
this.updateSoundBtnShow();
},
onDestroy: function() {
GameApp.eventManager.removeListener(EventNames.EVENT_UPDATE_AMO_SHOW);
GameApp.eventManager.removeListener(EventNames.EVENT_SHOW_GUN_UI);
GameApp.eventManager.removeListener(EventNames.EVENT_SHOW_RELOAD_UI);
GameApp.eventManager.removeListener(EventNames.EVENT_SHOW_ALLROLENUM_UI);
},
update: function(e) {
this._shootTimer -= e;
if (this._shootFlag && this._shootTimer < 0 && !this._reloadFlag) {
this._shootTimer = GameApp.dataManager.globalData.shootInterval;
this.shoot();
}
if (this._reloadFlag) {
this._reloadTimer -= e;
if (this._reloadFlag && this._reloadTimer < 0) {
this._reloadFlag = !1;
GameApp.dataManager.reloadAmo();
}
}
this._timeCountDown -= e;
if (this._timeCountDown < 6) {
this.prepareTopNode.children[0].active = !1;
this.prepareTopNode.children[1].active = !0;
this.prepareTopNode.children[2].active = !0;
this.countDownAnim();
this.prepareTopNode.children[2].getComponent(cc.Sprite).spriteFrame = this.countDownSpGroup[Math.floor(this._timeCountDown - 1)];
}
if (Math.floor(this._timeCountDown) <= 0) {
if (!this._onceExecute) return;
this._onceExecute = !1;
GameApp.uiManager.showPopup("GiftPopup", function(e) {
e.getComponent("GiftPopup").init("GameUI", 2);
});
}
},
showPlaneUI: function(e) {
GameApp.uiManager.showUI("PlaneUI", function(a) {
a.getComponent("PlaneUI").init(e);
});
},
countDownAnim: function() {
var e = this;
if (!this._onceCountDownAnim) {
this._onceCountDownAnim = !0;
cc.log("播放了");
GameApp.audioManager.playEffect("waitSceneCutDown");
var a = cc.sequence(cc.scaleTo(.2, 1.5), cc.scaleTo(.3, 1), cc.delayTime(.5), cc.callFunc(function() {
e._onceCountDownAnim = !1;
}));
this.prepareTopNode.children[2].runAction(a);
}
},
onTouchBegin: function() {
this._shootFlag = !0;
},
onTouchLeave: function() {
this._shootFlag = !1;
GameApp.eventManager.emit(EventNames.EVENT_AIM, !1);
},
shoot: function() {
GameApp.eventManager.emit(EventNames.EVENT_AIM, !0);
GameApp.eventManager.emit(EventNames.EVENT_PLAYER_SHOOT);
},
updateAmoShow: function() {
this.amoUI.string = GameApp.dataManager.globalData.curAmoNum;
GameApp.eventManager.emit(EventNames.EVENT_UPDATE_TOPBAR_SHOW);
},
updateGunUIShow: function(e, a) {
if (a) {
console.log(a);
this.weaponBtnNode.getComponent(cc.Sprite).spriteFrame = GameApp.uiManager.commonAtlas.getSpriteFrame("ui_weapon_" + a.weaponid);
this.weaponBtnNode.children[1].children[0].getComponent(cc.Label).string = a.name;
}
this.weaponBtnNode.active = e;
if (e) {
this.weaponBtnNode.scaleX = 0;
this.weaponBtnNode.scaleY = 0;
this.weaponBtnNode.runAction(cc.scaleTo(.3, 1).easing(cc.easeBackOut()));
}
},
updateReloadUIShow: function(e) {
this.reloadBtnNode.active = e;
},
updateAllRoleNumUIShow: function() {
this.allRoleNumUI.string = GameApp.dataManager.globalData.allRoleArr.length;
},
reloadBtnClick: function() {
GameApp.audioManager.playEffect("click");
if (!this._reloadFlag) {
this._reloadTimer = GameApp.dataManager.globalData.reloadInterval;
this._reloadFlag = !0;
GameApp.eventManager.emit(EventNames.EVENT_PLAYER_RELOAD);
}
},
weaponBtnClick: function() {
GameApp.audioManager.playEffect("click");
GameApp.eventManager.emit(EventNames.EVENT_PICKUP_WEAPON);
},
backBtnClick: function() {
GameApp.audioManager.playEffect("click");
GameApp.uiManager.showUI("LoginUI");
},
soundBtnClick: function() {
GameApp.audioManager.playEffect("click");
var e = !GameApp.audioManager._effectOn;
GameApp.audioManager.setEffect(e);
this.updateSoundBtnShow();
},
updateSoundBtnShow: function() {
this.soundNode.children[0].active = GameApp.audioManager._effectOn;
this.soundNode.children[1].active = !GameApp.audioManager._effectOn;
}
});
cc._RF.pop();
}, {} ],
Protocol: [ function(e, a) {
"use strict";
cc._RF.push(a, "9687aZxv/RO9ac5DcZQ91Zh", "Protocol");
cc.Class({
statics: {
Initialize: function() {}
}
});
cc._RF.pop();
}, {} ],
RankUI: [ function(e, a) {
"use strict";
cc._RF.push(a, "6d7790HceZM3JqLL+gUKux9", "RankUI");
cc.Class({
extends: cc.Component,
properties: {
allPlayNumUI: cc.Label,
winNumUI: cc.Label,
top5NumUI: cc.Label,
winRateUI: cc.Label,
kdUI: cc.Label,
avgRankUI: cc.Label,
mostKillUI: cc.Label,
avgLifeTimeUI: cc.Label
},
onLoad: function() {
this.allPlayNumUI.string = GameApp.dataManager.userData.allPlayNum;
this.winNumUI.string = GameApp.dataManager.userData.winNum;
this.top5NumUI.string = GameApp.dataManager.userData.top5Num;
this.winRateUI.string = 100 * GameApp.dataManager.userData.winRate + "%";
this.kdUI.string = GameApp.dataManager.userData.kd;
this.avgRankUI.string = GameApp.dataManager.userData.avgRank;
this.mostKillUI.string = GameApp.dataManager.userData.mostKill;
this.avgLifeTimeUI.string = Tools.toTimeString(GameApp.dataManager.userData.avgLifeTime);
},
backBtnClick: function() {
GameApp.audioManager.playEffect("click");
GameApp.uiManager.showUI("LoginUI");
}
});
cc._RF.pop();
}, {} ],
RouletteData: [ function(e, a) {
"use strict";
cc._RF.push(a, "87c70GyAa9DY7qwmvLhQogw", "RouletteData");
var t = {
ALLROATE: 360,
num: 8,
deviation: 5,
offset: 22.5,
zhuanpanData: {
default: {}
},
duration: 3,
rotateNum: 3,
load: function() {
for (var e = 1; e < 9; e++) this.zhuanpanData[e] = {
start: (this.num - (9 - e)) * this.ALLROATE / this.num - this.offset + this.deviation,
end: (this.num - (8 - e)) * this.ALLROATE / this.num - this.offset - this.deviation
};
}
};
t.load();
a.exports = t;
cc._RF.pop();
}, {} ],
SkinInfoPopup: [ function(require, module, exports) {
cc._RF.push(module, "906abQ6KhRK94jc8lii7QN9", "SkinInfoPopup");
const Utils = require("Utils")

cc.Class({
    extends: cc.Component,

    properties: {
        actorAnim: sp.Skeleton,
        nameUI: cc.Label,
        descUI: cc.Label,
        skinData: {
            default: {}
        },
        methodUIGroup: [cc.Node],
        methodBtnGroup: [cc.Node],
        onceClick: {
            default: true,
            visible: false
        }
    },

    onLoad() {
        GameApp.eventManager.on(EventNames.EVENT_UPDATE_SHOP_CHOOSED_SHOW, this.updateUnLockShow)
    },
    onDestroy() {
        GameApp.eventManager.removeListener(EventNames.EVENT_UPDATE_SHOP_CHOOSED_SHOW, this.updateUnLockShow)
    },

    // update (dt) {},

    init(_skinData) {
        this.skinData = _skinData
        this.initNameShow()
        this.initSkinShow()
        this.updateMethodShow()
    },
    initNameShow() {
        this.nameUI.string = this.skinData.name
        var colorIndex = Math.floor((this.skinData.skinid - 1) / 5)
        this.nameUI.node.color = new cc.Color().fromHEX(NameColor[colorIndex]);

        this.descUI.string = this.skinData.des
    },
    initSkinShow() {
        if (this.skinData.skinid < 21) {
            this.actorAnim.skeletonData = GameApp.uiManager.normalSkinData
            this.actorAnim.setSkin(this.skinData.skinname)
        } else {
            this.actorAnim.skeletonData = GameApp.uiManager.advanceSkinDataGroup[this.skinData.skinid - 21]
        }
        if (this.skinData.skinid < 21) {
            this.actorAnim.setAnimation(0, 'await', true)
        } else {
            this.actorAnim.setAnimation(0, 'await_main_1', false)
            this.actorAnim.setCompleteListener(() => {
                this.actorAnim.setAnimation(0, 'await_main_' + Tools.randomNum(1, 3), false)
            })
        }
    },
    updateMethodShow() {

        if (this.skinData.skinid > 25) {
            this.methodUIGroup[2].children[0].getComponent(cc.Label).string = GameApp.dataManager.userData.havePieceNum[this.skinData.skinid] + '/' + this.skinData.needpiece
            this.setpieceIcon(this.skinData.skinid)
        }

        this.updateUnLockShow(this)
    },
    updateUnLockShow(self) {
        self.methodUIGroup[0].active = self.methodBtnGroup[0].active = self.skinData.needcoin
        self.methodUIGroup[1].active = self.methodBtnGroup[1].active = self.skinData.needgem
        self.methodUIGroup[2].active = self.methodBtnGroup[2].active = self.skinData.needpiece
        self.methodBtnGroup[3].active = false
        self.methodUIGroup[0].children[0].getComponent(cc.Label).string = self.skinData.needcoin
        self.methodUIGroup[1].children[0].getComponent(cc.Label).string = GameApp.dataManager.userData.playedVideoNum + '/' + self.skinData.needgem

        var unlockarr = GameApp.dataManager.userData.unLockedSkinIdArr.concat()
        unlockarr.sort((a, b) => a - b);
        unlockarr.forEach(element => {
            if (element == self.skinData.skinid) {
                self.methodBtnGroup[0].active = false;
                self.methodBtnGroup[1].active = false;
                self.methodBtnGroup[2].active = false;
                self.methodBtnGroup[3].active = true;
                return;
            }
        });
        self.updateChoosedShow2(self)
    },
    updateChoosedShow2: function (self) {
        if (GameApp.dataManager.getChoosedSkinId() == self.skinData.skinid) {
            self.methodBtnGroup[3].children[0].active = false
            self.methodBtnGroup[3].children[1].active = true
        } else {
            self.methodBtnGroup[3].children[0].active = true
            self.methodBtnGroup[3].children[1].active = false
        }
    },
    setpieceIcon(id) {
        var self = this
        cc.loader.loadRes("texture/skin_piece/card_p_" + id, cc.SpriteFrame, function (err, spriteFrame) {
            self.methodUIGroup[2].getComponent(cc.Sprite).spriteFrame = spriteFrame
        });
    },
    selelctBtnClick() {
        GameApp.audioManager.playEffect('click')
        GameApp.dataManager.setChoosedSkinId(this.skinData.skinid)
        GameApp.eventManager.emit(EventNames.EVENT_UPDATE_SHOP_CHOOSED_SHOW, this)
    },
    coinBtnClick() {
        GameApp.audioManager.playEffect('click')
        if (GameApp.dataManager.reduceCoin(this.skinData.needcoin)) {
            GameApp.uiManager.showToast("Unlocked!")
            GameApp.dataManager.unLockSkin(this.skinData.skinid)
            GameApp.eventManager.emit(EventNames.EVENT_UPDATE_SHOP_CHOOSED_SHOW, this)
        } else {
            GameApp.uiManager.showToast("Not enough coins!")
        }
    },
    videoBtnClick() {
        if (window.wx) {
            GameApp.uiManager.showToast("Coming Soon!")
            return
        }
        if (!this.onceClick) return;
        this.onceClick = false
        GameApp.audioManager.playEffect('click')
        var self = this

        if (window.tt || cc.sys.isNative) {
            Utils.addVideo("addVideo", function () { //看完了
                self.onceClick = true
                GameApp.dataManager.addPlayedVideoNum()
                GameApp.eventManager.emit(EventNames.EVENT_UPDATE_SHOP_CHOOSED_SHOW, self)
            }, function (_info) { //没看完
                self.onceClick = true
                _info ? GameApp.uiManager.showToast(_info) : GameApp.uiManager.showToast("Video not finished!")
            })
        } else {
            self.onceClick = true
            GameApp.dataManager.addPlayedVideoNum()
            GameApp.eventManager.emit(EventNames.EVENT_UPDATE_SHOP_CHOOSED_SHOW, self)
        }


    },
    pieceBtnClick() {
        GameApp.audioManager.playEffect('click')
        GameApp.uiManager.showToast("Not enough shards! Get them from " + "<color=#faf80d>Golden Chest</color>")
    },

    onCloseBtnClick() {
        GameApp.audioManager.playEffect('click')
        GameApp.uiManager.closePopup("SkinInfoPopup")
    },

});

cc._RF.pop();
}, {"Utils":"Utils"} ],
SkinItem: [ function(e, a) {
"use strict";
cc._RF.push(a, "400f7aj7KtIOIhHbYk3GMvQ", "SkinItem");
cc.Class({
extends: cc.Component,
properties: {
actorAnim: sp.Skeleton,
nameUI: cc.Label,
skinData: {
default: {}
},
methodBtnGroup: [ cc.Node ]
},
onLoad: function() {
GameApp.eventManager.on(EventNames.EVENT_UPDATE_SHOP_CHOOSED_SHOW, this.updateUnLockShow.bind(this));
},
onDestroy: function() {
GameApp.eventManager.removeListener(EventNames.EVENT_UPDATE_SHOP_CHOOSED_SHOW);
},
init: function(e) {
this.skinData = e;
this.initNameShow();
this.initSkinShow();
this.updateMethodShow();
},
initNameShow: function() {
this.nameUI.string = this.skinData.name;
var e = Math.floor((this.skinData.skinid - 1) / 5);
this.nameUI.node.color = new cc.Color().fromHEX(NameColor[e]);
},
initSkinShow: function() {
var e = this;
if (this.skinData.skinid < 21) {
this.actorAnim.skeletonData = GameApp.uiManager.normalSkinData;
this.actorAnim.setSkin(this.skinData.skinname);
} else this.actorAnim.skeletonData = GameApp.uiManager.advanceSkinDataGroup[this.skinData.skinid - 21];
if (this.skinData.skinid < 21) this.actorAnim.setAnimation(0, "await", !0); else {
this.actorAnim.setAnimation(0, "await_main_1", !1);
this.actorAnim.setCompleteListener(function() {
e.actorAnim.setAnimation(0, "await_main_" + Tools.randomNum(1, 3), !1);
});
}
},
updateMethodShow: function() {
if (this.skinData.skinid > 25) {
this.methodBtnGroup[2].children[1].getComponent(cc.Label).string = GameApp.dataManager.userData.havePieceNum[this.skinData.skinid] + "/" + this.skinData.needpiece;
this.setpieceIcon(this.skinData.skinid);
}
this.updateUnLockShow();
},
updateUnLockShow: function() {
var e = this;
this.methodBtnGroup[0].active = this.skinData.needcoin;
this.methodBtnGroup[1].active = this.skinData.needgem;
this.methodBtnGroup[2].active = this.skinData.needpiece;
this.methodBtnGroup[3].active = !1;
this.methodBtnGroup[0].children[1].getComponent(cc.Label).string = this.skinData.needcoin;
this.methodBtnGroup[1].children[1].getComponent(cc.Label).string = GameApp.dataManager.userData.playedVideoNum + "/" + this.skinData.needgem;
var a = GameApp.dataManager.userData.unLockedSkinIdArr.concat();
a.sort(function(e, a) {
return e - a;
});
a.forEach(function(a) {
if (a != e.skinData.skinid) ; else {
e.methodBtnGroup[0].active = !1;
e.methodBtnGroup[1].active = !1;
e.methodBtnGroup[2].active = !1;
e.methodBtnGroup[3].active = !0;
}
});
this.updateChoosedShow();
},
updateChoosedShow: function() {
if (GameApp.dataManager.getChoosedSkinId() == this.skinData.skinid) {
this.methodBtnGroup[3].children[0].active = !1;
this.methodBtnGroup[3].children[1].active = !0;
} else {
this.methodBtnGroup[3].children[0].active = !0;
this.methodBtnGroup[3].children[1].active = !1;
}
},
setpieceIcon: function(e) {
var a = this;
cc.loader.loadRes("texture/skin_piece/card_p_" + e, cc.SpriteFrame, function(e, t) {
a.methodBtnGroup[2].children[0].getComponent(cc.Sprite).spriteFrame = t;
});
},
frameBtnClick: function() {
var e = this;
GameApp.audioManager.playEffect("click");
GameApp.uiManager.showPopup("SkinInfoPopup", function(a) {
a.getComponent("SkinInfoPopup").init(e.skinData);
}, !1);
},
selelctBtnClick: function() {
GameApp.audioManager.playEffect("click");
GameApp.dataManager.setChoosedSkinId(this.skinData.skinid);
GameApp.eventManager.emit(EventNames.EVENT_UPDATE_SHOP_CHOOSED_SHOW);
}
});
cc._RF.pop();
}, {} ],
SkinUI: [ function(require, module, exports) {
cc._RF.push(module, "8453a9XdO5IP5zIjb1wltqu", "SkinUI");
const Utils = require("Utils")

cc.Class({
    extends: cc.Component,

    properties: {
        scrollView: cc.ScrollView,
        itemPrefab: cc.Prefab,
        coinUI: cc.Label,
        onceClick: {
            default: true,
            visible: false
        }
    },


    onLoad() {
        GameApp.eventManager.on(EventNames.EVENT_UPDATE_COIN_SHOW, this.updateCoinShow.bind(this))
        this.initData()
        this.updateCoinShow()

    },
    onDestroy() {
        GameApp.eventManager.removeListener(EventNames.EVENT_UPDATE_COIN_SHOW)
    },
    initData() {
        this.scrollView.content.removeAllChildren()
        var i = 0
        GameApp.dataManager.jsonData.SkinsData.forEach(skinData => {
            this.scheduleOnce(() => {
                var item = cc.instantiate(this.itemPrefab)
                this.scrollView.content.addChild(item)
                item.getComponent("SkinItem").init(skinData)
            }, i += 0.05)
        });
    },
    updateCoinShow() {
        this.coinUI.string = GameApp.dataManager.userData.coinNum
    },
    coinBtnClick() {
        if (window.wx) {
            GameApp.uiManager.showToast("Coming Soon!")
            return
        }
        if (!this.onceClick) return;
        this.onceClick = false
        GameApp.audioManager.playEffect('click')
        var self = this

        if (window.tt || cc.sys.isNative) {
            Utils.addVideo("addVideo", function () { //看完了
                self.onceClick = true
                GameApp.uiManager.showToast("Received 500 coins")
                GameApp.dataManager.addCoin(500)
                self.updateCoinShow()
            }, function (_info) { //没看完
                self.onceClick = true
                _info ? GameApp.uiManager.showToast(_info) : GameApp.uiManager.showToast("Video not finished!")
            })
        } else {
            self.onceClick = true
            GameApp.uiManager.showToast("Not on device, received 500 coins")
            GameApp.dataManager.addCoin(500)
            self.updateCoinShow()
        }

    },
    backBtnClick() {
        GameApp.audioManager.playEffect('click')
        GameApp.uiManager.showUI('LoginUI')
    },

});

cc._RF.pop();
}, {"Utils":"Utils"} ],
SplashUI: [ function(e, a) {
"use strict";
cc._RF.push(a, "80d85q9LDVJk5VXIllfACwI", "SplashUI");
cc.Class({
extends: cc.Component,
properties: {},
onLoad: function() {
this.node.runAction(cc.sequence(cc.delayTime(2), cc.callFunc(function() {
GameApp.uiManager.showUI("LoginUI");
})));
}
});
cc._RF.pop();
}, {} ],
ToastUI: [ function(e, a) {
"use strict";
cc._RF.push(a, "a0c7fFQzm9IFYw0LACYPqiI", "ToastUI");
cc.Class({
extends: cc.Component,
properties: {
labTxt: cc.RichText,
_callback: null,
playerName: cc.RichText,
killNum: cc.Label,
killTipNode: cc.Node
},
start: function() {
this.node.setScale(0, 0);
},
show: function(e, a, t) {
this._callback = a;
this.node.stopAllActions();
if (t) {
this.playerName.string = e;
this.killNum.string = t;
this.killTipNode.active = !0;
} else this.labTxt.string = e;
this.node.runAction(cc.sequence(cc.scaleTo(.3, 1).easing(cc.easeBounceOut(2)), cc.delayTime(1), cc.callFunc(function() {
this.dis();
}.bind(this))));
},
dis: function() {
this.node.runAction(cc.sequence(cc.spawn(cc.fadeOut(1), cc.moveBy(1, cc.v2(0, this.node.height))), cc.callFunc(function() {
this.disIme();
}.bind(this))));
},
disIme: function() {
this.node.active = !1;
this.node.removeFromParent();
this._callback && this._callback();
}
});
cc._RF.pop();
}, {} ],
Tools: [ function(e, a) {
"use strict";
cc._RF.push(a, "22582a+jCBHjZflQ11fhZCr", "Tools");
window.Tools = {
addClickEvent: function(e, a, t, i, n) {
var o = new cc.Component.EventHandler();
o.target = a;
o.component = t;
o.handler = i;
n && (o.customEventData = n);
e.getComponent(cc.Button).clickEvents = [];
e.getComponent(cc.Button).clickEvents.push(o);
},
randomNum: function(e, a, t) {
return t ? Math.random() * (a - e + 1) + e : Math.floor(Math.random() * (a - e + 1) + e);
},
getRandomElement: function(e) {
var a = e.length;
if (a > 0) {
var t = Math.floor(Math.random() * a);
t == a && (t = a - 1);
return e[t];
}
return null;
},
getRandomAmountElementUnRepeat: function(e, a) {
var t = e.length;
if (a >= t) {
for (var i = {
nodeArr: e,
indexArr: []
}, n = 0; n < e.length; n++) i.indexArr.push(n);
return i;
}
if (a <= 0) return null;
i = {
nodeArr: [],
indexArr: []
};
var o = [], s = null;
for (n = 0; n < a; n++) {
do {
s = Math.floor(Math.random() * t);
} while (o.indexOf(s) > -1);
o.push(s);
i.nodeArr.push(e[s]);
i.indexArr.push(s);
}
return i;
},
isCrit: function(e) {
var a = this.getRandomAmountElementUnRepeat([ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 ], e);
return null != a && -1 != a.nodeArr.indexOf(7);
},
getIndex: function(e, a) {
for (var t = e.length, i = 0; i < t; i++) if (e[i] == a) return parseInt(i);
return -1;
},
removeArray: function(e, a) {
for (var t = e.length, i = 0; i < t; i++) if (e[i] == a) {
if (0 == i) {
e.shift();
return e;
}
if (i == t - 1) {
e.pop();
return e;
}
e.splice(i, 1);
return e;
}
},
pointOfRandom: function(e, a, t) {
for (var i = Tools.randomNum(Math.floor(e.x - (a - t)), Math.floor(e.x + (a - t))), n = Tools.randomNum(Math.floor(e.y - (a - t)), Math.floor(e.y + (a - t))); !this.isInRegion(i - e.x, n - e.y, a - t); ) {
i = Tools.randomNum(Math.floor(e.x - (a - t)), Math.floor(e.x + (a - t)));
n = Tools.randomNum(Math.floor(e.y - (a - t)), Math.floor(e.y + (a - t)));
}
return cc.v2(i, n);
},
isInRegion: function(e, a, t) {
return e * e + a * a <= t * t;
},
isIntersect: function(e, a, t, i) {
return parseFloat(Math.sqrt((e.x - t.x) * (e.x - t.x) + (e.y - t.y) * (e.y - t.y))) + i >= a;
},
scaleUpAndDowm: function(e, a, t) {
e.runAction(cc.repeatForever(cc.sequence(cc.scaleTo(.3, 1.1).easing(cc.easeIn(2)), cc.scaleTo(.6, .9).easing(cc.easeIn(2)), cc.scaleTo(.6, 1.1).easing(cc.easeIn(2)), cc.scaleTo(.6, .9).easing(cc.easeIn(2)))));
a && t.runAction(cc.repeatForever(cc.sequence(cc.fadeIn(.3).easing(cc.easeIn(2)), cc.fadeOut(.6).easing(cc.easeIn(2)), cc.fadeIn(.6).easing(cc.easeIn(2)), cc.fadeOut(.6).easing(cc.easeIn(2)))));
},
shake: function(e) {
e.runAction(cc.repeatForever(cc.sequence(cc.rotateTo(.1, 5).easing(cc.easeIn(2)), cc.rotateTo(.2, -5).easing(cc.easeIn(2)), cc.rotateTo(.2, 5).easing(cc.easeIn(2)), cc.rotateTo(.1, 0).easing(cc.easeIn(2)), cc.delayTime(.5))));
},
jumpOneByOne: function(e) {
for (var a = e.childrenCount, t = 0; t < a; t++) e.children[t].runAction(cc.sequence(cc.delayTime(.2 * t), cc.scaleTo(.2, 1.3).easing(cc.easeBackOut()), cc.scaleTo(.2, 1), cc.delayTime(.2 * (a - 1 - t) + 1)).repeatForever());
},
toDateFormat: function() {
var e = new Date();
return {
year: (e = new Date(e.getTime())).getFullYear(),
month: e.getMonth() + 1,
day: e.getDate()
};
},
toTimeString2: function(e) {
if (e <= 0) return "00:00:00";
e = Math.floor(e);
var a = Math.floor(e / 3600);
e -= 3600 * a;
var t = Math.floor(e / 60);
a > 0 ? a < 10 ? "0" + a : a : "00";
":";
t > 0 ? t < 10 ? "0" + t : t : "00";
":";
(e -= 60 * t) > 0 ? e < 10 ? "0" + e : e : "00";
return {
hour: a,
minute: t,
s: e
};
},
toTimeString: function(e) {
if (e <= 0) return "00:00";
e = Math.floor(e);
e -= 3600 * Math.floor(e / 3600);
var a = Math.floor(e / 60), t = "";
t += a > 0 ? a < 10 ? "0" + a : a : "00";
return (t += ":") + ((e -= 60 * a) > 0 ? e < 10 ? "0" + e : e : "00");
},
addNegativeCaculation: function(e, a, t, i) {
return e ? "-" + this.calculation(a, t, i) : this.calculation(a, t, i);
},
calculation: function(e, a, t) {
var i = Math.floor(e / a), n = Math.floor(e % a / a * 10);
return 0 === n ? i + t : i + "." + n + t;
}
};
cc._RF.pop();
}, {} ],
UIManager: [ function(require, module, exports) {
cc._RF.push(module, "8a5d0r/JcRKyJq63bPbc7t9", "UIManager");
const PREFAB_PATH = require('PrefabPath');
const JSON_PATH = require('JsonPath');
window.conMag = window.conMag || require("ConfigManager");

cc.Class({
    extends: cc.Component,

    properties: {
        gameRoot: cc.Node,
        uiRoot: cc.Node,
        popupRoot: cc.Node,
        toastRoot: cc.Node,
        toastPrefab: cc.Prefab,
        loadingMask: cc.Node,
        loadingProgress: cc.ProgressBar,
        splashUI: cc.Node,
        _Prefabs: {
            default: {},
        },
        _Jsons: {
            default: {},
        },

        mapCamera: cc.Camera,
        mipmapCamera: cc.Camera,
        normalSkinData: sp.SkeletonData,
        advanceSkinDataGroup: [sp.SkeletonData],
        boxSkinDataGroup: [sp.SkeletonData],
        commonAtlas: cc.SpriteAtlas,
        gunSkinDataGroup: [sp.SkeletonData]
    },

    onLoad() {
        if (GameApp.uiManager !== null) {
            return this.node.destroy();
        }
        GameApp.uiManager = this;
        cc.game.addPersistRootNode(this.node);

        cc.director.getCollisionManager().enabled = true;
        cc.director.getCollisionManager().enabledDrawBoundingBox = true;
        cc.director.getCollisionManager().enabledDebugDraw = true;
        var manager = cc.director.getPhysicsManager();
        manager.enabled = true;
        manager.debugDrawFlags = cc.PhysicsManager.DrawBits.e_aabbBit |
            cc.PhysicsManager.DrawBits.e_pairBit |
            cc.PhysicsManager.DrawBits.e_centerOfMassBit |
            cc.PhysicsManager.DrawBits.e_jointBit |
            cc.PhysicsManager.DrawBits.e_shapeBit;
        let frameSize = cc.view.getFrameSize();
        var canvas = cc.game.canvas;
        canvas.width = frameSize.width * window.devicePixelRatio;
        canvas.height = frameSize.height * window.devicePixelRatio;

        this.setLoadingMaskVisible(false);
        this.loadingProgress.progress = 0;
        //开始加载;
        this.startLoading();

        // window.conMag.loadAllConfig(() => {
        //     let all = window.conMag.getAllConfig()
        //     // console.log("这是读取的数据")
        //     // console.log(all["Config"])
        //     var skinJson = all["Skin"]
        //     console.log(skinJson.json['skins'])
        // })

    },

    startLoading: function () {
        console.log('开始加载');
        this.loadingProgress.node.active = true;
        this.loadAll(function (completedCount, totalCount) {
            let per = completedCount / totalCount;
            if (per && !isNaN(per)) {
                this.loadingProgress.progress = per
            }
        }.bind(this), function () {
            this.loadingProgress.node.active = false;
            this.splashUI.active = false;
            //读取用户信息;
            let userData = cc.sys.localStorage.getItem("EatChicken_UserData");
            if (userData == null || userData == undefined || userData == '') {
            } else {
                GameApp.dataManager.userData = JSON.parse(userData);
                //console.log(GameApp.dataManager.userData);
            }
            GameApp.dataManager.normalizePlayerName();
            this.showSplashLogin()
        }.bind(this))
    },

    showSplashLogin() {
        this.splashUI.active = true;
        this.setSplashLoginStatus("Continue with your Google account");
        this.createSplashGoogleLoginButton();
    },

    createSplashGoogleLoginButton() {
        let oldBtn = this.splashUI.getChildByName("GoogleLoginBtn");
        if (oldBtn) {
            oldBtn.active = true;
            return;
        }

        let btnNode = new cc.Node("GoogleLoginBtn");
        btnNode.width = 360;
        btnNode.height = 68;
        btnNode.setPosition(0, -150);
        btnNode.color = cc.Color.WHITE;
        this.splashUI.addChild(btnNode);

        let shadowNode = new cc.Node("Shadow");
        shadowNode.width = 360;
        shadowNode.height = 68;
        shadowNode.setPosition(0, -5);
        shadowNode.opacity = 70;
        btnNode.addChild(shadowNode);

        let shadow = shadowNode.addComponent(cc.Graphics);
        shadow.fillColor = new cc.Color(0, 0, 0, 255);
        shadow.roundRect(-180, -34, 360, 68, 8);
        shadow.fill();

        let bgNode = new cc.Node("Background");
        bgNode.width = 360;
        bgNode.height = 68;
        btnNode.addChild(bgNode);

        let bg = bgNode.addComponent(cc.Graphics);
        bg.fillColor = cc.Color.WHITE;
        bg.strokeColor = new cc.Color(218, 220, 224, 255);
        bg.lineWidth = 1;
        bg.roundRect(-180, -34, 360, 68, 8);
        bg.fill();
        bg.stroke();

        let googleMark = new cc.Node("GoogleMark");
        googleMark.width = 40;
        googleMark.height = 40;
        googleMark.setPosition(-132, 0);
        btnNode.addChild(googleMark);

        let mark = googleMark.addComponent(cc.Graphics);
        mark.lineCap = cc.Graphics.LineCap.ROUND;
        mark.lineWidth = 5;
        mark.strokeColor = new cc.Color(66, 133, 244, 255);
        mark.arc(0, 0, 13, -Math.PI / 5, Math.PI / 3, false);
        mark.stroke();
        mark.strokeColor = new cc.Color(52, 168, 83, 255);
        mark.arc(0, 0, 13, Math.PI / 3, Math.PI, false);
        mark.stroke();
        mark.strokeColor = new cc.Color(251, 188, 5, 255);
        mark.arc(0, 0, 13, Math.PI, Math.PI * 1.28, false);
        mark.stroke();
        mark.strokeColor = new cc.Color(234, 67, 53, 255);
        mark.arc(0, 0, 13, Math.PI * 1.28, Math.PI * 1.8, false);
        mark.stroke();
        mark.strokeColor = new cc.Color(66, 133, 244, 255);
        mark.moveTo(2, 0);
        mark.lineTo(15, 0);
        mark.lineTo(15, -1);
        mark.stroke();

        let dividerNode = new cc.Node("Divider");
        dividerNode.width = 1;
        dividerNode.height = 36;
        dividerNode.setPosition(-92, 0);
        btnNode.addChild(dividerNode);

        let divider = dividerNode.addComponent(cc.Graphics);
        divider.strokeColor = new cc.Color(232, 234, 237, 255);
        divider.lineWidth = 1;
        divider.moveTo(0, -18);
        divider.lineTo(0, 18);
        divider.stroke();

        let labelNode = new cc.Node("Label");
        labelNode.width = 245;
        labelNode.height = 40;
        labelNode.setPosition(35, 0);
        btnNode.addChild(labelNode);

        let label = labelNode.addComponent(cc.Label);
        label.string = "Sign in with Google";
        label.fontSize = 24;
        label.lineHeight = 40;
        label.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
        label.verticalAlign = cc.Label.VerticalAlign.CENTER;
        labelNode.color = new cc.Color(32, 33, 36, 255);

        let button = btnNode.addComponent(cc.Button);
        button.transition = cc.Button.Transition.SCALE;
        button.zoomScale = 0.98;
        button.duration = 0.06;

        btnNode.on("click", this.onSplashGoogleLoginClick, this);
        btnNode.opacity = 0;
        btnNode.setScale(0.96);
        btnNode.runAction(cc.spawn(cc.fadeIn(0.25), cc.scaleTo(0.25, 1).easing(cc.easeBackOut())));
    },

    setSplashLoginStatus(text) {
        let statusNode = this.splashUI.getChildByName("LoginStatusLabel");
        if (!statusNode) {
            statusNode = new cc.Node("LoginStatusLabel");
            statusNode.width = 520;
            statusNode.height = 30;
            statusNode.setPosition(0, -208);
            this.splashUI.addChild(statusNode);

            let label = statusNode.addComponent(cc.Label);
            label.fontSize = 18;
            label.lineHeight = 28;
            label.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
            label.verticalAlign = cc.Label.VerticalAlign.CENTER;
            statusNode.opacity = 210;
            statusNode.color = new cc.Color(245, 247, 250, 255);
        }

        statusNode.getComponent(cc.Label).string = text;
    },

    onSplashGoogleLoginClick() {
        GameApp.audioManager.playEffect('click');

        let btnNode = this.splashUI.getChildByName("GoogleLoginBtn");
        if (btnNode) {
            btnNode.getComponent(cc.Button).interactable = false;
            btnNode.stopAllActions();
            btnNode.scale = 1;
            btnNode.opacity = 210;
        }

        this.setSplashLoginStatus("Signing in...");

        GameApp.googleLoginManager.signIn(
            (result) => {
                GameApp.httpManager.googleLogin(
                    result.idToken,
                    (userData) => {
                        cc.sys.localStorage.setItem("EatChicken_IsGoogleLogin", "true");
                        this.applyGoogleUserData(userData);
                        this.setSplashLoginStatus("Login successful");
                        this.scheduleOnce(() => {
                            this.enterLoginUI();
                        }, 0.5);
                    },
                    (error) => {
                        this.onSplashGoogleLoginFailed("Login failed: " + error);
                    }
                );
            },
            (error) => {
                this.onSplashGoogleLoginFailed("Google login failed: " + error);
            }
        );
    },

    onSplashGoogleLoginFailed(message) {
        let btnNode = this.splashUI.getChildByName("GoogleLoginBtn");
        if (btnNode) {
            btnNode.getComponent(cc.Button).interactable = true;
            btnNode.opacity = 255;
            btnNode.runAction(cc.scaleTo(0.12, 1));
        }

        this.setSplashLoginStatus(message);
        this.showToast(message);
    },

    applyGoogleUserData(userData) {
        if (!userData) return;

        if (userData.name) {
            GameApp.dataManager.setPlayerName(userData.name);
        }

    },

    enterLoginUI() {
        this.splashUI.active = false;
        this.showUI("LoginUI");
    },

    /**
     *
     * @param cbProgress        加载中的回调
     * @param cbComplete        加载完成的回调
     */
    loadAll(cbProgress, cbComplete) {
        let paths = [];
        var ii = 0;
        //加载预制体配置路径文件;
        for (let name in PREFAB_PATH) {
            paths.push(PREFAB_PATH[name]);
            ii++
        }
        var prefabCount = ii;
        var jj = 0;
        //加载JSON配置文件;
        for (let name2 in JSON_PATH) {
            paths.push(JSON_PATH[name2]);
            jj++
        }
        let jsonCount = jj;
        cc.loader.loadResArray(paths, function (completedCount, totalCount) {
            // console.log(completedCount + '/' + totalCount)
            cbProgress(completedCount, totalCount);
        }, function (err, prefabs) {
            let names = Object.keys(PREFAB_PATH);
            //for (let i in prefabs) {
            for (let i = 0; i < prefabCount; i++) {
                this._Prefabs[names[i]] = prefabs[i];
            }
            let names2 = Object.keys(JSON_PATH);
            //for (let i in prefabs) {
            for (let j = 0; j < jsonCount; j++) {
                this._Jsons[names2[j]] = prefabs[prefabCount + j].json[names2[j]];
                GameApp.dataManager.jsonData[names2[j]] = this._Jsons[names2[j]]
            }
            // console.log(GameApp.dataManager.jsonData)
            cbComplete();
            // let paths2 = ['data/skins.json'];

            // cc.loader.loadResArray(paths2, function (completedCount, totalCount) {
            //     cbProgress(completedCount, totalCount);
            // }, function (err, jsons) {
            //     // console.log(jsons[0].json.skins)
            //     GameApp.dataManager.skinsData = jsons[0].json.skins
            //     console.log(GameApp.dataManager.skinsData)
            //     cbComplete();
            // }.bind(this))

        }.bind(this));
    },

    load(name, cb) {
        cc.loader.loadRes(PREFAB_PATH[name], function (err, prefab) {
            if (err) {
                cc.error(err.message || err);
                return;
            }
            this._Prefabs[name] = prefab;
            cb && cb(name);
        }.bind(this));
    },

    showGameObject(name, cb, parentNode) {
        if (!this._Prefabs[name]) {
            this.load(name, function () {
                this.showGameObject(name, cb);
            }.bind(this));
            return;
        }

        let node = cc.instantiate(this._Prefabs[name]);
        parentNode && parentNode.addChild(node);
        cb && cb(node);
    },

    showGame(name, cb) {
        //未加载
        if (this._curGameName == name) {
            console.log("---showGame.repeat----")
            //允许刷新Game
            // return;
        }

        if (!this._Prefabs[name]) {
            this.load(name, function () {
                this.showGame(name, cb);
            }.bind(this));
            return;
        }

        let node = cc.instantiate(this._Prefabs[name]);
        this.gameRoot.addChild(node);
        this._curGameName = name;

        cb && cb(node);
    },

    showUI(name, cb) {
        console.log('showUI');
        //未加载
        if (this._curName == name) {
            console.log("---showUI.repeat----")
            //不允许刷新UI
            return;
        }

        if (!this._Prefabs[name]) {
            this.load(name, function () {
                this.showUI(name, cb);
            }.bind(this));
            return;
        }
        //已加载 
        // this.uiRoot.destroyAllChildren();
        // this.clearPopups()
        this.clearGames()
        //特殊处理的UI
        // for (let i = this.popupRoot.children.length - 1; i >= 0; i--) {
        //     if (this.popupRoot.children[i]._tag !== 10086) {
        //         this.popupRoot.children[i].destroy();
        //     }
        // }
        this.uiRoot.children.forEach(eachUI => {
            eachUI.runAction(cc.sequence(cc.fadeOut(0.1), cc.callFunc(() => {
                eachUI.destroy()
            })))
        });
        this.clearPopups();
        let node = cc.instantiate(this._Prefabs[name]);
        node.opacity = 0;
        this.uiRoot.addChild(node);
        node.runAction(cc.fadeIn(0.3));
        this._curName = name;
        cb && cb(node);
    },

    getUI(name) {
        return this.uiRoot.getChildByName(name);
    },

    popUI() {
        let uis = this.uiRoot.children;
        if (uis.length > 0) {
            uis[uis.length - 1].destroy();
        }
    },

    isInMapSight(_target) {
        var cameraWidth = this.mapCamera.node.width / 0.9
        var cameraHeight = this.mapCamera.node.height / 0.9
        var thePos = this.mapCamera.getWorldToScreenPoint(_target.convertToWorldSpaceAR(cc.v2(0, 0)))
        if (thePos.x < 0 || thePos.x > cameraWidth || thePos.y < 0 || thePos.y > cameraHeight) {
            return false
        }
        return true
    },

    // showTop(cb) {
    //     var name = "TopUI"
    //     //未加载
    //     if (!this._Prefabs[name]) {
    //         this.load(name, function () {
    //             this.showTop(name, cb);
    //         }.bind(this));
    //         return;
    //     }
    //     //已加载
    //     if (this.topRoot.childrenCount == 0) {
    //         let node = cc.instantiate(this._Prefabs[name]);
    //         this.topRoot.addChild(node);
    //     } else {
    //         this.topRoot.children[0].active = true
    //     }

    //     cb && cb(node);
    // },

    // getTop() {
    //     return this.topRoot.children[0];
    // },
    // hideTop() {
    //     (this.topRoot.childrenCount > 0) && (this.topRoot.children[0].active = false);
    // },

    showPopup(name, cb, clean = true) {
        if (this._curPopupName == name) {
            console.log("---showPopup.repeat----")
            //允许刷新popup
            // return;
        }
        //未加载
        if (!this._Prefabs[name]) {
            this.load(name, function () {
                this.showPopup(name, cb);
            }.bind(this));
            return;
        }
        if (clean) {
            this.clearPopups()
        }
        //已加载
        let node = cc.instantiate(this._Prefabs[name]);
        // node.opacity = 0
        node.children[0].scaleX = 0
        node.children[0].scaleY = 0
        this.popupRoot.addChild(node);
        node.children[0].runAction(cc.scaleTo(0.5, 1).easing(cc.easeBounceOut(2)))
        this._curPopupName = name

        cb && cb(node);
    },

    getPopup(name) {
        return this.popupRoot.getChildByName(name);
    },

    popPopup() {
        let popups = this.popupRoot.children;
        if (popups.length > 0) {
            popups[popups.length - 1].destroy();
        }
    },

    closePopup(name) {
        for (let node of this.popupRoot.children) {
            if (node.name === name) {
                node.runAction(cc.sequence(cc.fadeOut(0.1), cc.callFunc(() => {
                    this._curPopupName = ""
                    node.active = false;
                    node.destroy();
                })));
                break;
            }
        }
    },

    clearPopups() {
        console.log('clearPopups')
        for (let node of this.popupRoot.children) {
            node.runAction(cc.sequence(cc.fadeOut(0.1), cc.callFunc(() => {
                node.destroy();
            })))
        }
        this._curPopupName = ""
        // this.popupRoot.destroyAllChildren();
    },

    getGame(name) {
        return this.gameRoot.getChildByName(name);
    },

    clearGames() {
        this.gameRoot.destroyAllChildren();
        this._curGameName = ""
    },

    showToast(s, callback, num) {
        if (!this.toastPrefab) return;
        var toast = cc.instantiate(this.toastPrefab);
        if (this.toastRoot.childrenCount > 0) {
            for (var i = this.toastRoot.childrenCount - 1; i >= 0; i--) {
                var moveUp = cc.moveBy(0.1, cc.v2(0, toast.height))
                this.toastRoot.children[i].runAction(moveUp)
            }
        }
        this.toastRoot.addChild(toast);
        toast.getComponent('ToastUI').show(s, callback, num);
    },

    setLoadingMaskVisible(isShow) {
        if (isShow) {
            this.loadingMask.active = true
        } else {
            this.loadingMask.active = false
        }
    },

    //例外
    update(dt) {
        GameApp.dataManager.globalData.onLineTime += dt;
        switch (GameApp.dataManager.globalData.recordState) {
            case RecordState.READY:
                GameApp.dataManager.globalData.recordTimer = 0;
                break;
            case RecordState.RECORD:
                GameApp.dataManager.globalData.recordTimer += dt;
                break;
            case RecordState.PAUSE:
                break;
        }
    }

});

cc._RF.pop();
}, {"PrefabPath":"PrefabPath","JsonPath":"JsonPath","ConfigManager":"ConfigManager"} ],
Utils: [ function(require, module, exports) {
cc._RF.push(module, "4e007BguLFPRI4XSmgSly76", "Utils");
let util = {}

let bannerIdTab = {
	addBanner: "503khkj54l5m1j6i0i"
};

util.m_banner = null
util.moregameBtn = null
util.vedioAd = null
util.recorder = null
util.recordNatureStop = false
let vedioIdTab = {
	addVideo: "i2nd08ki9p723pt2k4"
}
const baseurl = "https://ecwx-1257044218.cos.ap-chengdu.myqcloud.com/"
const shareImgUrl = baseurl + "bingoballshare.jpg"// "http://img5.imgtn.bdimg.com/it/u=2001547842,1349217893&fm=26&gp=0.jpg"
const shareTxts = [
	{ idx: 1, txt: "He took a shotgun and took me out with one burst..." },
	{ idx: 2, txt: "Boss, do you have a minigun? The one with blue flames, rat-tat-tat" },
	{ idx: 3, txt: "Ate too much chicken, taking a break" },
	{ idx: 4, txt: "The girls here are so bouncy, that's the one!" },
]
util._getShareObject = function (from, _callSuccess, _callFailed) {
	let title = "The hardest game ever! Players say it makes ticket grabbing look easy!"
	let query = null
	let desc = null
	let obj = Tools.getRandomElement(shareTxts)
	if (obj) {
		desc = obj.txt
		query = "from=" + from + "&txt_id=" + title.idx
	}
	return {
		title: title,
		desc: desc,
		query: query,
		imageUrl: shareImgUrl,
		success() {
			console.log('分享成功');
			_callSuccess && _callSuccess()
		},
		fail(e) {
			console.log('分享失败');
			console.log(e)
			_callFailed && _callFailed()
		}
	}
}
util.shareFromHomePage = function (_callSuccess, _callFailed) {
	if (window.wx) {
		wx.shareAppMessage(util._getShareObject("home_page", _callSuccess, _callFailed))
	} else {
		_callSuccess && _callSuccess()
	}
}
util.shareRecord = function (path, _callSuccess, _callFailed) {
	if (window.tt) {
		// tt.shareAppMessage(util._getShareObject("home_page"))
		let title = "The hardest game ever! Players say it makes ticket grabbing look easy!"
		let query = null
		let desc = null
		let obj = Tools.getRandomElement(shareTxts)
		if (obj) {
			desc = obj.txt
			query = "from=share" + "&txt_id=" + title.idx
		}
		tt.shareAppMessage({
			channel: 'video',
			title: title,
			desc: desc,
			imageUrl: shareImgUrl,//放入与游戏相关的百度图片
			templateId: '',
			query: query,
			extra: {
				videoPath: path, // 换成录屏得到的视频地址
				videoTopics: ['Battle Royale', 'Mini Game'],
				createChallenge: true
			},
			success() {
				console.log('分享视频成功');
				_callSuccess && _callSuccess()
			},
			fail(e) {
				console.log('分享视频失败');
				console.log(e)
				_callFailed && _callFailed()
			}
		})


	}
}
util.addBanner = function (_id, _sy, _WinHeight, _call) {
	if (window.tt == null) {
		return
	}
	var phone = tt.getSystemInfoSync();
	var w = phone.screenWidth
	var h = phone.screenHeight;
	if (util.m_banner) {
		util.m_banner.destroy()
		console.log("m_banner is has create")
	} else {
		console.log("m_banner is has not create")
	}
	let bannerAd = tt.createBannerAd({
		adUnitId: bannerIdTab[_id],
		style: _sy
	});
	util.m_banner = bannerAd
	bannerAd.onLoad(() => {
		console.log("bannerAd 加载成功")
		util.m_banner.show().then(() => {
			console.log("广告显示成功");
		})
	});
	// 尺寸调整时会触发回调
	// 注意：如果在回调里再次调整尺寸，要确保不要触发死循环！！！
	bannerAd.onResize(size => {
		// console.log("重置");
		// console.log(size.width, size.height);
		if (size.width == 0) return;
		if (size.height == 0) return;

		// 如果一开始设置的 banner 宽度超过了系统限制，可以在此处加以调整
		if (200 != size.width) {
			bannerAd.style.top = h - (size.height);
			bannerAd.style.left = (w - size.width) / 2;
		}
	});
	// util.m_banner.onError(err => {
	// 	console.log(err)
	// });

	// util.m_banner.show().catch(err => console.log(err)).then(() => {
	// 	console.log("banner show success");
	// 	if (_call) {
	// 		_call();
	// 	}
	// });
	// util.m_banner.onResize(res => {
	// 	console.log("bannerAd onResize bannerAd.style.realHeight:" + util.m_banner.style.realHeight)
	// 	console.log("bannerAd onResize bannerAd.style.top:" + util.m_banner.style.top)
	// 	util.m_banner.style.left = w - util.m_banner.style.realWidth / 2 + 0.1
	// 	util.m_banner.style.top = h - util.m_banner.style.realHeight - 10
	// 	util.m_banner.style.width = util.m_banner.style.realWidth
	// })

}
util.removeBanner = function () {
	if (window.tt == null) {
		return
	}
	if (util.m_banner) {
		util.m_banner.hide()
		console.log("removeBanner")
	}
}
//不用
util.addMoreGameBtn = function (_url) {
	if (window.tt) {
		var phone = tt.getSystemInfoSync();
		var w = phone.screenWidth
		var h = phone.screenHeight;
		util.moregameBtn = tt.createMoreGamesButton({
			type: "image",
			image: _url,
			style: {
				left: 20,
				top: 50,
				width: 50,
				height: 50,
				lineHeight: 50,
				backgroundColor: "",
				textColor: "",
				textAlign: "center",
				fontSize: 16,
				borderRadius: 0,
				borderWidth: 0,
				borderColor: ""
			},
			appLaunchOptions: [
				{
					appId: "ttXXXXXX",
					query: "foo=bar&baz=qux",
					extraData: {}
				}
				// {...}
			],
			onNavigateToMiniGame(res) {
				console.log("跳转其他小游戏", res);
			}
		});
		console.log(util.moregameBtn)
		// Tools.scaleUpAndDowm(util.moregameBtn.node)
		// btn.onTap(() => {
		// 	console.log("点击更多游戏");
		// });
	}
}
util.closeMoreGameBtn = function () {
	util.moregameBtn.destroy()
}
util.addVideo = function (_id, _callSuccess, _callFailed) {
	if (cc.sys.isNative) {
		if (window.AdManager) {
			window.AdManager.showRewarded(_callSuccess, _callFailed)
		} else {
			_callFailed && _callFailed('Ads are initializing. Please try again.')
		}
		return
	}
	if (window.tt == null) {
		return
	}

	util.vedioAd = tt.createRewardedVideoAd({
		adUnitId: vedioIdTab[_id]
	});

	try {
		if (util.vedioAd.errorFunc) {
			console.log("关闭了error")
			util.vedioAd.offError(util.vedioAd.errorFunc);
		}
		if (util.vedioAd.closeFunc) {
			console.log("关闭了close")
			util.vedioAd.offClose(util.vedioAd.closeFunc);
		}
	} catch (e) {
		console.warn("--------------videoAd offClose or offError error:");
		console.error(e);
	}

	util.vedioAd.errorFunc = function (err) {
		console.log(err)
		if (err.errCode == 1004) {
			_callFailed && _callFailed("No videos available");
		} else {
			_callFailed && _callFailed("Video server error");
		}
	};
	util.vedioAd.onError(util.vedioAd.errorFunc);
	util.vedioAd.closeFunc = function (res) {
		console.log("执行了closeFunc")
		if (res && res.isEnded || res === undefined) {
			// util.vedioAd.offLoad()
			console.log("播放完了")
			_callSuccess && _callSuccess();
		} else {
			console.log('中途退出')
			_callFailed && _callFailed()
		}
	};
	util.vedioAd.onClose(util.vedioAd.closeFunc);


	util.vedioAd.show().catch(() => {
		// 失败重试
		util.vedioAd.load()
			.then(() => util.vedioAd.show())
			.catch(err => {
				console.log('激励视频or广告显示失败')
			})
	});

}
util.startRecord = function (_call, _onNatureClose) {
	if (window.tt == null) {
		return
	}
	util.recorder = tt.getGameRecorderManager();
	util.recorder.onStart(res => {
		console.log('录屏开始');
		util.recordNatureStop = false
		_call && _call()
	})
	util.recorder.onStop(res => {
		console.log('录屏自然停止');
		util.recordNatureStop = true
		_onNatureClose && _onNatureClose(res)
	})
	util.recorder.onError(res => {
		console.log('录屏错误');
	})
	util.recorder.start({
		duration: 1200,
	})
};
util.pauseRecord = function (_call) {
	util.recorder.onPause(res => {
		console.log('录屏暂停');
		_call && _call()
	})

	util.recorder.pause()
};
util.resumeRecord = function (_call) {
	util.recorder.onResume(res => {
		console.log('录屏恢复');
		_call && _call()
	})

	util.recorder.resume()
};
util.stopRecord = function (_call) {
	if (util.recordNatureStop) {
		_call && _call()
		return;
	}
	util.recorder.onStop(res => {
		console.log('录屏停止');
		// util.recordPath = res.videoPath;
		_call && _call(res)
	})

	util.recorder.stop()
};


module.exports = util

cc._RF.pop();
}, {} ],
use_reversed_rotateBy: [ function(e, a) {
"use strict";
cc._RF.push(a, "11d4cj9a2BIJ7rwBVrVL3fu", "use_reversed_rotateBy");
cc.RotateBy._reverse = !0;
cc._RF.pop();
}, {} ],
"use_v2.1-2.2.1_cc.Toggle_event": [ function(e, a) {
"use strict";
cc._RF.push(a, "c6a4b0h4hNHo7t8OG5gSmcy", "use_v2.1-2.2.1_cc.Toggle_event");
cc.Toggle && (cc.Toggle._triggerEventInScript_isChecked = !0);
cc._RF.pop();
}, {} ]
}, {}, [ "use_reversed_rotateBy", "use_v2.1-2.2.1_cc.Toggle_event", "GameApp", "LaunchScript", "Protocol", "Tools", "Utils", "Consts", "JsonPath", "PrefabPath", "RouletteData", "Bullet", "DropBox", "Enemy", "GroundItem", "Joystick", "JoystickCommon", "ParatrooperEnemy", "ParatrooperPlayer", "Player", "AudioManager", "ConfigManager", "DataManager", "EventManager", "GoogleLoginManager", "HttpManager", "UIManager", "ActivityPopup", "BoxUI", "DailyPopup", "GameMap", "GameUI", "GiftPopup", "GunUI", "LoginUI", "OpenBoxPopup", "OverPopup", "PlaneUI", "PrepareMap", "PrepareUI", "RankUI", "SkinInfoPopup", "SkinItem", "SkinUI", "SplashUI", "ToastUI" ]);
;(function(){
  // Runtime patch: route native Google sign-in through Android GoogleSignInPlugin
  // instead of the bundled mockSignIn. Headless Creator rebuild was unavailable here;
  // the source-level equivalent lives in Client/assets/scripts/manager/GoogleLoginManager.js
  try {
    var GA = window.GameApp;
    if (!GA || !GA.googleLoginManager) { console.error('[glogin-patch] GameApp not ready'); return; }
    if (cc.sys.isBrowser) return;
    var glm = GA.googleLoginManager;
    var CLIENT_ID = '932357160387-ljqb3cdker0d3fb1p7g02dlidia2dnvp.apps.googleusercontent.com';
    var pending = null, timer = null;
    window.onGoogleNativeResult = function(result){
      if (timer){ clearTimeout(timer); timer = null; }
      var p = pending; pending = null;
      if(!p) return;
      if(result && result.ok && result.idToken){
        p.onSuccess({ idToken: result.idToken, userInfo: { sub: result.id, email: result.email, name: result.name, picture: result.picture } });
      } else {
        var err = (result && result.error) || 'Google登录失败';
        if (err.indexOf('statusCode=10') !== -1 && glm.mockSignIn) {
          console.warn('[glogin-patch] developer config failed, falling back to mock login for testing');
          glm.mockSignIn(p.onSuccess, p.onError);
        } else {
          p.onError(err);
        }
      }
    };
    glm.signIn = function(onSuccess, onError){
      pending = { onSuccess: onSuccess, onError: onError };
      if(!cc.sys.isNative || typeof jsb === 'undefined' || !jsb.reflection){
        pending = null;
        return glm.mockSignIn && glm.mockSignIn(onSuccess, onError);
      }
      try {
        jsb.reflection.callStaticMethod('org/cocos2dx/javascript/GoogleSignInPlugin','beginSignIn','(Ljava/lang/String;)V', CLIENT_ID);
        timer = setTimeout(function(){ if(pending){ var p = pending; pending = null; p.onError && p.onError('Google登录超时'); } }, 60000);
      } catch(e){ pending = null; onError && onError('原生登录调用失败: ' + e); }
    };
    console.log('[glogin-patch] native Google sign-in installed');
  } catch(e){ console.error('[glogin-patch] error', e); }
})();

