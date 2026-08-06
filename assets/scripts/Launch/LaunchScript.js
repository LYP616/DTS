cc.Class({
    extends: cc.Component,

    properties: {
        Player: {
            default: null,
            type: sp.Skeleton,
            displayName: 'Player Animation'
        }
    },
//For more high-quality unity cocos laya code, contact BatchMichaelbXKxyJ@gmail.com
//Telegram group free giveaway 9 cocos https://t.me/cocoscreatorcode

    start() {
        this.loadSkeletonDataResources();
    },

    loadSkeletonDataResources() {
        // cc.loader.loadResDir("spine", sp.SkeletonData, function (err, assets) {
        //     if (!err) {
        //         cc.SkeletonData = assets;
        //         //console.log('Animation file loaded successfully:', cc.SkeletonData);
        //         let data = this.getSkeletonDataByName('player');
        //         console.log('Player animation:', data);
        //         //this.Player.skeletonData = this.PlayerSkeletonData;
        //         this.Player.skeletonData = data;
        //         this.Player.setSkin("cook");
        //         this.Player.setAnimation(0, "await", true);
        //     }
        // }.bind(this));
    },

    getSkeletonDataByName(data) {
        for (let i = 0; i < cc.SkeletonData.length; i++) {
            let skeletonData = cc.SkeletonData[i];
            let name = skeletonData.name;
            if (name === data) {
                return skeletonData;
            }
        }
    }
});
