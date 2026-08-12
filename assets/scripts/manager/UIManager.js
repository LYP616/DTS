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

        // Ensure Canvas has a UI Camera with cullingMask covering ALL layers (especially group 4 = UI).
        // Without this, Canvas internal event hit-test will miss group-4 UI nodes, making every button look unresponsive.
        (function (canvasNode) {
            try {
                if (!canvasNode) return;
                var cam = canvasNode.getComponent(cc.Camera);
                if (!cam) {
                    cam = canvasNode.addComponent(cc.Camera);
                    cc.log('[UIManager] Dynamically added UI Camera on Canvas');
                } else {
                    cc.log('[UIManager] Canvas already has Camera, adjusting cullingMask');
                }
                // cullingMask = 0xFFFFFFFF = cover all 32 groups (including group 4 / UI layer)
                cam.cullingMask = 0xFFFFFFFF;
                cam.clearFlags = 0;
                cam.depth = 2;
                cam.visibility = 0xFFFFFFFF;
                if (cam.backgroundColor) {
                    cam.backgroundColor = new cc.Color(0, 0, 0, 0);
                }
            } catch (e) {
                cc.warn('[UIManager] Failed to setup UI Camera:', e);
            }
        })(this.node);

        cc.director.getCollisionManager().enabled = true;
        cc.director.getCollisionManager().enabledDrawBoundingBox = false;
        cc.director.getCollisionManager().enabledDebugDraw = false;
        var manager = cc.director.getPhysicsManager();
        manager.enabled = true;
        manager.debugDrawFlags = 0;

        this.setLoadingMaskVisible(false);
        if (this.loadingProgress) this.loadingProgress.progress = 0;
        //Start loading;
        this.startLoading();

        // ===== GLOBAL TOUCH DIAGNOSTIC =====
        // Attach global TOUCH_START / TOUCH_END listeners on Canvas (capture phase)
        // to log exactly which node receives each touch event — tells us exactly
        // where the hit chain breaks.
        (function (self) {
            try {
                var canvas = self.node;
                if (!canvas) return;
                var _dump = function (event, phase) {
                    try {
                        var t = event && event.target;
                        var p = [];
                        if (t) {
                            var cur = t; var i = 0;
                            while (cur && i < 10) { p.unshift(cur.name || ('id'+cur._id)); cur = cur.parent; i++; }
                        }
                        cc.log('[TOUCH.' + phase + '] target=' + (t ? t.name : 'NULL') + '  path=' + (p.length ? p.join(' > ') : '?'));
                    } catch (e) { cc.warn('[TOUCH.' + phase + ' dump err]', e); }
                };
                var _block = function (event, phase) {
                    try { _dump(event, phase + '.BLOCKED'); } catch (e) { }
                };
                // Capture phase (use useCapture=true where supported)
                var cap = true;
                try {
                    canvas.on(cc.Node.EventType.TOUCH_START, function (ev) { _dump(ev, 'START_CAPTURE'); }, self, cap);
                    canvas.on(cc.Node.EventType.TOUCH_END, function (ev) { _dump(ev, 'END_CAPTURE'); }, self, cap);
                    canvas.on(cc.Node.EventType.TOUCH_START, function (ev) { _dump(ev, 'START_BUBBLE'); }, self, false);
                    canvas.on(cc.Node.EventType.TOUCH_END, function (ev) { _dump(ev, 'END_BUBBLE'); }, self, false);
                    // Also swallow nothing (swallowTouches=false won't block, just log)
                    cc.log('[GLOBAL_TOUCH_DIAG] Diagnostic listeners attached on Canvas = ' + canvas.name);
                } catch (e) { cc.warn('[GLOBAL_TOUCH_DIAG] attach err:', e); }
            } catch (e) { cc.warn('[GLOBAL_TOUCH_DIAG] outer err:', e); }
        })(this);
    },

    startLoading: function () {
        console.log('Start loading');
        if (this.loadingProgress && this.loadingProgress.node) this.loadingProgress.node.active = true;
        var loadingFinished = false;
        var selfMgr = this;
        var enterLoginUI = (function () {
            if (loadingFinished) return;
            loadingFinished = true;
            // ===== FORCE CLEANUP: DESTROY splash / loading mask / progressbar NODES =====
            // Not just active=false — completely destroy so they cannot intercept touch events.
            try {
                var kill = function (n, label) {
                    if (!n) { cc.log('[UIManager.cleanup] ' + label + ': null (skip)'); return; }
                    try { n.stopAllActions && n.stopAllActions(); } catch (ex) { }
                    try { n.active = false; } catch (ex) { }
                    try {
                        cc.log('[UIManager.cleanup] DESTROY node: ' + label + ' = ' + n.name);
                        n.destroy();
                    } catch (ex) { cc.warn('[UIManager.cleanup] destroy ' + label + ' err:', ex); }
                };
                kill(selfMgr.splashUI, 'splashUI');
                kill(selfMgr.loadingMask, 'loadingMask');
                kill(selfMgr.loadingProgress ? selfMgr.loadingProgress.node : null, 'loadingProgressNode');
                selfMgr.splashUI = null;
                selfMgr.loadingMask = null;
                selfMgr.loadingProgress = null;
            } catch (e) { cc.warn('[UIManager.cleanup] outer err:', e); }

            // ===== FORCE REMOVE ALL BlockInputEvents =====
            try {
                var allRoots = [selfMgr.node];
                if (selfMgr.gameRoot) allRoots.push(selfMgr.gameRoot);
                if (selfMgr.uiRoot) allRoots.push(selfMgr.uiRoot);
                if (selfMgr.popupRoot) allRoots.push(selfMgr.popupRoot);
                if (selfMgr.toastRoot) allRoots.push(selfMgr.toastRoot);
                var removedCount = 0;
                var dfsKillBlockers = function (n, depth) {
                    if (!n || depth > 20) return;
                    try {
                        var blk = n.getComponent(cc.BlockInputEvents);
                        if (blk) {
                            cc.log('[UIManager.cleanup] REMOVED BlockInputEvents on: ' + n.name);
                            try { blk.enabled = false; } catch (ex) { }
                            try { n.removeComponent(blk); } catch (ex) {
                                try { blk.destroy && blk.destroy(); } catch (ex2) { }
                            }
                            removedCount++;
                        }
                    } catch (e) { /* ignore node w/o getComponent */ }
                    // Also force interactable=true on any Button we find along the way
                    try {
                        var bt = n.getComponent(cc.Button);
                        if (bt) { try { bt.interactable = true; bt.enabled = true; } catch (ex) { } }
                    } catch (e) { }
                    for (var i = 0; i < (n.children ? n.children.length : 0); i++) {
                        dfsKillBlockers(n.children[i], depth + 1);
                    }
                };
                for (var ri = 0; ri < allRoots.length; ri++) dfsKillBlockers(allRoots[ri], 0);
                cc.log('[UIManager.cleanup] BlockInputEvents removed: ' + removedCount);
            } catch (e) { cc.warn('[UIManager.cleanup] BlockInputEvents removal err:', e); }

            // ===== FORCE ACTIVATE uiRoot/popupRoot and print their state =====
            try {
                var forceRoot = function (n, label) {
                    if (!n) { cc.warn('[UIManager.root] ' + label + ' is NULL'); return; }
                    n.active = true;
                    n.opacity = 255;
                    cc.log('[UIManager.root] ' + label + '=' + n.name + '  children=' + n.children.length + '  active=' + n.active + '  group=' + n.groupIndex);
                };
                forceRoot(selfMgr.node, 'Canvas');
                forceRoot(selfMgr.gameRoot, 'gameRoot');
                forceRoot(selfMgr.uiRoot, 'uiRoot');
                forceRoot(selfMgr.popupRoot, 'popupRoot');
                forceRoot(selfMgr.toastRoot, 'toastRoot');
            } catch (e) { cc.warn('[UIManager.root] force err:', e); }

            if (this.loadingProgress && this.loadingProgress.node) this.loadingProgress.node.active = false;
            if (this.splashUI) this.splashUI.active = false;
            let userData = cc.sys.localStorage.getItem("EatChicken_UserData");
            if (userData) {
                try {
                    GameApp.dataManager.userData = JSON.parse(userData);
                    const oldNames = ["波罗吹雪", "Boluo Chuixue", "娉㈢綏鍚归洩"];
                    if (oldNames.indexOf(GameApp.dataManager.userData.playerName) !== -1) {
                        GameApp.dataManager.userData.playerName = "Blizzard";
                        cc.sys.localStorage.setItem("EatChicken_UserData", JSON.stringify(GameApp.dataManager.userData));
                    }
                } catch (e) {
                    cc.warn('Parse userData failed:', e);
                }
            }
            this.showUI("LoginUI");
        }).bind(this);
        // Overall safety timeout: force enter LoginUI even if some resources hang
        this.enterLoginTimer = setTimeout(enterLoginUI, 15000);
        this.loadAll(function (completedCount, totalCount) {
            let per = completedCount / totalCount;
            if (per && !isNaN(per)) {
                this.loadingProgress.progress = per;
                console.log('LoadProgress: ' + completedCount + '/' + totalCount + ' = ' + per.toFixed(2));
            }
        }.bind(this), function () {
            console.log('LoadAll complete');
            clearTimeout(this.enterLoginTimer);
            enterLoginUI();
        }.bind(this))
    },

    /**
     *
     * @param cbProgress        Callback during loading
     * @param cbComplete        Callback when loading is complete
     */
    loadAll(cbProgress, cbComplete) {
        let paths = [];
        var ii = 0;
        //Load prefab configuration path file;
        for (let name in PREFAB_PATH) {
            paths.push(PREFAB_PATH[name]);
            ii++
        }
        var prefabCount = ii;
        var jj = 0;
        //Load JSON configuration file;
        for (let name2 in JSON_PATH) {
            paths.push(JSON_PATH[name2]);
            jj++
        }
        let jsonCount = jj;
        var finishCalled = false;
        var safeCbComplete = (function () {
            if (finishCalled) return;
            finishCalled = true;
            cbComplete && cbComplete();
        }).bind(this);
        // Single-item safety timeout in case JSB loader never callbacks for some asset
        var totalCount = paths.length || 1;
        var completedCount = 0;
        var loadTimeoutMs = 8000;
        var progressFireOnceSafe = (function () {
            try { cbProgress && cbProgress(completedCount, totalCount); } catch (e) { cc.warn('cbProgress err', e); }
        }).bind(this);
        var perItemTimers = [];
        cc.loader.loadResArray(paths, function (c, t) {
            completedCount = c;
            cbProgress(c, t);
        }, function (err, prefabs) {
            if (perItemTimers && perItemTimers.length) { perItemTimers.forEach(function (t) { clearTimeout(t); }); }
            if (err) cc.warn('loadResArray returned err:', err);
            let names = Object.keys(PREFAB_PATH);
            for (let i = 0; i < prefabCount; i++) {
                let prefab = prefabs ? prefabs[i] : null;
                if (prefab) {
                    this._Prefabs[names[i]] = prefab;
                } else {
                    cc.warn('Prefab load missed for [' + names[i] + '], will lazy-load on showUI');
                }
            }
            let names2 = Object.keys(JSON_PATH);
            for (let j = 0; j < jsonCount; j++) {
                let jsonAsset = prefabs ? prefabs[prefabCount + j] : null;
                if (jsonAsset && jsonAsset.json) {
                    this._Jsons[names2[j]] = jsonAsset.json[names2[j]] != null ? jsonAsset.json[names2[j]] : jsonAsset.json;
                    GameApp.dataManager.jsonData[names2[j]] = this._Jsons[names2[j]];
                } else {
                    cc.warn('Json load missed for [' + names2[j] + '], will lazy-load on demand');
                }
            }
            safeCbComplete();
        }.bind(this));
        // Fallback timeout: if loadResArray never callbacks, force complete after timeout
        setTimeout(function () {
            if (!finishCalled) {
                cc.warn('loadAll TIMEOUT reached (' + loadTimeoutMs + 'ms), forcing complete. completed=' + completedCount + '/' + totalCount);
                safeCbComplete();
            }
        }, loadTimeoutMs);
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
        //Not loaded
        if (this._curGameName == name) {
            console.log("---showGame.repeat----")
            //Allow refreshing Game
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
        //Not loaded
        if (this._curName == name) {
            console.log("---showUI.repeat----")
            //UI refresh not allowed
            return;
        }

        if (!this._Prefabs[name]) {
            this.load(name, function () {
                this.showUI(name, cb);
            }.bind(this));
            return;
        }
        //Already loaded 
        // this.uiRoot.destroyAllChildren();
        // this.clearPopups()
        this.clearGames()
        //Specially processed UI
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
    //     //Not loaded
    //     if (!this._Prefabs[name]) {
    //         this.load(name, function () {
    //             this.showTop(name, cb);
    //         }.bind(this));
    //         return;
    //     }
    //     //Loaded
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
            //Allow popup refresh
            // return;
        }
        //Not loaded
        if (!this._Prefabs[name]) {
            this.load(name, function () {
                this.showPopup(name, cb);
            }.bind(this));
            return;
        }
        if (clean) {
            this.clearPopups()
        }
        //Already loaded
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
        if (!this.loadingMask) return;
        this.loadingMask.active = !!isShow;
    },

    //Exception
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
