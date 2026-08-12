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
    },

    // ============ 强制兜底：start() 里动态重绑所有 Button + 查找 Spine ============
    // 不依赖预制件 clickEvents 序列化（JSB 构建后 handler target UUID 常错位），
    // 直接代码扫描 Button 并 node.on('click', fn, this)，100% 可靠。
    start() {
        try {
            cc.log('[LoginUI.start] ====== ENTER force rebind ======');
            // 1) 兜底找 curPlayerAnim（properties inspector 绑定丢失时自动递归查找）
            this._forceResolveCurPlayerAnim();

            // 2) 递归扫描所有 Button，动态绑定 click
            var boundCount = 0;
            var self = this;
            var bindOne = function (node, btn) {
                try {
                    // 清空预制件序列化的 clickEvents（它可能在 JSB 中失效，反而干扰）
                    if (btn && btn.clickEvents) btn.clickEvents.length = 0;
                    if (!node || !node.name) return false;
                    var nm = node.name.toLowerCase();
                    var fn = null;
                    // 智能匹配：按节点名关键字 → 对应方法
                    if (nm.indexOf('solo') !== -1) fn = self.soloBtnClick;
                    else if (nm.indexOf('skin') !== -1) fn = self.skinBtnClick;
                    else if (nm.indexOf('box') !== -1 || nm.indexOf('chest') !== -1) fn = self.boxBtnClick;
                    else if (nm.indexOf('rank') !== -1) fn = self.rankBtnClick;
                    else if (nm.indexOf('weapon') !== -1 || nm.indexOf('gun') !== -1) fn = self.weaponBtnClick;
                    else if (nm.indexOf('coin') !== -1 && nm.indexOf('btn') !== -1 || nm === 'plus' || nm === 'addbtn' || nm.indexOf('add') !== -1 && nm.indexOf('coin') !== -1) fn = self.coinBtnClick;
                    else if (nm.indexOf('coin') !== -1 && (nm.indexOf('plus') !== -1 || nm.indexOf('add') !== -1)) fn = self.coinBtnClick;
                    else if (nm.indexOf('share') !== -1) fn = self.shareBtnClick;
                    else if (nm.indexOf('shop') !== -1) fn = self.shopBtnClick;
                    else if (nm.indexOf('activity') !== -1 || nm.indexOf('banner') !== -1) fn = self.activityBtnClick;
                    else if (nm.indexOf('more') !== -1 && nm.indexOf('game') !== -1) fn = self.moreGameBtnClick;
                    else if (nm.indexOf('more') !== -1) fn = self.moreGameBtnClick;
                    else if (nm.indexOf('pencil') !== -1 || nm.indexOf('name') !== -1 && (nm.indexOf('edit') !== -1 || nm.indexOf('btn') !== -1)) fn = self.onNameChanged;

                    // 额外：如果节点是 Label "SOLO MODE" 或其父容器，也绑 soloBtnClick
                    var hasSoloLabel = false;
                    try {
                        var labels = node.getComponentsInChildren(cc.Label);
                        for (var li = 0; li < labels.length; li++) {
                            if (labels[li] && typeof labels[li].string === 'string' && labels[li].string.toLowerCase().indexOf('solo mode') !== -1) { hasSoloLabel = true; break; }
                        }
                    } catch (ex) { }
                    if (!fn && hasSoloLabel) fn = self.soloBtnClick;

                    // 如果节点名字完全没匹配，但它有 Button 组件，兜底：按节点名包含 "btn" 的话，先绑定一个通用日志函数（以便后续观察）
                    if (!fn) {
                        fn = function (_evt) {
                            cc.log('[LoginUI.unmappedBtn] click detected on node: ' + node.name + ' (path: ' + self._nodePath(node) + ')');
                            // 额外：如果这个按钮的父节点是 solo 卡片，也触发一次 solo
                            try {
                                var p = node.parent; var depth = 0;
                                while (p && depth < 3) { if ((p.name || '').toLowerCase().indexOf('solo') !== -1) { self.soloBtnClick(); break; } p = p.parent; depth++; }
                            } catch (exx) { }
                        };
                    }

                    // 绑定 click（Button 的事件）
                    node.off('click');
                    node.on('click', function (event) {
                        cc.log('[LoginUI.click] -> ' + node.name);
                        try { fn.call(self, event); } catch (e) { cc.error('[LoginUI.click handler err] ' + node.name, e); }
                    }, self);

                    // 额外兜底：如果 Button 的触摸不生效（某些 JSB 版本 Button 的 touch 被上层吞掉），
                    // 再直接给 node 加一个 touchend 的监听（不依赖 Button 组件的事件触发）
                    node.off(cc.Node.EventType.TOUCH_END);
                    node.on(cc.Node.EventType.TOUCH_END, function (touchEvent) {
                        cc.log('[LoginUI.TOUCH_END] raw touch on: ' + node.name);
                        try { fn.call(self, touchEvent); } catch (e) { cc.error('[LoginUI.TOUCH_END handler err] ' + node.name, e); }
                    }, self);

                    // 确保按钮节点交互态正确
                    node.active = true;
                    node.opacity = 255;
                    try { if (btn) { btn.interactable = true; btn.enabled = true; } } catch (ex) { }
                    boundCount++;
                    cc.log('[LoginUI.bind] OK: ' + node.name + ' -> ' + (fn === self.soloBtnClick ? 'soloBtnClick' : fn === self.skinBtnClick ? 'skinBtnClick' : fn === self.boxBtnClick ? 'boxBtnClick' : fn === self.rankBtnClick ? 'rankBtnClick' : fn === self.weaponBtnClick ? 'weaponBtnClick' : fn === self.coinBtnClick ? 'coinBtnClick' : fn === self.shareBtnClick ? 'shareBtnClick' : fn === self.onNameChanged ? 'onNameChanged' : fn === self.activityBtnClick ? 'activityBtnClick' : 'UNMAPPED_generic'));
                    return true;
                } catch (e) {
                    cc.warn('[LoginUI.bindOne err] ' + node.name, e);
                    return false;
                }
            };

            // 遍历整个 LoginUI 子树
            this._walkButtons(this.node, bindOne);
            cc.log('[LoginUI.start] ====== buttons bound: ' + boundCount + ' ======');

            // 3) 给 SOLO MODE 容器（即使不是 Button 组件的大节点）也兜底加 touchend（整个卡片任何位置都能点）
            try {
                var findSoloCard = function (n) {
                    if (!n) return null;
                    if ((n.name || '').toLowerCase().indexOf('solo') !== -1) return n;
                    for (var i = 0; i < n.children.length; i++) { var r = findSoloCard(n.children[i]); if (r) return r; }
                    return null;
                };
                var soloCard = findSoloCard(this.node);
                if (soloCard) {
                    soloCard.off(cc.Node.EventType.TOUCH_END);
                    soloCard.on(cc.Node.EventType.TOUCH_END, function (te) {
                        cc.log('[LoginUI.SOLO_CARD.TOUCH_END] raw touch');
                        try { self.soloBtnClick(); } catch (ex) { cc.error('[SOLO_CARD.soloBtnClick err]', ex); }
                    }, this);
                    soloCard.off('click');
                    soloCard.on('click', function () { cc.log('[LoginUI.SOLO_CARD.click]'); try { self.soloBtnClick(); } catch (ex) { cc.error('[SOLO_CARD.soloBtnClick click err]', ex); } }, this);
                    cc.log('[LoginUI.start] SOLO card touchend added on: ' + soloCard.name);
                }
            } catch (e) { cc.warn('[LoginUI.start] soloCard touchend bind err:', e); }

            // 4) 兜底给金币 + 号（右上小图标，常是 sprite+empty node，没有 Button 组件）直接加 touchend
            try {
                var findCoinPlus = function (n, depth) {
                    if (!n || depth > 5) return null;
                    var nm = (n.name || '').toLowerCase();
                    if ((nm.indexOf('coin') !== -1 && (nm.indexOf('plus') !== -1 || nm.indexOf('add') !== -1 || nm.indexOf('btn') !== -1)) ||
                        nm === 'plus' || nm === 'add' || nm.indexOf('coinadd') !== -1) return n;
                    // 如果是 Label "0" 旁边的小节点（距离右上近），检查位置作为兜底
                    for (var i = 0; i < n.children.length; i++) { var r = findCoinPlus(n.children[i], depth + 1); if (r) return r; }
                    return null;
                };
                var coinPlus = findCoinPlus(this.node, 0);
                if (coinPlus) {
                    coinPlus.off(cc.Node.EventType.TOUCH_END);
                    coinPlus.on(cc.Node.EventType.TOUCH_END, function () { cc.log('[LoginUI.COIN_PLUS.touchend]'); try { self.coinBtnClick(); } catch (ex) { } }, this);
                    cc.log('[LoginUI.start] coinPlus touchend added on: ' + coinPlus.name);
                }
            } catch (e) { cc.warn('[LoginUI.start] coinPlus bind err:', e); }

            // 5) 兜底铅笔（改名字）+ Share for Coins 头像：直接加 touchend
            try {
                var findByNameKw = function (n, kw, depth) {
                    if (!n || depth > 5) return null;
                    if (((n.name || '').toLowerCase().indexOf(kw) !== -1)) return n;
                    for (var i = 0; i < n.children.length; i++) { var r = findByNameKw(n.children[i], kw, depth + 1); if (r) return r; }
                    return null;
                };
                var pencil = findByNameKw(this.node, 'pencil', 0) || findByNameKw(this.node, 'nameedit', 0);
                if (pencil) {
                    pencil.off(cc.Node.EventType.TOUCH_END);
                    pencil.on(cc.Node.EventType.TOUCH_END, function () { cc.log('[LoginUI.PENCIL.touchend]'); try { self.onNameChanged(); } catch (ex) { } }, this);
                    cc.log('[LoginUI.start] pencil touchend on: ' + pencil.name);
                }
                var share = findByNameKw(this.node, 'share', 0);
                if (share) {
                    share.off(cc.Node.EventType.TOUCH_END);
                    share.on(cc.Node.EventType.TOUCH_END, function () { cc.log('[LoginUI.SHARE.touchend]'); try { self.shareBtnClick(); } catch (ex) { } }, this);
                    cc.log('[LoginUI.start] share touchend on: ' + share.name);
                }
            } catch (e) { cc.warn('[LoginUI.start] pencil/share bind err:', e); }

            // 6) Hide SHOP button (not implemented, per user request) — DFS hide all shop-named nodes
            try {
                var _hideShopDFS = function (n, d) {
                    if (!n || d > 14) return;
                    try {
                        var nm = (n.name || '').toLowerCase();
                        if (nm.indexOf('shop') !== -1) {
                            try { n.active = false; n.opacity = 0; } catch (ex) {}
                            try { var bt = n.getComponent(cc.Button); if (bt) bt.interactable = false; } catch (ex) {}
                        }
                    } catch (ex) {}
                    for (var c = 0; c < n.children.length; c++) _hideShopDFS(n.children[c], d + 1);
                };
                _hideShopDFS(this.node, 0);
                cc.log('[LoginUI.start] Hidden all nodes with name containing "shop" (per user request)');
            } catch (e) { cc.warn('[LoginUI.start] SHOP hide err:', e); }

        } catch (e) {
            cc.error('[LoginUI.start] FATAL err (buttons may still work via individual bindings):', e);
        }
    },

    _nodePath(n) {
        try {
            var parts = [];
            var cur = n;
            var i = 0;
            while (cur && i < 10) { parts.unshift(cur.name || '?'); cur = cur.parent; i++; }
            return parts.join('/');
        } catch (e) { return '?'; }
    },

    _forceResolveCurPlayerAnim() {
        try {
            if (this.curPlayerAnim) {
                cc.log('[LoginUI.spine] curPlayerAnim bound OK via properties: ' + this._nodePath(this.curPlayerAnim.node));
                // 强制激活并可见
                this.curPlayerAnim.node.active = true;
                this.curPlayerAnim.node.opacity = 255;
                try { this.curPlayerAnim.enabled = true; } catch (ex) { }
                return;
            }
            cc.warn('[LoginUI.spine] curPlayerAnim NULL via properties — will DFS find sp.Skeleton...');
            var found = null;
            var dfs = function (n, depth) {
                if (!n || depth > 10 || found) return;
                var sk = n.getComponent(sp.Skeleton);
                if (sk) { found = sk; return; }
                for (var i = 0; i < n.children.length; i++) dfs(n.children[i], depth + 1);
            };
            dfs(this.node, 0);
            if (found) {
                this.curPlayerAnim = found;
                this.curPlayerAnim.node.active = true;
                this.curPlayerAnim.node.opacity = 255;
                try { this.curPlayerAnim.enabled = true; } catch (ex) { }
                cc.log('[LoginUI.spine] FOUND via DFS: ' + this._nodePath(found.node) + ' — will retry initSkinShow in 50ms');
                var self = this;
                setTimeout(function () { try { self.initSkinShow(); } catch (e) { cc.error('[LoginUI.spine] retry initSkinShow err:', e); } }, 50);
            } else {
                cc.error('[LoginUI.spine] NOT FOUND anywhere in LoginUI subtree — Spine preview unavailable');
            }
        } catch (e) {
            cc.error('[LoginUI.spine] _forceResolveCurPlayerAnim CAUGHT:', e);
        }
    },

    _walkButtons(node, cb) {
        try {
            if (!node) return;
            var btn = node.getComponent(cc.Button);
            if (btn) cb(node, btn);
            // 即使不是 Button，也调用一下 cb（传 null btn），兜底给大容器（soloCard/coinPlus 这种没有 Button 但需要点击的节点）
            for (var i = 0; i < (node.children ? node.children.length : 0); i++) {
                this._walkButtons(node.children[i], cb);
            }
        } catch (e) { cc.warn('[LoginUI._walkButtons err]', e); }
    },

    onLoad() {
        try {
            GameApp.eventManager.on(EventNames.EVENT_SHOW_ACTIVITYBTN, this.showActivityBtn.bind(this))
            GameApp.eventManager.on(EventNames.EVENT_UPDATE_COIN_SHOW, this.updateCoinShow.bind(this))

            try { GameApp.dataManager.initSomeAttr() } catch (e) { cc.warn('initSomeAttr failed:', e); }
            try { GameApp.dataManager.setChoosedSkinId(GameApp.dataManager.userData.choosedSkinId) } catch (e) { cc.warn('setChoosedSkinId failed:', e); }
            this.updateCoinShow()
            this.updateNameShow()
            this.initSkinShow()
            if (this.activityBtnNode) this.originActivityBtnPos = this.activityBtnNode.position
            this.showActivityBtn()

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
                if (date >= dailyDate) {
                    var newDate = date - dailyDate
                    var newtime = Tools.toTimeString2(newDate)
                    days = Math.floor(newtime.hour / 24) + 1
                } else {
                    cc.sys.localStorage.setItem("EatChicken_dailyDate", date)
                    days = 1
                    cc.sys.localStorage.setItem("EatChicken_passDays", 0)
                    passDays = 0
                }
            }

            if (days - passDays > 0) {
                passDays += (days - passDays)
                try { GameApp.dataManager.globalData.curDailyGot = false } catch (e) { }
                cc.sys.localStorage.setItem("EatChicken_dailyGotState", false);
                try { GameApp.dataManager.globalData.activeValue = 0 } catch (e) { }
                cc.sys.localStorage.setItem("EatChicken_activeValue", GameApp.dataManager.globalData.activeValue)
                try { GameApp.dataManager.globalData.progressGifts = [0, 0, 0, 0] } catch (e) { }
                cc.sys.localStorage.setItem("EatChicken_progressGifts", JSON.stringify(GameApp.dataManager.globalData.progressGifts))
            }
            cc.sys.localStorage.setItem("EatChicken_passDays", passDays)
            var des = passDays
            des = des % 7
            if (des == 0) {
                des = 7
            }
            try { GameApp.dataManager.globalData.days = des } catch (e) { }
            try {
                if (!GameApp.dataManager.globalData.curDailyGot) {
                    GameApp.uiManager.showPopup('DailyPopup')
                }
            } catch (e) { cc.warn('show DailyPopup failed:', e); }

            try {
                if (GameApp.dataManager.globalData.recordState == RecordState.READY) {
                    Utils.startRecord(function () {
                        GameApp.dataManager.changeRecordState(RecordState.RECORD)
                    }, function (res) {
                        GameApp.uiManager.showToast("Recording has reached the maximum duration")
                        if (res.videoPath != null && res.videoPath != '') {
                            GameApp.dataManager.globalData.recordPath = res.videoPath
                            Utils.recorder.stop()
                        }
                    })
                }
            } catch (e) { cc.warn('startRecord skipped:', e); }
        } catch (e) {
            cc.error('[LoginUI.onLoad] FATAL ERROR (caught to keep buttons alive):', e);
        }
    },
    onDestroy() {
        try { GameApp.eventManager.removeListener(EventNames.EVENT_SHOW_ACTIVITYBTN) } catch (e) { }
        try { GameApp.eventManager.removeListener(EventNames.EVENT_UPDATE_COIN_SHOW) } catch (e) { }
    },
    // update (dt) {},

    soloBtnClick() {
        GameApp.audioManager.playEffect('click');
        // [CLICK] debug toast removed (prod build)
        GameApp.uiManager.showPopup('GiftPopup', (node) => {
            node.getComponent("GiftPopup").init("PrepareUI", 1)
        })
    },
    onNameChanged(event) {
        // [CLICK] debug toast removed (prod build)
        // GameApp.dataManager.setPlayerName(event.string)
        GameApp.dataManager.setPlayerName(Tools.getRandomElement(GameApp.dataManager.globalData.playerNameArr))
        this.updateNameShow()
    },

    updateCoinShow() {
        try {
            if (this.coinUI) this.coinUI.string = (GameApp.dataManager && GameApp.dataManager.userData) ? GameApp.dataManager.userData.coinNum : '0';
        } catch (e) { cc.warn('updateCoinShow failed:', e); }
    },

    updateNameShow() {
        try {
            if (!GameApp.dataManager || !GameApp.dataManager.userData) return;
            var label = null;
            if (this.nameUI && this.nameUI.node && this.nameUI.node.children && this.nameUI.node.children[0]) {
                label = this.nameUI.node.children[0].getComponent(cc.Label);
            }
            if (label) label.string = GameApp.dataManager.userData.playerName || 'Player';
        } catch (e) { cc.warn('updateNameShow failed:', e); }
    },

    initSkinShow() {
        try {
            if (!this.curPlayerAnim) {
                cc.warn('[LoginUI.initSkinShow] curPlayerAnim (sp.Skeleton) is NULL — Spine preview hidden. Check LoginUI.prefab bindings.');
                return;
            }
            if (!GameApp.dataManager || !GameApp.dataManager.userData || !GameApp.uiManager) {
                cc.warn('[LoginUI.initSkinShow] dataManager/uiManager missing, skip skin init');
                return;
            }
            var skinId = GameApp.dataManager.userData.choosedSkinId;
            if (skinId == null) skinId = 0;

            var skinData = null;
            if (skinId < 21) {
                skinData = GameApp.uiManager.normalSkinData;
                if (!skinData) {
                    cc.warn('[LoginUI.initSkinShow] normalSkinData missing on UIManager — check scene bindings.');
                    return;
                }
                this.curPlayerAnim.skeletonData = skinData;
                var skinName = null;
                try { skinName = GameApp.dataManager.getSkinDataById(skinId).skinname; } catch (e) { cc.warn('getSkinDataById failed:', e); }
                if (skinName) {
                    try { this.curPlayerAnim.setSkin(skinName); } catch (e) { cc.warn('setSkin failed:', e); }
                }
                try { this.curPlayerAnim.setAnimation(0, 'await', true); } catch (e) { cc.warn('setAnimation await failed:', e); }
            } else {
                var group = GameApp.uiManager.advanceSkinDataGroup;
                var idx = skinId - 21;
                if (group && group[idx]) {
                    this.curPlayerAnim.skeletonData = group[idx];
                    try { this.curPlayerAnim.setAnimation(0, 'await_main_1', false); } catch (e) { cc.warn('await_main_1 failed:', e); }
                    try {
                        this.curPlayerAnim.setCompleteListener(() => {
                            try { this.curPlayerAnim.setAnimation(0, 'await_main_' + Tools.randomNum(1, 3), false); } catch (e2) { }
                        });
                    } catch (e) { cc.warn('setCompleteListener failed:', e); }
                } else {
                    cc.warn('[LoginUI.initSkinShow] advanceSkinDataGroup[' + idx + '] missing');
                }
            }
        } catch (e) {
            cc.error('[LoginUI.initSkinShow] CAUGHT:', e);
        }
    },
    
    coinBtnClick() {
        if (window.wx) {
            GameApp.uiManager.showToast("Not available yet")
            return
        }


        if (!this.onceClick) return;
        this.onceClick = false
        GameApp.audioManager.playEffect('click')
        var self = this

        if (window.tt) {
            Utils.addVideo("addVideo", function () { //watched completely
                self.onceClick = true
                GameApp.uiManager.showToast("Received 500 coins")
                GameApp.dataManager.addCoin(500)
                self.updateCoinShow()
            }, function (_info) { //not fully watched
                self.onceClick = true
                _info ? GameApp.uiManager.showToast(_info) : GameApp.uiManager.showToast("Video was not watched completely")
            })
        } else {
            self.onceClick = true
            GameApp.uiManager.showToast("Test environment detected, 500 coins granted")
            GameApp.dataManager.addCoin(500)
            self.updateCoinShow()
        }

    },
    skinBtnClick() {
        GameApp.audioManager.playEffect('click')
        // [CLICK] debug toast removed (prod build)
        GameApp.uiManager.showUI('SkinUI')
    },
    boxBtnClick() {
        GameApp.audioManager.playEffect('click')
        // [CLICK] debug toast removed (prod build)
        GameApp.uiManager.showUI('BoxUI')
    },
    rankBtnClick() {
        GameApp.audioManager.playEffect('click')
        // [CLICK] debug toast removed (prod build)
        GameApp.uiManager.showUI('RankUI')
    },
    weaponBtnClick() {
        GameApp.audioManager.playEffect('click')
        // [CLICK] debug toast removed (prod build)
        GameApp.uiManager.showUI('GunUI')
    },
    shopBtnClick() {
        GameApp.audioManager.playEffect('click')
        // Shop feature not implemented yet — show friendly toast (fallback if hiding failed)
        try {
            if (GameApp.uiManager && GameApp.uiManager.showToast) {
                GameApp.uiManager.showToast('Not available yet', null, 0)
            }
        } catch (e) {}
    },
    shareBtnClick() {
        GameApp.audioManager.playEffect('click')
        // [CLICK] debug toast removed (prod build)
        Utils.shareFromHomePage(() => {
            GameApp.uiManager.showToast("Thanks for your support. 50 coins granted")
            GameApp.dataManager.addCoin(50)
        }, () => {
            GameApp.uiManager.showToast("Share failed")
        })
    },
    moreGameBtnClick() {
        // [CLICK] debug toast removed (prod build)
        this.showActivityBtn()
        if (window.tt) {
            const systemInfo = tt.getSystemInfoSync();
            // iOS is not supported, it is recommended to check before using
            if (systemInfo.platform !== "ios") {
                // Open cross-game popup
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
});
