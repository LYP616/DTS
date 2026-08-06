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
            GameApp.uiManager.showToast("Not available yet!")
            return
        }
        if (!this.onceClick) return;
        this.onceClick = false
        GameApp.audioManager.playEffect('click')
        var self = this

        if (window.tt) {
            Utils.addVideo("addVideo", function () { //watched completely
                self.onceClick = true
                GameApp.uiManager.showToast("Obtained 500 coins")
                GameApp.dataManager.addCoin(500)
                self.updateCoinShow()
            }, function (_info) { //not fully watched
                self.onceClick = true
                _info ? GameApp.uiManager.showToast(_info) : GameApp.uiManager.showToast("Video not fully watched!")
            })
        } else {
            self.onceClick = true
            GameApp.uiManager.showToast("Not on real device, obtained 500 coins")
            GameApp.dataManager.addCoin(500)
            self.updateCoinShow()
        }

    },
    backBtnClick() {
        GameApp.audioManager.playEffect('click')
        GameApp.uiManager.showUI('LoginUI')
    },

});
