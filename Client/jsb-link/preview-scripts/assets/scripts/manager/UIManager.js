
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/manager/UIManager.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '8a5d0r/JcRKyJq63bPbc7t9', 'UIManager');
// scripts/manager/UIManager.js

"use strict";

function _createForOfIteratorHelperLoose(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (it) return (it = it.call(o)).next.bind(it); if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; return function () { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
var PREFAB_PATH = require('PrefabPath');
var JSON_PATH = require('JsonPath');
window.conMag = window.conMag || require("ConfigManager");
cc.Class({
  "extends": cc.Component,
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
      "default": {}
    },
    _Jsons: {
      "default": {}
    },
    mapCamera: cc.Camera,
    mipmapCamera: cc.Camera,
    normalSkinData: sp.SkeletonData,
    advanceSkinDataGroup: [sp.SkeletonData],
    boxSkinDataGroup: [sp.SkeletonData],
    commonAtlas: cc.SpriteAtlas,
    gunSkinDataGroup: [sp.SkeletonData]
  },
  onLoad: function onLoad() {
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
    manager.debugDrawFlags = cc.PhysicsManager.DrawBits.e_aabbBit | cc.PhysicsManager.DrawBits.e_pairBit | cc.PhysicsManager.DrawBits.e_centerOfMassBit | cc.PhysicsManager.DrawBits.e_jointBit | cc.PhysicsManager.DrawBits.e_shapeBit;
    var frameSize = cc.view.getFrameSize();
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

  startLoading: function startLoading() {
    console.log('开始加载');
    this.loadingProgress.node.active = true;
    this.loadAll(function (completedCount, totalCount) {
      var per = completedCount / totalCount;
      if (per && !isNaN(per)) {
        this.loadingProgress.progress = per;
      }
    }.bind(this), function () {
      this.loadingProgress.node.active = false;
      this.splashUI.active = false;
      //读取用户信息;
      var userData = cc.sys.localStorage.getItem("EatChicken_UserData");
      if (userData == null || userData == undefined || userData == '') {} else {
        GameApp.dataManager.userData = JSON.parse(userData);
        //console.log(GameApp.dataManager.userData);
      }

      GameApp.dataManager.normalizePlayerName();
      this.showSplashLogin();
    }.bind(this));
  },
  showSplashLogin: function showSplashLogin() {
    this.splashUI.active = true;
    this.setSplashLoginStatus("Continue with your Google account");
    this.createSplashGoogleLoginButton();
  },
  createSplashGoogleLoginButton: function createSplashGoogleLoginButton() {
    var oldBtn = this.splashUI.getChildByName("GoogleLoginBtn");
    if (oldBtn) {
      oldBtn.active = true;
      return;
    }
    var btnNode = new cc.Node("GoogleLoginBtn");
    btnNode.width = 360;
    btnNode.height = 68;
    btnNode.setPosition(0, -150);
    btnNode.color = cc.Color.WHITE;
    this.splashUI.addChild(btnNode);
    var shadowNode = new cc.Node("Shadow");
    shadowNode.width = 360;
    shadowNode.height = 68;
    shadowNode.setPosition(0, -5);
    shadowNode.opacity = 70;
    btnNode.addChild(shadowNode);
    var shadow = shadowNode.addComponent(cc.Graphics);
    shadow.fillColor = new cc.Color(0, 0, 0, 255);
    shadow.roundRect(-180, -34, 360, 68, 8);
    shadow.fill();
    var bgNode = new cc.Node("Background");
    bgNode.width = 360;
    bgNode.height = 68;
    btnNode.addChild(bgNode);
    var bg = bgNode.addComponent(cc.Graphics);
    bg.fillColor = cc.Color.WHITE;
    bg.strokeColor = new cc.Color(218, 220, 224, 255);
    bg.lineWidth = 1;
    bg.roundRect(-180, -34, 360, 68, 8);
    bg.fill();
    bg.stroke();
    var googleMark = new cc.Node("GoogleMark");
    googleMark.width = 40;
    googleMark.height = 40;
    googleMark.setPosition(-132, 0);
    btnNode.addChild(googleMark);
    var mark = googleMark.addComponent(cc.Graphics);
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
    var dividerNode = new cc.Node("Divider");
    dividerNode.width = 1;
    dividerNode.height = 36;
    dividerNode.setPosition(-92, 0);
    btnNode.addChild(dividerNode);
    var divider = dividerNode.addComponent(cc.Graphics);
    divider.strokeColor = new cc.Color(232, 234, 237, 255);
    divider.lineWidth = 1;
    divider.moveTo(0, -18);
    divider.lineTo(0, 18);
    divider.stroke();
    var labelNode = new cc.Node("Label");
    labelNode.width = 245;
    labelNode.height = 40;
    labelNode.setPosition(35, 0);
    btnNode.addChild(labelNode);
    var label = labelNode.addComponent(cc.Label);
    label.string = "Sign in with Google";
    label.fontSize = 24;
    label.lineHeight = 40;
    label.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
    label.verticalAlign = cc.Label.VerticalAlign.CENTER;
    labelNode.color = new cc.Color(32, 33, 36, 255);
    var button = btnNode.addComponent(cc.Button);
    button.transition = cc.Button.Transition.SCALE;
    button.zoomScale = 0.98;
    button.duration = 0.06;
    btnNode.on("click", this.onSplashGoogleLoginClick, this);
    btnNode.opacity = 0;
    btnNode.setScale(0.96);
    btnNode.runAction(cc.spawn(cc.fadeIn(0.25), cc.scaleTo(0.25, 1).easing(cc.easeBackOut())));
  },
  setSplashLoginStatus: function setSplashLoginStatus(text) {
    var statusNode = this.splashUI.getChildByName("LoginStatusLabel");
    if (!statusNode) {
      statusNode = new cc.Node("LoginStatusLabel");
      statusNode.width = 520;
      statusNode.height = 30;
      statusNode.setPosition(0, -208);
      this.splashUI.addChild(statusNode);
      var label = statusNode.addComponent(cc.Label);
      label.fontSize = 18;
      label.lineHeight = 28;
      label.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
      label.verticalAlign = cc.Label.VerticalAlign.CENTER;
      statusNode.opacity = 210;
      statusNode.color = new cc.Color(245, 247, 250, 255);
    }
    statusNode.getComponent(cc.Label).string = text;
  },
  onSplashGoogleLoginClick: function onSplashGoogleLoginClick() {
    var _this = this;
    GameApp.audioManager.playEffect('click');
    var btnNode = this.splashUI.getChildByName("GoogleLoginBtn");
    if (btnNode) {
      btnNode.getComponent(cc.Button).interactable = false;
      btnNode.stopAllActions();
      btnNode.scale = 1;
      btnNode.opacity = 210;
    }
    this.setSplashLoginStatus("Signing in...");
    GameApp.googleLoginManager.signIn(function (result) {
      GameApp.httpManager.googleLogin(result.idToken, function (userData) {
        cc.sys.localStorage.setItem("EatChicken_IsGoogleLogin", "true");
        _this.applyGoogleUserData(userData);
        _this.setSplashLoginStatus("Login successful");
        _this.scheduleOnce(function () {
          _this.enterLoginUI();
        }, 0.5);
      }, function (error) {
        _this.onSplashGoogleLoginFailed("Login failed: " + error);
      });
    }, function (error) {
      _this.onSplashGoogleLoginFailed("Google login failed: " + error);
    });
  },
  onSplashGoogleLoginFailed: function onSplashGoogleLoginFailed(message) {
    var btnNode = this.splashUI.getChildByName("GoogleLoginBtn");
    if (btnNode) {
      btnNode.getComponent(cc.Button).interactable = true;
      btnNode.opacity = 255;
      btnNode.runAction(cc.scaleTo(0.12, 1));
    }
    this.setSplashLoginStatus(message);
    this.showToast(message);
  },
  applyGoogleUserData: function applyGoogleUserData(userData) {
    if (!userData) return;
    if (userData.name) {
      GameApp.dataManager.setPlayerName(userData.name);
    }
    if (userData.coin_num !== undefined) {
      GameApp.dataManager.userData.coinNum = userData.coin_num;
      GameApp.dataManager.save();
    }
  },
  enterLoginUI: function enterLoginUI() {
    this.splashUI.active = false;
    this.showUI("LoginUI");
  },
  /**
   *
   * @param cbProgress        加载中的回调
   * @param cbComplete        加载完成的回调
   */
  loadAll: function loadAll(cbProgress, cbComplete) {
    var paths = [];
    var ii = 0;
    //加载预制体配置路径文件;
    for (var name in PREFAB_PATH) {
      paths.push(PREFAB_PATH[name]);
      ii++;
    }
    var prefabCount = ii;
    var jj = 0;
    //加载JSON配置文件;
    for (var name2 in JSON_PATH) {
      paths.push(JSON_PATH[name2]);
      jj++;
    }
    var jsonCount = jj;
    cc.loader.loadResArray(paths, function (completedCount, totalCount) {
      // console.log(completedCount + '/' + totalCount)
      cbProgress(completedCount, totalCount);
    }, function (err, prefabs) {
      var names = Object.keys(PREFAB_PATH);
      //for (let i in prefabs) {
      for (var i = 0; i < prefabCount; i++) {
        this._Prefabs[names[i]] = prefabs[i];
      }
      var names2 = Object.keys(JSON_PATH);
      //for (let i in prefabs) {
      for (var j = 0; j < jsonCount; j++) {
        this._Jsons[names2[j]] = prefabs[prefabCount + j].json[names2[j]];
        GameApp.dataManager.jsonData[names2[j]] = this._Jsons[names2[j]];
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
  load: function load(name, cb) {
    cc.loader.loadRes(PREFAB_PATH[name], function (err, prefab) {
      if (err) {
        cc.error(err.message || err);
        return;
      }
      this._Prefabs[name] = prefab;
      cb && cb(name);
    }.bind(this));
  },
  showGameObject: function showGameObject(name, cb, parentNode) {
    if (!this._Prefabs[name]) {
      this.load(name, function () {
        this.showGameObject(name, cb);
      }.bind(this));
      return;
    }
    var node = cc.instantiate(this._Prefabs[name]);
    parentNode && parentNode.addChild(node);
    cb && cb(node);
  },
  showGame: function showGame(name, cb) {
    //未加载
    if (this._curGameName == name) {
      console.log("---showGame.repeat----");
      //允许刷新Game
      // return;
    }

    if (!this._Prefabs[name]) {
      this.load(name, function () {
        this.showGame(name, cb);
      }.bind(this));
      return;
    }
    var node = cc.instantiate(this._Prefabs[name]);
    this.gameRoot.addChild(node);
    this._curGameName = name;
    cb && cb(node);
  },
  showUI: function showUI(name, cb) {
    console.log('showUI');
    //未加载
    if (this._curName == name) {
      console.log("---showUI.repeat----");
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
    this.clearGames();
    //特殊处理的UI
    // for (let i = this.popupRoot.children.length - 1; i >= 0; i--) {
    //     if (this.popupRoot.children[i]._tag !== 10086) {
    //         this.popupRoot.children[i].destroy();
    //     }
    // }
    this.uiRoot.children.forEach(function (eachUI) {
      eachUI.runAction(cc.sequence(cc.fadeOut(0.1), cc.callFunc(function () {
        eachUI.destroy();
      })));
    });
    this.clearPopups();
    var node = cc.instantiate(this._Prefabs[name]);
    node.opacity = 0;
    this.uiRoot.addChild(node);
    node.runAction(cc.fadeIn(0.3));
    this._curName = name;
    cb && cb(node);
  },
  getUI: function getUI(name) {
    return this.uiRoot.getChildByName(name);
  },
  popUI: function popUI() {
    var uis = this.uiRoot.children;
    if (uis.length > 0) {
      uis[uis.length - 1].destroy();
    }
  },
  isInMapSight: function isInMapSight(_target) {
    var cameraWidth = this.mapCamera.node.width / 0.9;
    var cameraHeight = this.mapCamera.node.height / 0.9;
    var thePos = this.mapCamera.getWorldToScreenPoint(_target.convertToWorldSpaceAR(cc.v2(0, 0)));
    if (thePos.x < 0 || thePos.x > cameraWidth || thePos.y < 0 || thePos.y > cameraHeight) {
      return false;
    }
    return true;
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
  showPopup: function showPopup(name, cb, clean) {
    if (clean === void 0) {
      clean = true;
    }
    if (this._curPopupName == name) {
      console.log("---showPopup.repeat----");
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
      this.clearPopups();
    }
    //已加载
    var node = cc.instantiate(this._Prefabs[name]);
    // node.opacity = 0
    node.children[0].scaleX = 0;
    node.children[0].scaleY = 0;
    this.popupRoot.addChild(node);
    node.children[0].runAction(cc.scaleTo(0.5, 1).easing(cc.easeBounceOut(2)));
    this._curPopupName = name;
    cb && cb(node);
  },
  getPopup: function getPopup(name) {
    return this.popupRoot.getChildByName(name);
  },
  popPopup: function popPopup() {
    var popups = this.popupRoot.children;
    if (popups.length > 0) {
      popups[popups.length - 1].destroy();
    }
  },
  closePopup: function closePopup(name) {
    var _this2 = this;
    var _loop = function _loop() {
      var node = _step.value;
      if (node.name === name) {
        node.runAction(cc.sequence(cc.fadeOut(0.1), cc.callFunc(function () {
          _this2._curPopupName = "";
          node.active = false;
          node.destroy();
        })));
        return "break";
      }
    };
    for (var _iterator = _createForOfIteratorHelperLoose(this.popupRoot.children), _step; !(_step = _iterator()).done;) {
      var _ret = _loop();
      if (_ret === "break") break;
    }
  },
  clearPopups: function clearPopups() {
    console.log('clearPopups');
    var _loop2 = function _loop2() {
      var node = _step2.value;
      node.runAction(cc.sequence(cc.fadeOut(0.1), cc.callFunc(function () {
        node.destroy();
      })));
    };
    for (var _iterator2 = _createForOfIteratorHelperLoose(this.popupRoot.children), _step2; !(_step2 = _iterator2()).done;) {
      _loop2();
    }
    this._curPopupName = "";
    // this.popupRoot.destroyAllChildren();
  },
  getGame: function getGame(name) {
    return this.gameRoot.getChildByName(name);
  },
  clearGames: function clearGames() {
    this.gameRoot.destroyAllChildren();
    this._curGameName = "";
  },
  showToast: function showToast(s, callback, num) {
    if (!this.toastPrefab) return;
    var toast = cc.instantiate(this.toastPrefab);
    if (this.toastRoot.childrenCount > 0) {
      for (var i = this.toastRoot.childrenCount - 1; i >= 0; i--) {
        var moveUp = cc.moveBy(0.1, cc.v2(0, toast.height));
        this.toastRoot.children[i].runAction(moveUp);
      }
    }
    this.toastRoot.addChild(toast);
    toast.getComponent('ToastUI').show(s, callback, num);
  },
  setLoadingMaskVisible: function setLoadingMaskVisible(isShow) {
    if (isShow) {
      this.loadingMask.active = true;
    } else {
      this.loadingMask.active = false;
    }
  },
  //例外
  update: function update(dt) {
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
                    }
                    if (nodeEnv) {
                        __define(__module.exports, __require, __module);
                    }
                    else {
                        __quick_compile_project__.registerModuleFunc(__filename, function () {
                            __define(__module.exports, __require, __module);
                        });
                    }
                })();
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbWFuYWdlclxcVUlNYW5hZ2VyLmpzIl0sIm5hbWVzIjpbIlBSRUZBQl9QQVRIIiwicmVxdWlyZSIsIkpTT05fUEFUSCIsIndpbmRvdyIsImNvbk1hZyIsImNjIiwiQ2xhc3MiLCJDb21wb25lbnQiLCJwcm9wZXJ0aWVzIiwiZ2FtZVJvb3QiLCJOb2RlIiwidWlSb290IiwicG9wdXBSb290IiwidG9hc3RSb290IiwidG9hc3RQcmVmYWIiLCJQcmVmYWIiLCJsb2FkaW5nTWFzayIsImxvYWRpbmdQcm9ncmVzcyIsIlByb2dyZXNzQmFyIiwic3BsYXNoVUkiLCJfUHJlZmFicyIsIl9Kc29ucyIsIm1hcENhbWVyYSIsIkNhbWVyYSIsIm1pcG1hcENhbWVyYSIsIm5vcm1hbFNraW5EYXRhIiwic3AiLCJTa2VsZXRvbkRhdGEiLCJhZHZhbmNlU2tpbkRhdGFHcm91cCIsImJveFNraW5EYXRhR3JvdXAiLCJjb21tb25BdGxhcyIsIlNwcml0ZUF0bGFzIiwiZ3VuU2tpbkRhdGFHcm91cCIsIm9uTG9hZCIsIkdhbWVBcHAiLCJ1aU1hbmFnZXIiLCJub2RlIiwiZGVzdHJveSIsImdhbWUiLCJhZGRQZXJzaXN0Um9vdE5vZGUiLCJkaXJlY3RvciIsImdldENvbGxpc2lvbk1hbmFnZXIiLCJlbmFibGVkIiwiZW5hYmxlZERyYXdCb3VuZGluZ0JveCIsImVuYWJsZWREZWJ1Z0RyYXciLCJtYW5hZ2VyIiwiZ2V0UGh5c2ljc01hbmFnZXIiLCJkZWJ1Z0RyYXdGbGFncyIsIlBoeXNpY3NNYW5hZ2VyIiwiRHJhd0JpdHMiLCJlX2FhYmJCaXQiLCJlX3BhaXJCaXQiLCJlX2NlbnRlck9mTWFzc0JpdCIsImVfam9pbnRCaXQiLCJlX3NoYXBlQml0IiwiZnJhbWVTaXplIiwidmlldyIsImdldEZyYW1lU2l6ZSIsImNhbnZhcyIsIndpZHRoIiwiZGV2aWNlUGl4ZWxSYXRpbyIsImhlaWdodCIsInNldExvYWRpbmdNYXNrVmlzaWJsZSIsInByb2dyZXNzIiwic3RhcnRMb2FkaW5nIiwiY29uc29sZSIsImxvZyIsImFjdGl2ZSIsImxvYWRBbGwiLCJjb21wbGV0ZWRDb3VudCIsInRvdGFsQ291bnQiLCJwZXIiLCJpc05hTiIsImJpbmQiLCJ1c2VyRGF0YSIsInN5cyIsImxvY2FsU3RvcmFnZSIsImdldEl0ZW0iLCJ1bmRlZmluZWQiLCJkYXRhTWFuYWdlciIsIkpTT04iLCJwYXJzZSIsIm5vcm1hbGl6ZVBsYXllck5hbWUiLCJzaG93U3BsYXNoTG9naW4iLCJzZXRTcGxhc2hMb2dpblN0YXR1cyIsImNyZWF0ZVNwbGFzaEdvb2dsZUxvZ2luQnV0dG9uIiwib2xkQnRuIiwiZ2V0Q2hpbGRCeU5hbWUiLCJidG5Ob2RlIiwic2V0UG9zaXRpb24iLCJjb2xvciIsIkNvbG9yIiwiV0hJVEUiLCJhZGRDaGlsZCIsInNoYWRvd05vZGUiLCJvcGFjaXR5Iiwic2hhZG93IiwiYWRkQ29tcG9uZW50IiwiR3JhcGhpY3MiLCJmaWxsQ29sb3IiLCJyb3VuZFJlY3QiLCJmaWxsIiwiYmdOb2RlIiwiYmciLCJzdHJva2VDb2xvciIsImxpbmVXaWR0aCIsInN0cm9rZSIsImdvb2dsZU1hcmsiLCJtYXJrIiwibGluZUNhcCIsIkxpbmVDYXAiLCJST1VORCIsImFyYyIsIk1hdGgiLCJQSSIsIm1vdmVUbyIsImxpbmVUbyIsImRpdmlkZXJOb2RlIiwiZGl2aWRlciIsImxhYmVsTm9kZSIsImxhYmVsIiwiTGFiZWwiLCJzdHJpbmciLCJmb250U2l6ZSIsImxpbmVIZWlnaHQiLCJob3Jpem9udGFsQWxpZ24iLCJIb3Jpem9udGFsQWxpZ24iLCJDRU5URVIiLCJ2ZXJ0aWNhbEFsaWduIiwiVmVydGljYWxBbGlnbiIsImJ1dHRvbiIsIkJ1dHRvbiIsInRyYW5zaXRpb24iLCJUcmFuc2l0aW9uIiwiU0NBTEUiLCJ6b29tU2NhbGUiLCJkdXJhdGlvbiIsIm9uIiwib25TcGxhc2hHb29nbGVMb2dpbkNsaWNrIiwic2V0U2NhbGUiLCJydW5BY3Rpb24iLCJzcGF3biIsImZhZGVJbiIsInNjYWxlVG8iLCJlYXNpbmciLCJlYXNlQmFja091dCIsInRleHQiLCJzdGF0dXNOb2RlIiwiZ2V0Q29tcG9uZW50IiwiX3RoaXMiLCJhdWRpb01hbmFnZXIiLCJwbGF5RWZmZWN0IiwiaW50ZXJhY3RhYmxlIiwic3RvcEFsbEFjdGlvbnMiLCJzY2FsZSIsImdvb2dsZUxvZ2luTWFuYWdlciIsInNpZ25JbiIsInJlc3VsdCIsImh0dHBNYW5hZ2VyIiwiZ29vZ2xlTG9naW4iLCJpZFRva2VuIiwic2V0SXRlbSIsImFwcGx5R29vZ2xlVXNlckRhdGEiLCJzY2hlZHVsZU9uY2UiLCJlbnRlckxvZ2luVUkiLCJlcnJvciIsIm9uU3BsYXNoR29vZ2xlTG9naW5GYWlsZWQiLCJtZXNzYWdlIiwic2hvd1RvYXN0IiwibmFtZSIsInNldFBsYXllck5hbWUiLCJjb2luX251bSIsImNvaW5OdW0iLCJzYXZlIiwic2hvd1VJIiwiY2JQcm9ncmVzcyIsImNiQ29tcGxldGUiLCJwYXRocyIsImlpIiwicHVzaCIsInByZWZhYkNvdW50IiwiamoiLCJuYW1lMiIsImpzb25Db3VudCIsImxvYWRlciIsImxvYWRSZXNBcnJheSIsImVyciIsInByZWZhYnMiLCJuYW1lcyIsIk9iamVjdCIsImtleXMiLCJpIiwibmFtZXMyIiwiaiIsImpzb24iLCJqc29uRGF0YSIsImxvYWQiLCJjYiIsImxvYWRSZXMiLCJwcmVmYWIiLCJzaG93R2FtZU9iamVjdCIsInBhcmVudE5vZGUiLCJpbnN0YW50aWF0ZSIsInNob3dHYW1lIiwiX2N1ckdhbWVOYW1lIiwiX2N1ck5hbWUiLCJjbGVhckdhbWVzIiwiY2hpbGRyZW4iLCJmb3JFYWNoIiwiZWFjaFVJIiwic2VxdWVuY2UiLCJmYWRlT3V0IiwiY2FsbEZ1bmMiLCJjbGVhclBvcHVwcyIsImdldFVJIiwicG9wVUkiLCJ1aXMiLCJsZW5ndGgiLCJpc0luTWFwU2lnaHQiLCJfdGFyZ2V0IiwiY2FtZXJhV2lkdGgiLCJjYW1lcmFIZWlnaHQiLCJ0aGVQb3MiLCJnZXRXb3JsZFRvU2NyZWVuUG9pbnQiLCJjb252ZXJ0VG9Xb3JsZFNwYWNlQVIiLCJ2MiIsIngiLCJ5Iiwic2hvd1BvcHVwIiwiY2xlYW4iLCJfY3VyUG9wdXBOYW1lIiwic2NhbGVYIiwic2NhbGVZIiwiZWFzZUJvdW5jZU91dCIsImdldFBvcHVwIiwicG9wUG9wdXAiLCJwb3B1cHMiLCJjbG9zZVBvcHVwIiwiX3RoaXMyIiwiX2xvb3AiLCJfc3RlcCIsInZhbHVlIiwiX2l0ZXJhdG9yIiwiX2NyZWF0ZUZvck9mSXRlcmF0b3JIZWxwZXJMb29zZSIsImRvbmUiLCJfcmV0IiwiX2xvb3AyIiwiX3N0ZXAyIiwiX2l0ZXJhdG9yMiIsImdldEdhbWUiLCJkZXN0cm95QWxsQ2hpbGRyZW4iLCJzIiwiY2FsbGJhY2siLCJudW0iLCJ0b2FzdCIsImNoaWxkcmVuQ291bnQiLCJtb3ZlVXAiLCJtb3ZlQnkiLCJzaG93IiwiaXNTaG93IiwidXBkYXRlIiwiZHQiLCJnbG9iYWxEYXRhIiwib25MaW5lVGltZSIsInJlY29yZFN0YXRlIiwiUmVjb3JkU3RhdGUiLCJSRUFEWSIsInJlY29yZFRpbWVyIiwiUkVDT1JEIiwiUEFVU0UiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsSUFBTUEsV0FBVyxHQUFHQyxPQUFPLENBQUMsWUFBWSxDQUFDO0FBQ3pDLElBQU1DLFNBQVMsR0FBR0QsT0FBTyxDQUFDLFVBQVUsQ0FBQztBQUNyQ0UsTUFBTSxDQUFDQyxNQUFNLEdBQUdELE1BQU0sQ0FBQ0MsTUFBTSxJQUFJSCxPQUFPLENBQUMsZUFBZSxDQUFDO0FBRXpESSxFQUFFLENBQUNDLEtBQUssQ0FBQztFQUNMLFdBQVNELEVBQUUsQ0FBQ0UsU0FBUztFQUVyQkMsVUFBVSxFQUFFO0lBQ1JDLFFBQVEsRUFBRUosRUFBRSxDQUFDSyxJQUFJO0lBQ2pCQyxNQUFNLEVBQUVOLEVBQUUsQ0FBQ0ssSUFBSTtJQUNmRSxTQUFTLEVBQUVQLEVBQUUsQ0FBQ0ssSUFBSTtJQUNsQkcsU0FBUyxFQUFFUixFQUFFLENBQUNLLElBQUk7SUFDbEJJLFdBQVcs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dUwsVUFBVSxDQUFDSyxXQUFXLEdBQUcsQ0FBQztRQUM5QztNQUNKLEtBQUtGLFdBQVcsQ0FBQ0csTUFBTTtRQUNuQjFPLE9BQU8sQ0FBQzZDLFdBQVcsQ0FBQ3VMLFVBQVUsQ0FBQ0ssV0FBVyxJQUFJTixFQUFFO1FBQ2hEO01BQ0osS0FBS0ksV0FBVyxDQUFDSSxLQUFLO1FBQ2xCO0lBQU07RUFFbEI7QUFFSixDQUFDLENBQUMiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImNvbnN0IFBSRUZBQl9QQVRIID0gcmVxdWlyZSgnUHJlZmFiUGF0aCcpO1xyXG5jb25zdCBKU09OX1BBVEggPSByZXF1aXJlKCdKc29uUGF0aCcpO1xyXG53aW5kb3cuY29uTWFnID0gd2luZG93LmNvbk1hZyB8fCByZXF1aXJlKFwiQ29uZmlnTWFuYWdlclwiKTtcclxuXHJcbmNjLkNsYXNzKHtcclxuICAgIGV4dGVuZHM6IGNjLkNvbXBvbmVudCxcclxuXHJcbiAgICBwcm9wZXJ0aWVzOiB7XHJcbiAgICAgICAgZ2FtZVJvb3Q6IGNjLk5vZGUsXHJcbiAgICAgICAgdWlSb290OiBjYy5Ob2RlLFxyXG4gICAgICAgIHBvcHVwUm9vdDogY2MuTm9kZSxcclxuICAgICAgICB0b2FzdFJvb3Q6IGNjLk5vZGUsXHJcbiAgICAgICAgdG9hc3RQcmVmYWI6IGNjLlByZWZhYixcclxuICAgICAgICBsb2FkaW5nTWFzazogY2MuTm9kZSxcclxuICAgICAgICBsb2FkaW5nUHJvZ3Jlc3M6IGNjLlByb2dyZXNzQmFyLFxyXG4gICAgICAgIHNwbGFzaFVJOiBjYy5Ob2RlLFxyXG4gICAgICAgIF9QcmVmYWJzOiB7XHJcbiAgICAgICAgICAgIGRlZmF1bHQ6IHt9LFxyXG4gICAgICAgIH0sXHJcbiAgICAgICAgX0pzb25zOiB7XHJcbiAgICAgICAgICAgIGRlZmF1bHQ6IHt9LFxyXG4gICAgICAgIH0sXHJcblxyXG4gICAgICAgIG1hcENhbWVyYTogY2MuQ2FtZXJhLFxyXG4gICAgICAgIG1pcG1hcENhbWVyYTogY2MuQ2FtZXJhLFxyXG4gICAgICAgIG5vcm1hbFNraW5EYXRhOiBzcC5Ta2VsZXRvbkRhdGEsXHJcbiAgICAgICAgYWR2YW5jZVNraW5EYXRhR3JvdXA6IFtzcC5Ta2VsZXRvbkRhdGFdLFxyXG4gICAgICAgIGJveFNraW5EYXRhR3JvdXA6IFtzcC5Ta2VsZXRvbkRhdGFdLFxyXG4gICAgICAgIGNvbW1vbkF0bGFzOiBjYy5TcHJpdGVBdGxhcyxcclxuICAgICAgICBndW5Ta2luRGF0YUdyb3VwOiBbc3AuU2tlbGV0b25EYXRhXVxyXG4gICAgfSxcclxuXHJcbiAgICBvbkxvYWQoKSB7XHJcbiAgICAgICAgaWYgKEdhbWVBcHAudWlNYW5hZ2VyICE9PSBudWxsKSB7XHJcbiAgICAgICAgICAgIHJldHVybiB0aGlzLm5vZGUuZGVzdHJveSgpO1xyXG4gICAgICAgIH1cclxuICAgICAgICBHYW1lQXBwLnVpTWFuYWdlciA9IHRoaXM7XHJcbiAgICAgICAgY2MuZ2FtZS5hZGRQZXJzaXN0Um9vdE5vZGUodGhpcy5ub2RlKTtcclxuXHJcbiAgICAgICAgY2MuZGlyZWN0b3IuZ2V0Q29sbGlzaW9uTWFuYWdlcigpLmVuYWJsZWQgPSB0cnVlO1xyXG4gICAgICAgIGNjLmRpcmVjdG9yLmdldENvbGxpc2lvbk1hbmFnZXIoKS5lbmFibGVkRHJhd0JvdW5kaW5nQm94ID0gdHJ1ZTtcclxuICAgICAgICBjYy5kaXJlY3Rvci5nZXRDb2xsaXNpb25NYW5hZ2VyKCkuZW5hYmxlZERlYnVnRHJhdyA9IHRydWU7XHJcbiAgICAgICAgdmFyIG1hbmFnZXIgPSBjYy5kaXJlY3Rvci5nZXRQaHlzaWNzTWFuYWdlcigpO1xyXG4gICAgICAgIG1hbmFnZXIuZW5hYmxlZCA9IHRydWU7XHJcbiAgICAgICAgbWFuYWdlci5kZWJ1Z0RyYXdGbGFncyA9IGNjLlBoeXNpY3NNYW5hZ2VyLkRyYXdCaXRzLmVfYWFiYkJpdCB8XHJcbiAgICAgICAgICAgIGNjLlBoeXNpY3NNYW5hZ2VyLkRyYXdCaXRzLmVfcGFpckJpdCB8XHJcbiAgICAgICAgICAgIGNjLlBoeXNpY3NNYW5hZ2VyLkRyYXdCaXRzLmVfY2VudGVyT2ZNYXNzQml0IHxcclxuICAgICAgICAgICAgY2MuUGh5c2ljc01hbmFnZXIuRHJhd0JpdHMuZV9qb2ludEJpdCB8XHJcbiAgICAgICAgICAgIGNjLlBoeXNpY3NNYW5hZ2VyLkRyYXdCaXRzLmVfc2hhcGVCaXQ7XHJcbiAgICAgICAgbGV0IGZyYW1lU2l6ZSA9IGNjLnZpZXcuZ2V0RnJhbWVTaXplKCk7XHJcbiAgICAgICAgdmFyIGNhbnZhcyA9IGNjLmdhbWUuY2FudmFzO1xyXG4gICAgICAgIGNhbnZhcy53aWR0aCA9IGZyYW1lU2l6ZS53aWR0aCAqIHdpbmRvdy5kZXZpY2VQaXhlbFJhdGlvO1xyXG4gICAgICAgIGNhbnZhcy5oZWlnaHQgPSBmcmFtZVNpemUuaGVpZ2h0ICogd2luZG93LmRldmljZVBpeGVsUmF0aW87XHJcblxyXG4gICAgICAgIHRoaXMuc2V0TG9hZGluZ01hc2tWaXNpYmxlKGZhbHNlKTtcclxuICAgICAgICB0aGlzLmxvYWRpbmdQcm9ncmVzcy5wcm9ncmVzcyA9IDA7XHJcbiAgICAgICAgLy/lvIDlp4vliqDovb07XHJcbiAgICAgICAgdGhpcy5zdGFydExvYWRpbmcoKTtcclxuXHJcbiAgICAgICAgLy8gd2luZG93LmNvbk1hZy5sb2FkQWxsQ29uZmlnKCgpID0+IHtcclxuICAgICAgICAvLyAgICAgbGV0IGFsbCA9IHdpbmRvdy5jb25NYWcuZ2V0QWxsQ29uZmlnKClcclxuICAgICAgICAvLyAgICAgLy8gY29uc29sZS5sb2coXCLov5nmmK/or7vlj5bnmoTmlbDmja5cIilcclxuICAgICAgICAvLyAgICAgLy8gY29uc29sZS5sb2coYWxsW1wiQ29uZmlnXCJdKVxyXG4gICAgICAgIC8vICAgICB2YXIgc2tpbkpzb24gPSBhbGxbXCJTa2luXCJdXHJcbiAgICAgICAgLy8gICAgIGNvbnNvbGUubG9nKHNraW5Kc29uLmpzb25bJ3NraW5zJ10pXHJcbiAgICAgICAgLy8gfSlcclxuXHJcbiAgICB9LFxyXG5cclxuICAgIHN0YXJ0TG9hZGluZzogZnVuY3Rpb24gKCkge1xyXG4gICAgICAgIGNvbnNvbGUubG9nKCflvIDlp4vliqDovb0nKTtcclxuICAgICAgICB0aGlzLmxvYWRpbmdQcm9ncmVzcy5ub2RlLmFjdGl2ZSA9IHRydWU7XHJcbiAgICAgICAgdGhpcy5sb2FkQWxsKGZ1bmN0aW9uIChjb21wbGV0ZWRDb3VudCwgdG90YWxDb3VudCkge1xyXG4gICAgICAgICAgICBsZXQgcGVyID0gY29tcGxldGVkQ291bnQgLyB0b3RhbENvdW50O1xyXG4gICAgICAgICAgICBpZiAocGVyICYmICFpc05hTihwZXIpKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmxvYWRpbmdQcm9ncmVzcy5wcm9ncmVzcyA9IHBlclxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfS5iaW5kKHRoaXMpLCBmdW5jdGlvbiAoKSB7XHJcbiAgICAgICAgICAgIHRoaXMubG9hZGluZ1Byb2dyZXNzLm5vZGUuYWN0aXZlID0gZmFsc2U7XHJcbiAgICAgICAgICAgIHRoaXMuc3BsYXNoVUkuYWN0aXZlID0gZmFsc2U7XHJcbiAgICAgICAgICAgIC8v6K+75Y+W55So5oi35L+h5oGvO1xyXG4gICAgICAgICAgICBsZXQgdXNlckRhdGEgPSBjYy5zeXMubG9jYWxTdG9yYWdlLmdldEl0ZW0oXCJFYXRDaGlja2VuX1VzZXJEYXRhXCIpO1xyXG4gICAgICAgICAgICBpZiAodXNlckRhdGEgPT0gbnVsbCB8fCB1c2VyRGF0YSA9PSB1bmRlZmluZWQgfHwgdXNlckRhdGEgPT0gJycpIHtcclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIEdhbWVBcHAuZGF0YU1hbmFnZXIudXNlckRhdGEgPSBKU09OLnBhcnNlKHVzZXJEYXRhKTtcclxuICAgICAgICAgICAgICAgIC8vY29uc29sZS5sb2coR2FtZUFwcC5kYXRhTWFuYWdlci51c2VyRGF0YSk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgR2FtZUFwcC5kYXRhTWFuYWdlci5ub3JtYWxpemVQbGF5ZXJOYW1lKCk7XHJcbiAgICAgICAgICAgIHRoaXMuc2hvd1NwbGFzaExvZ2luKClcclxuICAgICAgICB9LmJpbmQodGhpcykpXHJcbiAgICB9LFxyXG5cclxuICAgIHNob3dTcGxhc2hMb2dpbigpIHtcclxuICAgICAgICB0aGlzLnNwbGFzaFVJLmFjdGl2ZSA9IHRydWU7XHJcbiAgICAgICAgdGhpcy5zZXRTcGxhc2hMb2dpblN0YXR1cyhcIkNvbnRpbnVlIHdpdGggeW91ciBHb29nbGUgYWNjb3VudFwiKTtcclxuICAgICAgICB0aGlzLmNyZWF0ZVNwbGFzaEdvb2dsZUxvZ2luQnV0dG9uKCk7XHJcbiAgICB9LFxyXG5cclxuICAgIGNyZWF0ZVNwbGFzaEdvb2dsZUxvZ2luQnV0dG9uKCkge1xyXG4gICAgICAgIGxldCBvbGRCdG4gPSB0aGlzLnNwbGFzaFVJLmdldENoaWxkQnlOYW1lKFwiR29vZ2xlTG9naW5CdG5cIik7XHJcbiAgICAgICAgaWYgKG9sZEJ0bikge1xyXG4gICAgICAgICAgICBvbGRCdG4uYWN0aXZlID0gdHJ1ZTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgbGV0IGJ0bk5vZGUgPSBuZXcgY2MuTm9kZShcIkdvb2dsZUxvZ2luQnRuXCIpO1xyXG4gICAgICAgIGJ0bk5vZGUud2lkdGggPSAzNjA7XHJcbiAgICAgICAgYnRuTm9kZS5oZWlnaHQgPSA2ODtcclxuICAgICAgICBidG5Ob2RlLnNldFBvc2l0aW9uKDAsIC0xNTApO1xyXG4gICAgICAgIGJ0bk5vZGUuY29sb3IgPSBjYy5Db2xvci5XSElURTtcclxuICAgICAgICB0aGlzLnNwbGFzaFVJLmFkZENoaWxkKGJ0bk5vZGUpO1xyXG5cclxuICAgICAgICBsZXQgc2hhZG93Tm9kZSA9IG5ldyBjYy5Ob2RlKFwiU2hhZG93XCIpO1xyXG4gICAgICAgIHNoYWRvd05vZGUud2lkdGggPSAzNjA7XHJcbiAgICAgICAgc2hhZG93Tm9kZS5oZWlnaHQgPSA2ODtcclxuICAgICAgICBzaGFkb3dOb2RlLnNldFBvc2l0aW9uKDAsIC01KTtcclxuICAgICAgICBzaGFkb3dOb2RlLm9wYWNpdHkgPSA3MDtcclxuICAgICAgICBidG5Ob2RlLmFkZENoaWxkKHNoYWRvd05vZGUpO1xyXG5cclxuICAgICAgICBsZXQgc2hhZG93ID0gc2hhZG93Tm9kZS5hZGRDb21wb25lbnQoY2MuR3JhcGhpY3MpO1xyXG4gICAgICAgIHNoYWRvdy5maWxsQ29sb3IgPSBuZXcgY2MuQ29sb3IoMCwgMCwgMCwgMjU1KTtcclxuICAgICAgICBzaGFkb3cucm91bmRSZWN0KC0xODAsIC0zNCwgMzYwLCA2OCwgOCk7XHJcbiAgICAgICAgc2hhZG93LmZpbGwoKTtcclxuXHJcbiAgICAgICAgbGV0IGJnTm9kZSA9IG5ldyBjYy5Ob2RlKFwiQmFja2dyb3VuZFwiKTtcclxuICAgICAgICBiZ05vZGUud2lkdGggPSAzNjA7XHJcbiAgICAgICAgYmdOb2RlLmhlaWdodCA9IDY4O1xyXG4gICAgICAgIGJ0bk5vZGUuYWRkQ2hpbGQoYmdOb2RlKTtcclxuXHJcbiAgICAgICAgbGV0IGJnID0gYmdOb2RlLmFkZENvbXBvbmVudChjYy5HcmFwaGljcyk7XHJcbiAgICAgICAgYmcuZmlsbENvbG9yID0gY2MuQ29sb3IuV0hJVEU7XHJcbiAgICAgICAgYmcuc3Ryb2tlQ29sb3IgPSBuZXcgY2MuQ29sb3IoMjE4LCAyMjAsIDIyNCwgMjU1KTtcclxuICAgICAgICBiZy5saW5lV2lkdGggPSAxO1xyXG4gICAgICAgIGJnLnJvdW5kUmVjdCgtMTgwLCAtMzQsIDM2MCwgNjgsIDgpO1xyXG4gICAgICAgIGJnLmZpbGwoKTtcclxuICAgICAgICBiZy5zdHJva2UoKTtcclxuXHJcbiAgICAgICAgbGV0IGdvb2dsZU1hcmsgPSBuZXcgY2MuTm9kZShcIkdvb2dsZU1hcmtcIik7XHJcbiAgICAgICAgZ29vZ2xlTWFyay53aWR0aCA9IDQwO1xyXG4gICAgICAgIGdvb2dsZU1hcmsuaGVpZ2h0ID0gNDA7XHJcbiAgICAgICAgZ29vZ2xlTWFyay5zZXRQb3NpdGlvbigtMTMyLCAwKTtcclxuICAgICAgICBidG5Ob2RlLmFkZENoaWxkKGdvb2dsZU1hcmspO1xyXG5cclxuICAgICAgICBsZXQgbWFyayA9IGdvb2dsZU1hcmsuYWRkQ29tcG9uZW50KGNjLkdyYXBoaWNzKTtcclxuICAgICAgICBtYXJrLmxpbmVDYXAgPSBjYy5HcmFwaGljcy5MaW5lQ2FwLlJPVU5EO1xyXG4gICAgICAgIG1hcmsubGluZVdpZHRoID0gNTtcclxuICAgICAgICBtYXJrLnN0cm9rZUNvbG9yID0gbmV3IGNjLkNvbG9yKDY2LCAxMzMsIDI0NCwgMjU1KTtcclxuICAgICAgICBtYXJrLmFyYygwLCAwLCAxMywgLU1hdGguUEkgLyA1LCBNYXRoLlBJIC8gMywgZmFsc2UpO1xyXG4gICAgICAgIG1hcmsuc3Ryb2tlKCk7XHJcbiAgICAgICAgbWFyay5zdHJva2VDb2xvciA9IG5ldyBjYy5Db2xvcig1MiwgMTY4LCA4MywgMjU1KTtcclxuICAgICAgICBtYXJrLmFyYygwLCAwLCAxMywgTWF0aC5QSSAvIDMsIE1hdGguUEksIGZhbHNlKTtcclxuICAgICAgICBtYXJrLnN0cm9rZSgpO1xyXG4gICAgICAgIG1hcmsuc3Ryb2tlQ29sb3IgPSBuZXcgY2MuQ29sb3IoMjUxLCAxODgsIDUsIDI1NSk7XHJcbiAgICAgICAgbWFyay5hcmMoMCwgMCwgMTMsIE1hdGguUEksIE1hdGguUEkgKiAxLjI4LCBmYWxzZSk7XHJcbiAgICAgICAgbWFyay5zdHJva2UoKTtcclxuICAgICAgICBtYXJrLnN0cm9rZUNvbG9yID0gbmV3IGNjLkNvbG9yKDIzNCwgNjcsIDUzLCAyNTUpO1xyXG4gICAgICAgIG1hcmsuYXJjKDAsIDAsIDEzLCBNYXRoLlBJICogMS4yOCwgTWF0aC5QSSAqIDEuOCwgZmFsc2UpO1xyXG4gICAgICAgIG1hcmsuc3Ryb2tlKCk7XHJcbiAgICAgICAgbWFyay5zdHJva2VDb2xvciA9IG5ldyBjYy5Db2xvcig2NiwgMTMzLCAyNDQsIDI1NSk7XHJcbiAgICAgICAgbWFyay5tb3ZlVG8oMiwgMCk7XHJcbiAgICAgICAgbWFyay5saW5lVG8oMTUsIDApO1xyXG4gICAgICAgIG1hcmsubGluZVRvKDE1LCAtMSk7XHJcbiAgICAgICAgbWFyay5zdHJva2UoKTtcclxuXHJcbiAgICAgICAgbGV0IGRpdmlkZXJOb2RlID0gbmV3IGNjLk5vZGUoXCJEaXZpZGVyXCIpO1xyXG4gICAgICAgIGRpdmlkZXJOb2RlLndpZHRoID0gMTtcclxuICAgICAgICBkaXZpZGVyTm9kZS5oZWlnaHQgPSAzNjtcclxuICAgICAgICBkaXZpZGVyTm9kZS5zZXRQb3NpdGlvbigtOTIsIDApO1xyXG4gICAgICAgIGJ0bk5vZGUuYWRkQ2hpbGQoZGl2aWRlck5vZGUpO1xyXG5cclxuICAgICAgICBsZXQgZGl2aWRlciA9IGRpdmlkZXJOb2RlLmFkZENvbXBvbmVudChjYy5HcmFwaGljcyk7XHJcbiAgICAgICAgZGl2aWRlci5zdHJva2VDb2xvciA9IG5ldyBjYy5Db2xvcigyMzIsIDIzNCwgMjM3LCAyNTUpO1xyXG4gICAgICAgIGRpdmlkZXIubGluZVdpZHRoID0gMTtcclxuICAgICAgICBkaXZpZGVyLm1vdmVUbygwLCAtMTgpO1xyXG4gICAgICAgIGRpdmlkZXIubGluZVRvKDAsIDE4KTtcclxuICAgICAgICBkaXZpZGVyLnN0cm9rZSgpO1xyXG5cclxuICAgICAgICBsZXQgbGFiZWxOb2RlID0gbmV3IGNjLk5vZGUoXCJMYWJlbFwiKTtcclxuICAgICAgICBsYWJlbE5vZGUud2lkdGggPSAyNDU7XHJcbiAgICAgICAgbGFiZWxOb2RlLmhlaWdodCA9IDQwO1xyXG4gICAgICAgIGxhYmVsTm9kZS5zZXRQb3NpdGlvbigzNSwgMCk7XHJcbiAgICAgICAgYnRuTm9kZS5hZGRDaGlsZChsYWJlbE5vZGUpO1xyXG5cclxuICAgICAgICBsZXQgbGFiZWwgPSBsYWJlbE5vZGUuYWRkQ29tcG9uZW50KGNjLkxhYmVsKTtcclxuICAgICAgICBsYWJlbC5zdHJpbmcgPSBcIlNpZ24gaW4gd2l0aCBHb29nbGVcIjtcclxuICAgICAgICBsYWJlbC5mb250U2l6ZSA9IDI0O1xyXG4gICAgICAgIGxhYmVsLmxpbmVIZWlnaHQgPSA0MDtcclxuICAgICAgICBsYWJlbC5ob3Jpem9udGFsQWxpZ24gPSBjYy5MYWJlbC5Ib3Jpem9udGFsQWxpZ24uQ0VOVEVSO1xyXG4gICAgICAgIGxhYmVsLnZlcnRpY2FsQWxpZ24gPSBjYy5MYWJlbC5WZXJ0aWNhbEFsaWduLkNFTlRFUjtcclxuICAgICAgICBsYWJlbE5vZGUuY29sb3IgPSBuZXcgY2MuQ29sb3IoMzIsIDMzLCAzNiwgMjU1KTtcclxuXHJcbiAgICAgICAgbGV0IGJ1dHRvbiA9IGJ0bk5vZGUuYWRkQ29tcG9uZW50KGNjLkJ1dHRvbik7XHJcbiAgICAgICAgYnV0dG9uLnRyYW5zaXRpb24gPSBjYy5CdXR0b24uVHJhbnNpdGlvbi5TQ0FMRTtcclxuICAgICAgICBidXR0b24uem9vbVNjYWxlID0gMC45ODtcclxuICAgICAgICBidXR0b24uZHVyYXRpb24gPSAwLjA2O1xyXG5cclxuICAgICAgICBidG5Ob2RlLm9uKFwiY2xpY2tcIiwgdGhpcy5vblNwbGFzaEdvb2dsZUxvZ2luQ2xpY2ssIHRoaXMpO1xyXG4gICAgICAgIGJ0bk5vZGUub3BhY2l0eSA9IDA7XHJcbiAgICAgICAgYnRuTm9kZS5zZXRTY2FsZSgwLjk2KTtcclxuICAgICAgICBidG5Ob2RlLnJ1bkFjdGlvbihjYy5zcGF3bihjYy5mYWRlSW4oMC4yNSksIGNjLnNjYWxlVG8oMC4yNSwgMSkuZWFzaW5nKGNjLmVhc2VCYWNrT3V0KCkpKSk7XHJcbiAgICB9LFxyXG5cclxuICAgIHNldFNwbGFzaExvZ2luU3RhdHVzKHRleHQpIHtcclxuICAgICAgICBsZXQgc3RhdHVzTm9kZSA9IHRoaXMuc3BsYXNoVUkuZ2V0Q2hpbGRCeU5hbWUoXCJMb2dpblN0YXR1c0xhYmVsXCIpO1xyXG4gICAgICAgIGlmICghc3RhdHVzTm9kZSkge1xyXG4gICAgICAgICAgICBzdGF0dXNOb2RlID0gbmV3IGNjLk5vZGUoXCJMb2dpblN0YXR1c0xhYmVsXCIpO1xyXG4gICAgICAgICAgICBzdGF0dXNOb2RlLndpZHRoID0gNTIwO1xyXG4gICAgICAgICAgICBzdGF0dXNOb2RlLmhlaWdodCA9IDMwO1xyXG4gICAgICAgICAgICBzdGF0dXNOb2RlLnNldFBvc2l0aW9uKDAsIC0yMDgpO1xyXG4gICAgICAgICAgICB0aGlzLnNwbGFzaFVJLmFkZENoaWxkKHN0YXR1c05vZGUpO1xyXG5cclxuICAgICAgICAgICAgbGV0IGxhYmVsID0gc3RhdHVzTm9kZS5hZGRDb21wb25lbnQoY2MuTGFiZWwpO1xyXG4gICAgICAgICAgICBsYWJlbC5mb250U2l6ZSA9IDE4O1xyXG4gICAgICAgICAgICBsYWJlbC5saW5lSGVpZ2h0ID0gMjg7XHJcbiAgICAgICAgICAgIGxhYmVsLmhvcml6b250YWxBbGlnbiA9IGNjLkxhYmVsLkhvcml6b250YWxBbGlnbi5DRU5URVI7XHJcbiAgICAgICAgICAgIGxhYmVsLnZlcnRpY2FsQWxpZ24gPSBjYy5MYWJlbC5WZXJ0aWNhbEFsaWduLkNFTlRFUjtcclxuICAgICAgICAgICAgc3RhdHVzTm9kZS5vcGFjaXR5ID0gMjEwO1xyXG4gICAgICAgICAgICBzdGF0dXNOb2RlLmNvbG9yID0gbmV3IGNjLkNvbG9yKDI0NSwgMjQ3LCAyNTAsIDI1NSk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBzdGF0dXNOb2RlLmdldENvbXBvbmVudChjYy5MYWJlbCkuc3RyaW5nID0gdGV4dDtcclxuICAgIH0sXHJcblxyXG4gICAgb25TcGxhc2hHb29nbGVMb2dpbkNsaWNrKCkge1xyXG4gICAgICAgIEdhbWVBcHAuYXVkaW9NYW5hZ2VyLnBsYXlFZmZlY3QoJ2NsaWNrJyk7XHJcblxyXG4gICAgICAgIGxldCBidG5Ob2RlID0gdGhpcy5zcGxhc2hVSS5nZXRDaGlsZEJ5TmFtZShcIkdvb2dsZUxvZ2luQnRuXCIpO1xyXG4gICAgICAgIGlmIChidG5Ob2RlKSB7XHJcbiAgICAgICAgICAgIGJ0bk5vZGUuZ2V0Q29tcG9uZW50KGNjLkJ1dHRvbikuaW50ZXJhY3RhYmxlID0gZmFsc2U7XHJcbiAgICAgICAgICAgIGJ0bk5vZGUuc3RvcEFsbEFjdGlvbnMoKTtcclxuICAgICAgICAgICAgYnRuTm9kZS5zY2FsZSA9IDE7XHJcbiAgICAgICAgICAgIGJ0bk5vZGUub3BhY2l0eSA9IDIxMDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuc2V0U3BsYXNoTG9naW5TdGF0dXMoXCJTaWduaW5nIGluLi4uXCIpO1xyXG5cclxuICAgICAgICBHYW1lQXBwLmdvb2dsZUxvZ2luTWFuYWdlci5zaWduSW4oXHJcbiAgICAgICAgICAgIChyZXN1bHQpID0+IHtcclxuICAgICAgICAgICAgICAgIEdhbWVBcHAuaHR0cE1hbmFnZXIuZ29vZ2xlTG9naW4oXHJcbiAgICAgICAgICAgICAgICAgICAgcmVzdWx0LmlkVG9rZW4sXHJcbiAgICAgICAgICAgICAgICAgICAgKHVzZXJEYXRhKSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNjLnN5cy5sb2NhbFN0b3JhZ2Uuc2V0SXRlbShcIkVhdENoaWNrZW5fSXNHb29nbGVMb2dpblwiLCBcInRydWVcIik7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuYXBwbHlHb29nbGVVc2VyRGF0YSh1c2VyRGF0YSk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMuc2V0U3BsYXNoTG9naW5TdGF0dXMoXCJMb2dpbiBzdWNjZXNzZnVsXCIpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnNjaGVkdWxlT25jZSgoKSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmVudGVyTG9naW5VSSgpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB9LCAwLjUpO1xyXG4gICAgICAgICAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgICAgICAgICAgKGVycm9yKSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMub25TcGxhc2hHb29nbGVMb2dpbkZhaWxlZChcIkxvZ2luIGZhaWxlZDogXCIgKyBlcnJvcik7XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgKTtcclxuICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgKGVycm9yKSA9PiB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLm9uU3BsYXNoR29vZ2xlTG9naW5GYWlsZWQoXCJHb29nbGUgbG9naW4gZmFpbGVkOiBcIiArIGVycm9yKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICk7XHJcbiAgICB9LFxyXG5cclxuICAgIG9uU3BsYXNoR29vZ2xlTG9naW5GYWlsZWQobWVzc2FnZSkge1xyXG4gICAgICAgIGxldCBidG5Ob2RlID0gdGhpcy5zcGxhc2hVSS5nZXRDaGlsZEJ5TmFtZShcIkdvb2dsZUxvZ2luQnRuXCIpO1xyXG4gICAgICAgIGlmIChidG5Ob2RlKSB7XHJcbiAgICAgICAgICAgIGJ0bk5vZGUuZ2V0Q29tcG9uZW50KGNjLkJ1dHRvbikuaW50ZXJhY3RhYmxlID0gdHJ1ZTtcclxuICAgICAgICAgICAgYnRuTm9kZS5vcGFjaXR5ID0gMjU1O1xyXG4gICAgICAgICAgICBidG5Ob2RlLnJ1bkFjdGlvbihjYy5zY2FsZVRvKDAuMTIsIDEpKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHRoaXMuc2V0U3BsYXNoTG9naW5TdGF0dXMobWVzc2FnZSk7XHJcbiAgICAgICAgdGhpcy5zaG93VG9hc3QobWVzc2FnZSk7XHJcbiAgICB9LFxyXG5cclxuICAgIGFwcGx5R29vZ2xlVXNlckRhdGEodXNlckRhdGEpIHtcclxuICAgICAgICBpZiAoIXVzZXJEYXRhKSByZXR1cm47XHJcblxyXG4gICAgICAgIGlmICh1c2VyRGF0YS5uYW1lKSB7XHJcbiAgICAgICAgICAgIEdhbWVBcHAuZGF0YU1hbmFnZXIuc2V0UGxheWVyTmFtZSh1c2VyRGF0YS5uYW1lKTtcclxuICAgICAgICB9XHJcbiAgICAgICAgaWYgKHVzZXJEYXRhLmNvaW5fbnVtICE9PSB1bmRlZmluZWQpIHtcclxuICAgICAgICAgICAgR2FtZUFwcC5kYXRhTWFuYWdlci51c2VyRGF0YS5jb2luTnVtID0gdXNlckRhdGEuY29pbl9udW07XHJcbiAgICAgICAgICAgIEdhbWVBcHAuZGF0YU1hbmFnZXIuc2F2ZSgpO1xyXG4gICAgICAgIH1cclxuICAgIH0sXHJcblxyXG4gICAgZW50ZXJMb2dpblVJKCkge1xyXG4gICAgICAgIHRoaXMuc3BsYXNoVUkuYWN0aXZlID0gZmFsc2U7XHJcbiAgICAgICAgdGhpcy5zaG93VUkoXCJMb2dpblVJXCIpO1xyXG4gICAgfSxcclxuXHJcbiAgICAvKipcclxuICAgICAqXHJcbiAgICAgKiBAcGFyYW0gY2JQcm9ncmVzcyAgICAgICAg5Yqg6L295Lit55qE5Zue6LCDXHJcbiAgICAgKiBAcGFyYW0gY2JDb21wbGV0ZSAgICAgICAg5Yqg6L295a6M5oiQ55qE5Zue6LCDXHJcbiAgICAgKi9cclxuICAgIGxvYWRBbGwoY2JQcm9ncmVzcywgY2JDb21wbGV0ZSkge1xyXG4gICAgICAgIGxldCBwYXRocyA9IFtdO1xyXG4gICAgICAgIHZhciBpaSA9IDA7XHJcbiAgICAgICAgLy/liqDovb3pooTliLbkvZPphY3nva7ot6/lvoTmlofku7Y7XHJcbiAgICAgICAgZm9yIChsZXQgbmFtZSBpbiBQUkVGQUJfUEFUSCkge1xyXG4gICAgICAgICAgICBwYXRocy5wdXNoKFBSRUZBQl9QQVRIW25hbWVdKTtcclxuICAgICAgICAgICAgaWkrK1xyXG4gICAgICAgIH1cclxuICAgICAgICB2YXIgcHJlZmFiQ291bnQgPSBpaTtcclxuICAgICAgICB2YXIgamogPSAwO1xyXG4gICAgICAgIC8v5Yqg6L29SlNPTumFjee9ruaWh+S7tjtcclxuICAgICAgICBmb3IgKGxldCBuYW1lMiBpbiBKU09OX1BBVEgpIHtcclxuICAgICAgICAgICAgcGF0aHMucHVzaChKU09OX1BBVEhbbmFtZTJdKTtcclxuICAgICAgICAgICAgamorK1xyXG4gICAgICAgIH1cclxuICAgICAgICBsZXQganNvbkNvdW50ID0gamo7XHJcbiAgICAgICAgY2MubG9hZGVyLmxvYWRSZXNBcnJheShwYXRocywgZnVuY3Rpb24gKGNvbXBsZXRlZENvdW50LCB0b3RhbENvdW50KSB7XHJcbiAgICAgICAgICAgIC8vIGNvbnNvbGUubG9nKGNvbXBsZXRlZENvdW50ICsgJy8nICsgdG90YWxDb3VudClcclxuICAgICAgICAgICAgY2JQcm9ncmVzcyhjb21wbGV0ZWRDb3VudCwgdG90YWxDb3VudCk7XHJcbiAgICAgICAgfSwgZnVuY3Rpb24gKGVyciwgcHJlZmFicykge1xyXG4gICAgICAgICAgICBsZXQgbmFtZXMgPSBPYmplY3Qua2V5cyhQUkVGQUJfUEFUSCk7XHJcbiAgICAgICAgICAgIC8vZm9yIChsZXQgaSBpbiBwcmVmYWJzKSB7XHJcbiAgICAgICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcHJlZmFiQ291bnQ7IGkrKykge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5fUHJlZmFic1tuYW1lc1tpXV0gPSBwcmVmYWJzW2ldO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIGxldCBuYW1lczIgPSBPYmplY3Qua2V5cyhKU09OX1BBVEgpO1xyXG4gICAgICAgICAgICAvL2ZvciAobGV0IGkgaW4gcHJlZmFicykge1xyXG4gICAgICAgICAgICBmb3IgKGxldCBqID0gMDsgaiA8IGpzb25Db3VudDsgaisrKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLl9Kc29uc1tuYW1lczJbal1dID0gcHJlZmFic1twcmVmYWJDb3VudCArIGpdLmpzb25bbmFtZXMyW2pdXTtcclxuICAgICAgICAgICAgICAgIEdhbWVBcHAuZGF0YU1hbmFnZXIuanNvbkRhdGFbbmFtZXMyW2pdXSA9IHRoaXMuX0pzb25zW25hbWVzMltqXV1cclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAvLyBjb25zb2xlLmxvZyhHYW1lQXBwLmRhdGFNYW5hZ2VyLmpzb25EYXRhKVxyXG4gICAgICAgICAgICBjYkNvbXBsZXRlKCk7XHJcbiAgICAgICAgICAgIC8vIGxldCBwYXRoczIgPSBbJ2RhdGEvc2tpbnMuanNvbiddO1xyXG5cclxuICAgICAgICAgICAgLy8gY2MubG9hZGVyLmxvYWRSZXNBcnJheShwYXRoczIsIGZ1bmN0aW9uIChjb21wbGV0ZWRDb3VudCwgdG90YWxDb3VudCkge1xyXG4gICAgICAgICAgICAvLyAgICAgY2JQcm9ncmVzcyhjb21wbGV0ZWRDb3VudCwgdG90YWxDb3VudCk7XHJcbiAgICAgICAgICAgIC8vIH0sIGZ1bmN0aW9uIChlcnIsIGpzb25zKSB7XHJcbiAgICAgICAgICAgIC8vICAgICAvLyBjb25zb2xlLmxvZyhqc29uc1swXS5qc29uLnNraW5zKVxyXG4gICAgICAgICAgICAvLyAgICAgR2FtZUFwcC5kYXRhTWFuYWdlci5za2luc0RhdGEgPSBqc29uc1swXS5qc29uLnNraW5zXHJcbiAgICAgICAgICAgIC8vICAgICBjb25zb2xlLmxvZyhHYW1lQXBwLmRhdGFNYW5hZ2VyLnNraW5zRGF0YSlcclxuICAgICAgICAgICAgLy8gICAgIGNiQ29tcGxldGUoKTtcclxuICAgICAgICAgICAgLy8gfS5iaW5kKHRoaXMpKVxyXG5cclxuICAgICAgICB9LmJpbmQodGhpcykpO1xyXG4gICAgfSxcclxuXHJcbiAgICBsb2FkKG5hbWUsIGNiKSB7XHJcbiAgICAgICAgY2MubG9hZGVyLmxvYWRSZXMoUFJFRkFCX1BBVEhbbmFtZV0sIGZ1bmN0aW9uIChlcnIsIHByZWZhYikge1xyXG4gICAgICAgICAgICBpZiAoZXJyKSB7XHJcbiAgICAgICAgICAgICAgICBjYy5lcnJvcihlcnIubWVzc2FnZSB8fCBlcnIpO1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIHRoaXMuX1ByZWZhYnNbbmFtZV0gPSBwcmVmYWI7XHJcbiAgICAgICAgICAgIGNiICYmIGNiKG5hbWUpO1xyXG4gICAgICAgIH0uYmluZCh0aGlzKSk7XHJcbiAgICB9LFxyXG5cclxuICAgIHNob3dHYW1lT2JqZWN0KG5hbWUsIGNiLCBwYXJlbnROb2RlKSB7XHJcbiAgICAgICAgaWYgKCF0aGlzLl9QcmVmYWJzW25hbWVdKSB7XHJcbiAgICAgICAgICAgIHRoaXMubG9hZChuYW1lLCBmdW5jdGlvbiAoKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnNob3dHYW1lT2JqZWN0KG5hbWUsIGNiKTtcclxuICAgICAgICAgICAgfS5iaW5kKHRoaXMpKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgbGV0IG5vZGUgPSBjYy5pbnN0YW50aWF0ZSh0aGlzLl9QcmVmYWJzW25hbWVdKTtcclxuICAgICAgICBwYXJlbnROb2RlICYmIHBhcmVudE5vZGUuYWRkQ2hpbGQobm9kZSk7XHJcbiAgICAgICAgY2IgJiYgY2Iobm9kZSk7XHJcbiAgICB9LFxyXG5cclxuICAgIHNob3dHYW1lKG5hbWUsIGNiKSB7XHJcbiAgICAgICAgLy/mnKrliqDovb1cclxuICAgICAgICBpZiAodGhpcy5fY3VyR2FtZU5hbWUgPT0gbmFtZSkge1xyXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcIi0tLXNob3dHYW1lLnJlcGVhdC0tLS1cIilcclxuICAgICAgICAgICAgLy/lhYHorrjliLfmlrBHYW1lXHJcbiAgICAgICAgICAgIC8vIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICghdGhpcy5fUHJlZmFic1tuYW1lXSkge1xyXG4gICAgICAgICAgICB0aGlzLmxvYWQobmFtZSwgZnVuY3Rpb24gKCkge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5zaG93R2FtZShuYW1lLCBjYik7XHJcbiAgICAgICAgICAgIH0uYmluZCh0aGlzKSk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGxldCBub2RlID0gY2MuaW5zdGFudGlhdGUodGhpcy5fUHJlZmFic1tuYW1lXSk7XHJcbiAgICAgICAgdGhpcy5nYW1lUm9vdC5hZGRDaGlsZChub2RlKTtcclxuICAgICAgICB0aGlzLl9jdXJHYW1lTmFtZSA9IG5hbWU7XHJcblxyXG4gICAgICAgIGNiICYmIGNiKG5vZGUpO1xyXG4gICAgfSxcclxuXHJcbiAgICBzaG93VUkobmFtZSwgY2IpIHtcclxuICAgICAgICBjb25zb2xlLmxvZygnc2hvd1VJJyk7XHJcbiAgICAgICAgLy/mnKrliqDovb1cclxuICAgICAgICBpZiAodGhpcy5fY3VyTmFtZSA9PSBuYW1lKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiLS0tc2hvd1VJLnJlcGVhdC0tLS1cIilcclxuICAgICAgICAgICAgLy/kuI3lhYHorrjliLfmlrBVSVxyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIXRoaXMuX1ByZWZhYnNbbmFtZV0pIHtcclxuICAgICAgICAgICAgdGhpcy5sb2FkKG5hbWUsIGZ1bmN0aW9uICgpIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuc2hvd1VJKG5hbWUsIGNiKTtcclxuICAgICAgICAgICAgfS5iaW5kKHRoaXMpKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuICAgICAgICAvL+W3suWKoOi9vSBcclxuICAgICAgICAvLyB0aGlzLnVpUm9vdC5kZXN0cm95QWxsQ2hpbGRyZW4oKTtcclxuICAgICAgICAvLyB0aGlzLmNsZWFyUG9wdXBzKClcclxuICAgICAgICB0aGlzLmNsZWFyR2FtZXMoKVxyXG4gICAgICAgIC8v54m55q6K5aSE55CG55qEVUlcclxuICAgICAgICAvLyBmb3IgKGxldCBpID0gdGhpcy5wb3B1cFJvb3QuY2hpbGRyZW4ubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcclxuICAgICAgICAvLyAgICAgaWYgKHRoaXMucG9wdXBSb290LmNoaWxkcmVuW2ldLl90YWcgIT09IDEwMDg2KSB7XHJcbiAgICAgICAgLy8gICAgICAgICB0aGlzLnBvcHVwUm9vdC5jaGlsZHJlbltpXS5kZXN0cm95KCk7XHJcbiAgICAgICAgLy8gICAgIH1cclxuICAgICAgICAvLyB9XHJcbiAgICAgICAgdGhpcy51aVJvb3QuY2hpbGRyZW4uZm9yRWFjaChlYWNoVUkgPT4ge1xyXG4gICAgICAgICAgICBlYWNoVUkucnVuQWN0aW9uKGNjLnNlcXVlbmNlKGNjLmZhZGVPdXQoMC4xKSwgY2MuY2FsbEZ1bmMoKCkgPT4ge1xyXG4gICAgICAgICAgICAgICAgZWFjaFVJLmRlc3Ryb3koKVxyXG4gICAgICAgICAgICB9KSkpXHJcbiAgICAgICAgfSk7XHJcbiAgICAgICAgdGhpcy5jbGVhclBvcHVwcygpO1xyXG4gICAgICAgIGxldCBub2RlID0gY2MuaW5zdGFudGlhdGUodGhpcy5fUHJlZmFic1tuYW1lXSk7XHJcbiAgICAgICAgbm9kZS5vcGFjaXR5ID0gMDtcclxuICAgICAgICB0aGlzLnVpUm9vdC5hZGRDaGlsZChub2RlKTtcclxuICAgICAgICBub2RlLnJ1bkFjdGlvbihjYy5mYWRlSW4oMC4zKSk7XHJcbiAgICAgICAgdGhpcy5fY3VyTmFtZSA9IG5hbWU7XHJcbiAgICAgICAgY2IgJiYgY2Iobm9kZSk7XHJcbiAgICB9LFxyXG5cclxuICAgIGdldFVJKG5hbWUpIHtcclxuICAgICAgICByZXR1cm4gdGhpcy51aVJvb3QuZ2V0Q2hpbGRCeU5hbWUobmFtZSk7XHJcbiAgICB9LFxyXG5cclxuICAgIHBvcFVJKCkge1xyXG4gICAgICAgIGxldCB1aXMgPSB0aGlzLnVpUm9vdC5jaGlsZHJlbjtcclxuICAgICAgICBpZiAodWlzLmxlbmd0aCA+IDApIHtcclxuICAgICAgICAgICAgdWlzW3Vpcy5sZW5ndGggLSAxXS5kZXN0cm95KCk7XHJcbiAgICAgICAgfVxyXG4gICAgfSxcclxuXHJcbiAgICBpc0luTWFwU2lnaHQoX3RhcmdldCkge1xyXG4gICAgICAgIHZhciBjYW1lcmFXaWR0aCA9IHRoaXMubWFwQ2FtZXJhLm5vZGUud2lkdGggLyAwLjlcclxuICAgICAgICB2YXIgY2FtZXJhSGVpZ2h0ID0gdGhpcy5tYXBDYW1lcmEubm9kZS5oZWlnaHQgLyAwLjlcclxuICAgICAgICB2YXIgdGhlUG9zID0gdGhpcy5tYXBDYW1lcmEuZ2V0V29ybGRUb1NjcmVlblBvaW50KF90YXJnZXQuY29udmVydFRvV29ybGRTcGFjZUFSKGNjLnYyKDAsIDApKSlcclxuICAgICAgICBpZiAodGhlUG9zLnggPCAwIHx8IHRoZVBvcy54ID4gY2FtZXJhV2lkdGggfHwgdGhlUG9zLnkgPCAwIHx8IHRoZVBvcy55ID4gY2FtZXJhSGVpZ2h0KSB7XHJcbiAgICAgICAgICAgIHJldHVybiBmYWxzZVxyXG4gICAgICAgIH1cclxuICAgICAgICByZXR1cm4gdHJ1ZVxyXG4gICAgfSxcclxuXHJcbiAgICAvLyBzaG93VG9wKGNiKSB7XHJcbiAgICAvLyAgICAgdmFyIG5hbWUgPSBcIlRvcFVJXCJcclxuICAgIC8vICAgICAvL+acquWKoOi9vVxyXG4gICAgLy8gICAgIGlmICghdGhpcy5fUHJlZmFic1tuYW1lXSkge1xyXG4gICAgLy8gICAgICAgICB0aGlzLmxvYWQobmFtZSwgZnVuY3Rpb24gKCkge1xyXG4gICAgLy8gICAgICAgICAgICAgdGhpcy5zaG93VG9wKG5hbWUsIGNiKTtcclxuICAgIC8vICAgICAgICAgfS5iaW5kKHRoaXMpKTtcclxuICAgIC8vICAgICAgICAgcmV0dXJuO1xyXG4gICAgLy8gICAgIH1cclxuICAgIC8vICAgICAvL+W3suWKoOi9vVxyXG4gICAgLy8gICAgIGlmICh0aGlzLnRvcFJvb3QuY2hpbGRyZW5Db3VudCA9PSAwKSB7XHJcbiAgICAvLyAgICAgICAgIGxldCBub2RlID0gY2MuaW5zdGFudGlhdGUodGhpcy5fUHJlZmFic1tuYW1lXSk7XHJcbiAgICAvLyAgICAgICAgIHRoaXMudG9wUm9vdC5hZGRDaGlsZChub2RlKTtcclxuICAgIC8vICAgICB9IGVsc2Uge1xyXG4gICAgLy8gICAgICAgICB0aGlzLnRvcFJvb3QuY2hpbGRyZW5bMF0uYWN0aXZlID0gdHJ1ZVxyXG4gICAgLy8gICAgIH1cclxuXHJcbiAgICAvLyAgICAgY2IgJiYgY2Iobm9kZSk7XHJcbiAgICAvLyB9LFxyXG5cclxuICAgIC8vIGdldFRvcCgpIHtcclxuICAgIC8vICAgICByZXR1cm4gdGhpcy50b3BSb290LmNoaWxkcmVuWzBdO1xyXG4gICAgLy8gfSxcclxuICAgIC8vIGhpZGVUb3AoKSB7XHJcbiAgICAvLyAgICAgKHRoaXMudG9wUm9vdC5jaGlsZHJlbkNvdW50ID4gMCkgJiYgKHRoaXMudG9wUm9vdC5jaGlsZHJlblswXS5hY3RpdmUgPSBmYWxzZSk7XHJcbiAgICAvLyB9LFxyXG5cclxuICAgIHNob3dQb3B1cChuYW1lLCBjYiwgY2xlYW4gPSB0cnVlKSB7XHJcbiAgICAgICAgaWYgKHRoaXMuX2N1clBvcHVwTmFtZSA9PSBuYW1lKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKFwiLS0tc2hvd1BvcHVwLnJlcGVhdC0tLS1cIilcclxuICAgICAgICAgICAgLy/lhYHorrjliLfmlrBwb3B1cFxyXG4gICAgICAgICAgICAvLyByZXR1cm47XHJcbiAgICAgICAgfVxyXG4gICAgICAgIC8v5pyq5Yqg6L29XHJcbiAgICAgICAgaWYgKCF0aGlzLl9QcmVmYWJzW25hbWVdKSB7XHJcbiAgICAgICAgICAgIHRoaXMubG9hZChuYW1lLCBmdW5jdGlvbiAoKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnNob3dQb3B1cChuYW1lLCBjYik7XHJcbiAgICAgICAgICAgIH0uYmluZCh0aGlzKSk7XHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcbiAgICAgICAgaWYgKGNsZWFuKSB7XHJcbiAgICAgICAgICAgIHRoaXMuY2xlYXJQb3B1cHMoKVxyXG4gICAgICAgIH1cclxuICAgICAgICAvL+W3suWKoOi9vVxyXG4gICAgICAgIGxldCBub2RlID0gY2MuaW5zdGFudGlhdGUodGhpcy5fUHJlZmFic1tuYW1lXSk7XHJcbiAgICAgICAgLy8gbm9kZS5vcGFjaXR5ID0gMFxyXG4gICAgICAgIG5vZGUuY2hpbGRyZW5bMF0uc2NhbGVYID0gMFxyXG4gICAgICAgIG5vZGUuY2hpbGRyZW5bMF0uc2NhbGVZID0gMFxyXG4gICAgICAgIHRoaXMucG9wdXBSb290LmFkZENoaWxkKG5vZGUpO1xyXG4gICAgICAgIG5vZGUuY2hpbGRyZW5bMF0ucnVuQWN0aW9uKGNjLnNjYWxlVG8oMC41LCAxKS5lYXNpbmcoY2MuZWFzZUJvdW5jZU91dCgyKSkpXHJcbiAgICAgICAgdGhpcy5fY3VyUG9wdXBOYW1lID0gbmFtZVxyXG5cclxuICAgICAgICBjYiAmJiBjYihub2RlKTtcclxuICAgIH0sXHJcblxyXG4gICAgZ2V0UG9wdXAobmFtZSkge1xyXG4gICAgICAgIHJldHVybiB0aGlzLnBvcHVwUm9vdC5nZXRDaGlsZEJ5TmFtZShuYW1lKTtcclxuICAgIH0sXHJcblxyXG4gICAgcG9wUG9wdXAoKSB7XHJcbiAgICAgICAgbGV0IHBvcHVwcyA9IHRoaXMucG9wdXBSb290LmNoaWxkcmVuO1xyXG4gICAgICAgIGlmIChwb3B1cHMubGVuZ3RoID4gMCkge1xyXG4gICAgICAgICAgICBwb3B1cHNbcG9wdXBzLmxlbmd0aCAtIDFdLmRlc3Ryb3koKTtcclxuICAgICAgICB9XHJcbiAgICB9LFxyXG5cclxuICAgIGNsb3NlUG9wdXAobmFtZSkge1xyXG4gICAgICAgIGZvciAobGV0IG5vZGUgb2YgdGhpcy5wb3B1cFJvb3QuY2hpbGRyZW4pIHtcclxuICAgICAgICAgICAgaWYgKG5vZGUubmFtZSA9PT0gbmFtZSkge1xyXG4gICAgICAgICAgICAgICAgbm9kZS5ydW5BY3Rpb24oY2Muc2VxdWVuY2UoY2MuZmFkZU91dCgwLjEpLCBjYy5jYWxsRnVuYygoKSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5fY3VyUG9wdXBOYW1lID0gXCJcIlxyXG4gICAgICAgICAgICAgICAgICAgIG5vZGUuYWN0aXZlID0gZmFsc2U7XHJcbiAgICAgICAgICAgICAgICAgICAgbm9kZS5kZXN0cm95KCk7XHJcbiAgICAgICAgICAgICAgICB9KSkpO1xyXG4gICAgICAgICAgICAgICAgYnJlYWs7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICB9LFxyXG5cclxuICAgIGNsZWFyUG9wdXBzKCkge1xyXG4gICAgICAgIGNvbnNvbGUubG9nKCdjbGVhclBvcHVwcycpXHJcbiAgICAgICAgZm9yIChsZXQgbm9kZSBvZiB0aGlzLnBvcHVwUm9vdC5jaGlsZHJlbikge1xyXG4gICAgICAgICAgICBub2RlLnJ1bkFjdGlvbihjYy5zZXF1ZW5jZShjYy5mYWRlT3V0KDAuMSksIGNjLmNhbGxGdW5jKCgpID0+IHtcclxuICAgICAgICAgICAgICAgIG5vZGUuZGVzdHJveSgpO1xyXG4gICAgICAgICAgICB9KSkpXHJcbiAgICAgICAgfVxyXG4gICAgICAgIHRoaXMuX2N1clBvcHVwTmFtZSA9IFwiXCJcclxuICAgICAgICAvLyB0aGlzLnBvcHVwUm9vdC5kZXN0cm95QWxsQ2hpbGRyZW4oKTtcclxuICAgIH0sXHJcblxyXG4gICAgZ2V0R2FtZShuYW1lKSB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMuZ2FtZVJvb3QuZ2V0Q2hpbGRCeU5hbWUobmFtZSk7XHJcbiAgICB9LFxyXG5cclxuICAgIGNsZWFyR2FtZXMoKSB7XHJcbiAgICAgICAgdGhpcy5nYW1lUm9vdC5kZXN0cm95QWxsQ2hpbGRyZW4oKTtcclxuICAgICAgICB0aGlzLl9jdXJHYW1lTmFtZSA9IFwiXCJcclxuICAgIH0sXHJcblxyXG4gICAgc2hvd1RvYXN0KHMsIGNhbGxiYWNrLCBudW0pIHtcclxuICAgICAgICBpZiAoIXRoaXMudG9hc3RQcmVmYWIpIHJldHVybjtcclxuICAgICAgICB2YXIgdG9hc3QgPSBjYy5pbnN0YW50aWF0ZSh0aGlzLnRvYXN0UHJlZmFiKTtcclxuICAgICAgICBpZiAodGhpcy50b2FzdFJvb3QuY2hpbGRyZW5Db3VudCA+IDApIHtcclxuICAgICAgICAgICAgZm9yICh2YXIgaSA9IHRoaXMudG9hc3RSb290LmNoaWxkcmVuQ291bnQgLSAxOyBpID49IDA7IGktLSkge1xyXG4gICAgICAgICAgICAgICAgdmFyIG1vdmVVcCA9IGNjLm1vdmVCeSgwLjEsIGNjLnYyKDAsIHRvYXN0LmhlaWdodCkpXHJcbiAgICAgICAgICAgICAgICB0aGlzLnRvYXN0Um9vdC5jaGlsZHJlbltpXS5ydW5BY3Rpb24obW92ZVVwKVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgICAgIHRoaXMudG9hc3RSb290LmFkZENoaWxkKHRvYXN0KTtcclxuICAgICAgICB0b2FzdC5nZXRDb21wb25lbnQoJ1RvYXN0VUknKS5zaG93KHMsIGNhbGxiYWNrLCBudW0pO1xyXG4gICAgfSxcclxuXHJcbiAgICBzZXRMb2FkaW5nTWFza1Zpc2libGUoaXNTaG93KSB7XHJcbiAgICAgICAgaWYgKGlzU2hvdykge1xyXG4gICAgICAgICAgICB0aGlzLmxvYWRpbmdNYXNrLmFjdGl2ZSA9IHRydWVcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICB0aGlzLmxvYWRpbmdNYXNrLmFjdGl2ZSA9IGZhbHNlXHJcbiAgICAgICAgfVxyXG4gICAgfSxcclxuXHJcbiAgICAvL+S+i+WkllxyXG4gICAgdXBkYXRlKGR0KSB7XHJcbiAgICAgICAgR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLm9uTGluZVRpbWUgKz0gZHQ7XHJcbiAgICAgICAgc3dpdGNoIChHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEucmVjb3JkU3RhdGUpIHtcclxuICAgICAgICAgICAgY2FzZSBSZWNvcmRTdGF0ZS5SRUFEWTpcclxuICAgICAgICAgICAgICAgIEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5yZWNvcmRUaW1lciA9IDA7XHJcbiAgICAgICAgICAgICAgICBicmVhaztcclxuICAgICAgICAgICAgY2FzZSBSZWNvcmRTdGF0ZS5SRUNPUkQ6XHJcbiAgICAgICAgICAgICAgICBHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEucmVjb3JkVGltZXIgKz0gZHQ7XHJcbiAgICAgICAgICAgICAgICBicmVhaztcclxuICAgICAgICAgICAgY2FzZSBSZWNvcmRTdGF0ZS5QQVVTRTpcclxuICAgICAgICAgICAgICAgIGJyZWFrO1xyXG4gICAgICAgIH1cclxuICAgIH1cclxuXHJcbn0pO1xyXG4iXX0=