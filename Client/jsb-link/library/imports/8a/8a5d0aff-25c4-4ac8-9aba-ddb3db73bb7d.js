"use strict";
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