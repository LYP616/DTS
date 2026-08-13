
cc.Class({
    extends: cc.Component,

    properties: {

    },


    onLoad() {
        this.node.runAction(cc.sequence(cc.delayTime(2), cc.callFunc(() => {
            if (GameApp && GameApp.uiManager && typeof GameApp.uiManager.showUI === 'function') {
                GameApp.uiManager.showUI("LoginUI")
            }
        })))
    },


});
