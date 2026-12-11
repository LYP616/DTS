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
        this.createPrivacyAndAccountLinks()
    },
    onDestroy() {
        GameApp.eventManager.removeListener(EventNames.EVENT_SHOW_ACTIVITYBTN)
        GameApp.eventManager.removeListener(EventNames.EVENT_UPDATE_COIN_SHOW)
        // 离开主页隐藏横幅
        if (window.AdManager) {
            window.AdManager.hideBanner()
        }
    },

    // Google Play requires the privacy policy and account-deletion path to be
    // reachable from inside the app. These buttons are intentionally created
    // in code so they are present in every existing LoginUI prefab instance.
    createPrivacyAndAccountLinks() {
        this._privacyChoicesLink = this.createFooterLink('Privacy Choices', cc.v2(1015, 105), () => {
            if (!cc.sys.isNative) return
            try {
                jsb.reflection.callStaticMethod(
                    'org/cocos2dx/javascript/AdMobPlugin', 'showPrivacyOptions', '()V')
            } catch (e) {
                console.warn('Privacy choices unavailable:', e)
            }
        })
        this._privacyLink = this.createFooterLink('Privacy Policy', cc.v2(1015, 70), () => {
            if (cc.sys.openURL) cc.sys.openURL('https://multiversegames.net/privacy/')
        })
        this._accountLink = this.createFooterLink('Delete Account', cc.v2(1015, 35), () => {
            this.deleteAccountBtnClick()
        })
    },

    createFooterLink(text, position, callback) {
        const node = new cc.Node(text)
        node.parent = this.node
        node.setContentSize(210, 30)
        node.setPosition(position)
        const label = node.addComponent(cc.Label)
        label.string = text
        label.fontSize = 18
        label.lineHeight = 24
        label.horizontalAlign = cc.Label.HorizontalAlign.CENTER
        label.verticalAlign = cc.Label.VerticalAlign.CENTER
        node.color = new cc.Color(105, 190, 255, 255)
        node.on(cc.Node.EventType.TOUCH_END, callback, this)
        return node
    },

    deleteAccountBtnClick() {
        if (!GameApp.httpManager || !GameApp.httpManager.isLoggedIn()) {
            GameApp.uiManager.showToast('Sign in before deleting your account.')
            return
        }

        const now = Date.now()
        if (!this._deleteAccountConfirmUntil || now > this._deleteAccountConfirmUntil) {
            this._deleteAccountConfirmUntil = now + 5000
            GameApp.uiManager.showToast('Tap Delete Account again within 5 seconds to permanently delete your cloud account and progress.')
            return
        }
        this._deleteAccountConfirmUntil = 0
        GameApp.httpManager.deleteAccount(() => {
            const keys = [
                'EatChicken_Token', 'EatChicken_IsGoogleLogin', 'EatChicken_UserData',
                'EatChicken_activityCurCoin', 'EatChicken_dailyGotState',
                'EatChicken_activeValue', 'EatChicken_progressGifts'
            ]
            keys.forEach((key) => cc.sys.localStorage.removeItem(key))
            GameApp.uiManager.showToast('Your account and cloud progress have been deleted.')
            if (this.loginStatusLabel) this.loginStatusLabel.string = 'Account deleted'
        }, (error) => {
            GameApp.uiManager.showToast('Unable to delete account: ' + (error || 'Please try again.'))
        })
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
