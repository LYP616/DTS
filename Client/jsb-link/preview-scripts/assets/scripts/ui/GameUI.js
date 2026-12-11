
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/ui/GameUI.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '22560Ckc7ZILqFwWW4hovUj', 'GameUI');
// scripts/ui/GameUI.js

"use strict";

var Utils = require("Utils");
cc.Class({
  "extends": cc.Component,
  properties: {
    joystick: {
      "default": null,
      type: cc.Node,
      tooltip: '摇杆的脚本'
    },
    btnArr: {
      "default": [],
      type: [cc.Node]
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
    // readActSp: cc.SpriteFrame,
    countDownSpGroup: [cc.SpriteFrame],
    rankGroup: [cc.Node],
    _shootFlag: false,
    _shootTimer: 0,
    _reloadFlag: false,
    _reloadTimer: 0,
    _theGameBegin: false,
    _protectTimeCountDown: 8,
    _onceCountDownAnim: false,
    _onceGasCountDownAnim: false,
    gasNodeUI: cc.Node,
    safeNode: cc.Node,
    gasNode: cc.Node,
    boomNode: cc.Node,
    _gasState: 0,
    //0是不动圈,不现时。1是画圈,倒计时。2是缩圈,提示字。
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
    _flashInCD: false,
    _healthTimer: 0,
    _healthInCD: false,
    mipNode: cc.Node,
    _mipBoxGroup: [],
    boxAttrNodeGroup: [cc.Node],
    equipAttrNodeGroup: [cc.Node]
  },
  onLoad: function onLoad() {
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
    this.weaponBtnNode.children[0].runAction(cc.rotateBy(0.2, 90).repeatForever());
    if (GameApp.dataManager.userData.isFirstPlay) {
      this.tipNode.active = true;
      this.tipNode.children[0].runAction(cc.sequence(cc.moveTo(0.5, cc.v2(0, 10)), cc.moveTo(0.5, cc.v2(0, -10))).repeatForever());
    }
    this.updateSoundBtnShow();
  },
  onDestroy: function onDestroy() {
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
  init: function init(_chooseType, _bili, _speedUpJump) {
    GameApp.uiManager.showGame('GameMap', function (node) {
      node.getComponent("GameMap").init(_chooseType, _bili, _speedUpJump);
    });
    GameApp.uiManager.showToast("Find a weapon quickly after landing");
  },
  gameBegin: function gameBegin() {
    this._theGameBegin = true;
    this.gameUIPanel.active = true;
  },
  update: function update(dt) {
    this._shootTimer -= dt;
    if (this._shootFlag && this._shootTimer < 0 && !this._reloadFlag) {
      this._shootTimer = GameApp.dataManager.globalData.shootInterval;
      this.shoot();
    }
    if (this._reloadFlag) {
      this._reloadTimer -= dt;
      if (this._reloadFlag && this._reloadTimer < 0) {
        this._reloadFlag = false;
        GameApp.dataManager.reloadAmo();
      }
    }
    this.gasCountDown(dt);
    this.boxCountDown(dt);
    this.boomCountDown(dt);
    this.duleFlash(dt);
    this.duleHealth(dt);
    if (!this._theGameBegin) return;
    this.protectCcountDown(dt);
  },
  duleFlash: function duleFlash(dt) {
    this._flashTimer -= dt;
    if (this._flashTimer < 0) {
      this._flashInCD = false;
      this.flashBtn.children[0].active = true;
      this.flashBtn.children[1].active = false;
    }
    if (this._flashInCD) {
      this.flashCDUI.string = Math.floor(this._flashTimer);
    } else {
      this.flashCDUI.string = "";
    }
  },
  duleHealth: function duleHealth(dt) {
    this._healthTimer -= dt;
    if (this._healthTimer < 0) {
      this._healthInCD = false;
      this.healthBtn.children[0].active = true;
      this.healthBtn.children[1].active = false;
    }
    if (this._healthInCD) {
      this.healthCDUI.string = Math.floor(this._healthTimer);
    } else {
      this.healthCDUI.string = "";
    }
  },
  protectCcountDown: function protectCcountDown(dt) {
    this._protectTimeCountDown -= dt;
    if (this._protectTimeCountDown < 6) {
      this.prepareTopNode.children[1].active = true;
      this.protectCcountDownAnim();
      this.prepareTopNode.children[1].getComponent(cc.Sprite).spriteFrame = this.countDownSpGroup[Math.floor(this._protectTimeCountDown - 1)];
    }
    if (Math.floor(this._protectTimeCountDown) <= 0) {
      GameApp.eventManager.emit(EventNames.EVENT_THEGAMESTART);
      this.prepareTopNode.active = false;
      this._theGameBegin = false;
    }
  },
  protectCcountDownAnim: function protectCcountDownAnim() {
    var _this = this;
    if (this._onceCountDownAnim) return;
    this._onceCountDownAnim = true;
    GameApp.audioManager.playEffect('waitSceneCutDown');
    var seq = cc.sequence(cc.scaleTo(0.2, 1.5), cc.scaleTo(0.3, 1), cc.delayTime(0.5), cc.callFunc(function () {
      _this._onceCountDownAnim = false;
    }));
    this.prepareTopNode.children[1].runAction(seq);
  },
  gasCountDown: function gasCountDown(dt) {
    this._gasCountDownTimer -= dt;
    //0是不动圈,不现时。1是画圈,倒计时。2是缩圈,提示字。
    switch (this._gasState) {
      case 0:
        this.quietGasState();
        break;
      case 1:
        this.refreshCircleAndCD(dt);
        break;
      case 2:
        this.reduceCircleAndTip(dt);
        break;
    }
  },
  quietGasState: function quietGasState() {
    if (this._gasCountDownTimer < 16) {
      this.gasNodeUI.children[0].active = true;
      this.gasNodeUI.children[1].active = true;
      this.gasNodeUI.children[2].active = false;
      this.gasNodeUI.children[3].getComponent(cc.RichText).string = "Poison Gas Countdown";
      this.gasNodeUI.active = true;
      this.safeNode.children[0].active = true;
      this.safeNode.children[0].width = this.safeNode.children[0].height = this.safeCircle + 5;
      var theWidth = this.gasNode.width;
      if (theWidth == 300) {
        theWidth = 204;
      }
      if (this.safeCircle == 0) {
        this.safeNode.setPosition(this.gasNode.position);
      } else {
        this.safeNode.setPosition(Tools.pointOfRandom(this.safeNode.position, theWidth / 2, this.safeCircle / 2));
      }
      this.safeNode.width = this.safeNode.height = this.safeCircle;
      GameApp.audioManager.playEffect('gasAlert');
      GameApp.audioManager.playEffect('noticeGasComing');
      this.safeNode.children[0].runAction(cc.sequence(cc.spawn(cc.scaleTo(0, 1), cc.fadeIn(0)), cc.spawn(cc.scaleTo(1, 1.3), cc.fadeOut(1))).repeat(2));
      this._gasState = 1;
      // GameApp.eventManager.emit(EventNames.EVENT_UPDATE_GAS_SHOW, 1, this.safeCircle)
    }
  },
  refreshCircleAndCD: function refreshCircleAndCD(dt) {
    this.gasNodeUI.children[0].getComponent(cc.RichText).string = Math.floor(this._gasCountDownTimer) + "s";
    if (this._gasCountDownTimer < 0) {
      this.gasNodeUI.children[0].active = false;
      this.gasNodeUI.children[1].active = false;
      this.gasNodeUI.children[2].active = true;
      this.gasNodeUI.children[3].getComponent(cc.RichText).string = "<color=#0fffff>Poison gas is spreading</color>";
      GameApp.audioManager.playEffect('noticeGasDiffusion');
      this.gasNodeUI.children[2].runAction(cc.sequence(cc.fadeOut(0.3), cc.fadeIn(0.5)).repeatForever());
      this._gasState = 2;
      GameApp.eventManager.emit(EventNames.EVENT_UPDATE_GAS_SHOW, 2, {
        safeCircle: this.safeCircle,
        safePosition: this.safeNode.position
      });
    }
  },
  reduceCircleAndTip: function reduceCircleAndTip(dt) {
    if (this.safeCircle < 0) {
      return;
    }
    if (this.gasNode.width <= this.safeCircle) {
      this._gasCountDownTimer = this._gasCountDownInterval;
      this.gasNode.width = this.gasNode.height = this.safeCircle;
      this.safeCircle -= 50;
      this.gasNodeUI.active = false;
      if (this.safeCircle < 0) {
        GameApp.audioManager.playEffect('noticeGasNoWay');
        return;
      }
      this._gasState = 0;
      return;
    }
    this.gasNode.width -= dt * 10;
    this.gasNode.height -= dt * 10;
    if (this.safeCircle == 0) return;
    if (!Tools.isIntersect(this.gasNode.position, this.gasNode.width / 2, this.safeNode.position, this.safeCircle / 2)) {} else {
      if (Math.abs(this.gasNode.width - this.safeCircle) > 0.05)
        //外圈和内圈圆心重合,半径相同
        {
          // k = y/x
          // y = kx
          // x^2+y^2 = 1
          // x^2 = 1/(k^2+1)
          var k = (this.gasNode.y - this.safeNode.y) / (this.gasNode.x - this.safeNode.x);
          var x_off = dt * 10 * parseFloat(Math.sqrt(1 / (k * k + 1)));

          // 通过mPoint_outer和mPoint_inner的x坐标来判断此时外圆圆心要移动的是该 + x_off（x轴偏移量）还是 -x_off
          this.gasNode.x += 1 * (this.gasNode.x < this.safeNode.x ? 1 : -1) * x_off;
          // 知道变化后的外圈圆心的x坐标，和直线方程来求对应的y坐标
          this.gasNode.y = k * (this.gasNode.x - this.safeNode.x) + this.safeNode.y;
        }
    }
  },
  boxCountDown: function boxCountDown(dt) {
    if (this._dropTime >= 2) return;
    this._boxCountDownTimer -= dt;
    if (this._boxCountDownTimer < 0) {
      this._boxCountDownTimer = this._boxCountDownInterval;
      this.dropBox();
    }
  },
  boomCountDown: function boomCountDown(dt) {
    if (this._dropTime >= 2) return;
    this._boomCountDownTimer -= dt;
    if (this._boomCountDownTimer < 0) {
      this._boomCountDownTimer = this._boomCountDownInterval;
      this.dropBoom();
    }
  },
  dropBox: function dropBox() {
    var _this2 = this;
    GameApp.audioManager.playEffect('noticeExpShow');
    var theNumArr = [10, 6, 3, 2];
    var _loop = function _loop(i) {
      GameApp.uiManager.showGameObject("MipBox", function (node) {
        _this2._mipBoxGroup.push(node);
        var thePos = Tools.pointOfRandom(_this2.safeNode.position, _this2.safeCircle / 2, 0);
        node.setPosition(thePos);
        var paramPos = _this2.mipNode.convertToNodeSpaceAR(node.convertToWorldSpaceAR(cc.v2(0.5, 0.5)));
        GameApp.eventManager.emit(EventNames.EVENT_DROP_BOX, paramPos, _this2._dropTime + "" + i);
        node.children[0].runAction(cc.sequence(cc.scaleTo(1, 4), cc.scaleTo(0, 1), cc.fadeOut(0)).repeat(2));
        // node.getComponent("DropBox").init()
      }, _this2.mipNode);
    };
    for (var i = 0; i < theNumArr[this._dropTime]; i++) {
      _loop(i);
    }
    this._dropTime++;
    // GameApp.eventManager.emit(EventNames.EVENT_DROP_BOX, this.safeCircle)
  },
  dropBoom: function dropBoom() {
    if (this.safeCircle <= 0) return;
    GameApp.audioManager.playEffect('noticeBoomComing');
    this.boomNode.active = true;
    this.boomNode.setPosition(Tools.pointOfRandom(this.safeNode.position, this.safeCircle / 2, this.boomNode.width / 2));
    GameApp.eventManager.emit(EventNames.EVENT_DROP_BOOM, this.mipNode.convertToNodeSpaceAR(this.boomNode.convertToWorldSpaceAR(cc.v2(0.5, 0.5))), this.boomNode.width);
  },
  notifyBoxDismiss: function notifyBoxDismiss(_index) {
    this._mipBoxGroup[parseInt(_index)].destroy();
  },
  notifyBoomDismiss: function notifyBoomDismiss(_index) {
    this.boomNode.active = false;
  },
  showBoxItemUI: function showBoxItemUI() {
    var _this3 = this;
    this.boxAttrNodeGroup.forEach(function (element) {
      element.active = false;
    });
    var arr = [0, 1, 2, 3];
    var randNum = Tools.randomNum(3, 4);
    var randArr = Tools.getRandomAmountElementUnRepeat(arr, randNum).nodeArr;
    // console.log(randArr)
    randArr.forEach(function (element) {
      var _rank = GameApp.dataManager.globalData.getItemAttrArr[element].rank;
      if (_rank == 3) {
        // console.log(element + "号关闭了")
        _this3.boxAttrNodeGroup[element].active = false;
      } else {
        var param = {
          rank: _rank + 1,
          item: ItemAttr[element][_rank]
        };
        _this3.boxAttrNodeGroup[element].children[0].getComponent(cc.Label).string = "Lv." + param.rank;
        _this3.boxAttrNodeGroup[element].children[1].getComponent(cc.Label).string = param.item.des;
        _this3.boxAttrNodeGroup[element].children[2].runAction(cc.rotateBy(0.2, 90).repeatForever());
        _this3.boxAttrNodeGroup[element].active = true;
        // console.log(element + "号打开了")
      }
    });
  },
  boxItemUIBtnClick: function boxItemUIBtnClick(eventTouch, customEventData) {
    var _selectIndex = parseInt(customEventData) - 1;
    // console.log("选择了" + _selectIndex + "号装备")
    GameApp.dataManager.equipBoxItem(_selectIndex);
    this.boxAttrNodeGroup.forEach(function (element) {
      element.active = false;
    });
    this.updateEquipShowUI();
  },
  updateEquipShowUI: function updateEquipShowUI() {
    var arr = GameApp.dataManager.getEquipShowAttr();
    for (var i in this.equipAttrNodeGroup) {
      if (arr[i] == null) {
        this.equipAttrNodeGroup[i].active = false;
      } else {
        this.equipAttrNodeGroup[i].children[0].getComponent(cc.Label).string = "Lv." + arr[i].rank;
        this.equipAttrNodeGroup[i].children[1].getComponent(cc.Label).string = arr[i].item.des;
        this.equipAttrNodeGroup[i].active = true;
      }
    }
  },
  // gasCountDownAnim() {
  //     if (this._onceGasCountDownAnim) return
  //     this._onceGasCountDownAnim = true
  // },
  onTouchBegin: function onTouchBegin(event) {
    this._shootFlag = true;
  },
  onTouchLeave: function onTouchLeave(event) {
    this._shootFlag = false;
    GameApp.eventManager.emit(EventNames.EVENT_AIM, false);
  },
  shoot: function shoot() {
    GameApp.eventManager.emit(EventNames.EVENT_AIM, true);
    GameApp.eventManager.emit(EventNames.EVENT_PLAYER_SHOOT);
  },
  updateAmoShow: function updateAmoShow() {
    this.amoUI.string = GameApp.dataManager.globalData.curAmoNum;
    GameApp.eventManager.emit(EventNames.EVENT_UPDATE_TOPBAR_SHOW);
  },
  updateGunUIShow: function updateGunUIShow(event, _gunData) {
    if (_gunData) {
      this.weaponBtnNode.getComponent(cc.Sprite).spriteFrame = GameApp.uiManager.commonAtlas.getSpriteFrame("ui_weapon_" + _gunData.weaponid);
      this.weaponBtnNode.children[1].children[0].getComponent(cc.Label).string = _gunData.name;
    }
    this.weaponBtnNode.active = event;
  },
  updateReloadUIShow: function updateReloadUIShow(event) {
    this.reloadBtnNode.active = event;
  },
  updateAllRoleNumUIShow: function updateAllRoleNumUIShow() {
    var theRank = GameApp.dataManager.globalData.allRoleArr.length;
    if (theRank == 1) {
      var theRole = GameApp.dataManager.globalData.allRoleArr[0];
      if (theRole._pbc.tag == Tags.player) {
        GameApp.uiManager.getPopup("OverPopup") == null && GameApp.uiManager.showPopup("OverPopup", function (node) {
          node.getComponent("OverPopup").init(true, theRank);
        });
      }
    }
    this.allRoleNumUI.string = theRank + " alive";
  },
  updateMipmapPlayer: function updateMipmapPlayer(event) {
    this.mipmapNode.children[2].setPosition(event);
  },
  updateMipmapBox: function updateMipmapBox(event) {},
  updateRankShow: function updateRankShow() {
    var theArr = GameApp.dataManager.globalData.inGameKillNum.concat();
    theArr.sort(function (a, b) {
      return b._killNum - a._killNum;
    });
    for (var i = 0; i < 5; i++) {
      var theName = theArr[i]._belongName;
      if (theName == GameApp.dataManager.userData.playerName) {
        theName = "<color=#0fffff>" + theArr[i]._belongName + "</color>";
      }
      this.rankGroup[i].children[0].getComponent(cc.RichText).string = theName;
      this.rankGroup[i].children[1].getComponent(cc.Label).string = theArr[i]._killNum;
    }
  },
  reloadBtnClick: function reloadBtnClick() {
    GameApp.audioManager.playEffect('click');
    if (this._reloadFlag) return;
    this._reloadTimer = GameApp.dataManager.globalData.reloadInterval;
    this._reloadFlag = true;
    GameApp.eventManager.emit(EventNames.EVENT_PLAYER_RELOAD);
  },
  weaponBtnClick: function weaponBtnClick() {
    GameApp.audioManager.playEffect('click');
    GameApp.eventManager.emit(EventNames.EVENT_PICKUP_WEAPON);
  },
  flashBtnClick: function flashBtnClick() {
    if (this._flashInCD) {
      GameApp.uiManager.showToast("Skill is on cooldown");
    } else {
      this.tipNode.active = false;
      GameApp.eventManager.emit(EventNames.EVENT_FLASH);
      this.flashBtn.children[0].active = false;
      this.flashBtn.children[1].active = true;
      this._flashTimer = GameApp.dataManager.getSkillCD();
      this._flashInCD = true;
    }
  },
  healthBtnClick: function healthBtnClick() {
    GameApp.audioManager.playEffect('click');
    if (this._healthInCD) {
      GameApp.uiManager.showToast("Skill is on cooldown");
    } else {
      GameApp.eventManager.emit(EventNames.EVENT_RESUME_HEALTH);
      this.healthBtn.children[0].active = false;
      this.healthBtn.children[1].active = true;
      this._healthTimer = GameApp.dataManager.getSkillCD();
      this._healthInCD = true;
    }
  },
  backBtnClick: function backBtnClick() {
    GameApp.uiManager.showUI('LoginUI');
  },
  soundBtnClick: function soundBtnClick() {
    GameApp.audioManager.playEffect('click');
    var onoff = !GameApp.audioManager._effectOn;
    GameApp.audioManager.setEffect(onoff);
    // GameApp.audioManager.setEffect(onoff)
    this.updateSoundBtnShow();
  },
  updateSoundBtnShow: function updateSoundBtnShow() {
    this.soundNode.children[0].active = GameApp.audioManager._effectOn;
    this.soundNode.children[1].active = !GameApp.audioManager._effectOn;
  },
  updateRecordBtnShow: function updateRecordBtnShow() {
    this.btnArr[0].active = GameApp.dataManager.globalData.recordState == RecordState.RECORD;
    this.btnArr[1].active = GameApp.dataManager.globalData.recordState == RecordState.PAUSE || GameApp.dataManager.globalData.recordState == RecordState.READY;
  },
  recordBtnClick: function recordBtnClick() {
    GameApp.audioManager.playEffect('click');
    var self = this;
    switch (GameApp.dataManager.globalData.recordState) {
      case RecordState.RECORD:
        Utils.pauseRecord(function () {
          GameApp.dataManager.changeRecordState(RecordState.PAUSE);
          self.updateRecordBtnShow();
        });
        break;
      case RecordState.PAUSE:
        Utils.resumeRecord(function () {
          GameApp.dataManager.changeRecordState(RecordState.RECORD);
          self.updateRecordBtnShow();
        });
        break;
      //预备bug情况
      case RecordState.READY:
        console.log("录屏bug了");
        break;
    }
  } // update (dt) {},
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcdWlcXEdhbWVVSS5qcyJdLCJuYW1lcyI6WyJVdGlscyIsInJlcXVpcmUiLCJjYyIsIkNsYXNzIiwiQ29tcG9uZW50IiwicHJvcGVydGllcyIsImpveXN0aWNrIiwidHlwZSIsIk5vZGUiLCJ0b29sdGlwIiwiYnRuQXJyIiwic291bmROb2RlIiwiZ2FtZVVJUGFuZWwiLCJzaG9vdEJ0biIsInJlbG9hZEJ0bk5vZGUiLCJhbW9VSSIsIkxhYmVsIiwiYWxsUm9sZU51bVVJIiwid2VhcG9uQnRuTm9kZSIsIm1pcG1hcE5vZGUiLCJwcmVwYXJlVG9wTm9kZSIsImNvdW50RG93blNwR3JvdXAiLCJTcHJpdGVGcmFtZSIsInJhbmtHcm91cCIsIl9zaG9vdEZsYWciLCJfc2hvb3RUaW1lciIsIl9yZWxvYWRGbGFnIiwiX3JlbG9hZFRpbWVyIiwiX3RoZUdhbWVCZWdpbiIsIl9wcm90ZWN0VGltZUNvdW50RG93biIsIl9vbmNlQ291bnREb3duQW5pbSIsIl9vbmNlR2FzQ291bnREb3duQW5pbSIsImdhc05vZGVVSSIsInNhZmVOb2RlIiwiZ2FzTm9kZSIsImJvb21Ob2RlIiwiX2dhc1N0YXRlIiwiX2dhc0NvdW50RG93blRpbWVyIiwiX2dhc0NvdW50RG93bkludGVydmFsIiwic2FmZUNpcmNsZSIsIl9ib3hDb3VudERvd25UaW1lciIsIl9ib3hDb3VudERvd25JbnRlcnZhbCIsIl9kcm9wVGltZSIsIl9ib29tQ291bnREb3duVGltZXIiLCJfYm9vbUNvdW50RG93bkludGVydmFsIiwidGlwTm9kZSIsImZsYXNoQnRuIiwiZmxhc2hDRFVJIiwiaGVhbHRoQnRuIiwiaGVhbHRoQ0RVSSIsIl9mbGFzaFRpbWVyIiwiX2ZsYXNoSW5DRCIsIl9oZWFsdGhUaW1lciIsIl9oZWFsdGhJbkNEIiwibWlwTm9kZSIsIl9taXBCb3hHcm91cCIsImJveEF0dHJOb2RlR3JvdXAiLCJlcXVpcEF0dHJOb2RlR3JvdXAiLCJvbkxvYWQiLCJHYW1lQXBwIiwiZXZlbnRNYW5hZ2VyIiwib24iLCJFdmVudE5hbWVzIiwiRVZFTlRfVVBEQVRFX0FNT19TSE9XIiwidXBkYXRlQW1vU2hvdyIsImJpbmQiLCJFVkVOVF9TSE9XX0dVTl9VSSIsInVwZGF0ZUd1blVJU2hvdyIsIkVWRU5UX1NIT1dfUkVMT0FEX1VJIiwidXBkYXRlUmVsb2FkVUlTaG93IiwiRVZFTlRfU0hPV19BTExST0xFTlVNX1VJIiwidXBkYXRlQWxsUm9sZU51bVVJU2hvdyIsIkVWRU5UX0dBTUVfQkVHSU4iLCJnYW1lQmVnaW4iLCJFVkVOVF9VUERBVEVfTUlQTUFQX1BMQVlFUiIsInVwZGF0ZU1pcG1hcFBsYXllciIsIkVWRU5UX1VQREFURV9SQU5LX1NIT1ciLCJ1cGRhdGVSYW5rU2hvdyIsIkVWRU5UX05PVFlGWV9CT1hfRElTTUlTUyIsIm5vdGlmeUJveERpc21pc3MiLCJFVkVOVF9OT1RZRllfQk9PTV9ESVNNSVNTIiwibm90aWZ5Qm9vbURpc21pc3MiLCJFVkVOVF9TSE9XX0JPWElURU0iLCJzaG93Qm94SXRlbVVJIiwiRXZlbnRUeXBlIiwiVE9VQ0hfU1RBUlQiLCJvblRvdWNoQmVnaW4iLCJUT1VDSF9FTkQiLCJvblRvdWNoTGVhdmUiLCJUT1VDSF9DQU5DRUwiLCJjaGlsZHJlbiIsInJ1bkFjdGlvbiIsInJvdGF0ZUJ5IiwicmVwZWF0Rm9yZXZlciIsImRhdGFNYW5hZ2VyIiwidXNlckRhdGEiLCJpc0ZpcnN0UGxheSIsImFjdGl2ZSIsInNlcXVlbmNlIiwibW92ZVRvIiwidjIiLCJ1cGRhdGVTb3VuZEJ0blNob3ciLCJvbkRlc3Ryb3kiLCJyZW1vdmVMaXN0ZW5lciIsImluaXQiLCJfY2hvb3NlVHlwZSIsIl9iaWxpIiwiX3NwZWVkVXBKdW1wIiwidWlNYW5hZ2VyIiwic2hvd0dhbWUiLCJub2RlIiwiZ2V0Q29tcG9uZW50Iiwic2hvd1RvYXN0IiwidXBkYXRlIiwiZHQiLCJnbG9iYWxEYXRhIiwic2hvb3RJbnRlcnZhbCIsInNob290IiwicmVsb2FkQW1vIiwiZ2FzQ291bnREb3duIiwiYm94Q291bnREb3duIiwiYm9vbUNvdW50RG93biIsImR1bGVGbGFzaCIsImR1bGVIZWFsdGgiLCJwcm90ZWN0Q2NvdW50RG93biIsInN0cmluZyIsIk1hdGgiLCJmbG9vciIsInByb3RlY3RDY291bnREb3duQW5pbSIsIlNwcml0ZSIsInNwcml0ZUZyYW1lIiwiZW1pdCIsIkVWRU5UX1RIRUdBTUVTVEFSVCIsIl90aGlzIiwiYXVkaW9NYW5hZ2VyIiwicGxheUVmZmVjdCIsInNlcSIsInNjYWxlVG8iLCJkZWxheVRpbWUiLCJjYWxsRnVuYyIsInF1aWV0R2FzU3RhdGUiLCJyZWZyZXNoQ2lyY2xlQW5kQ0QiLCJyZWR1Y2VDaXJjbGVBbmRUaXAiLCJSaWNoVGV4dCIsIndpZHRoIiwiaGVpZ2h0IiwidGhlV2lkdGgiLCJzZXRQb3NpdGlvbiIsInBvc2l0aW9uIiwiVG9vbHMiLCJwb2ludE9mUmFuZG9tIiwic3Bhd24iLCJmYWRlSW4iLCJmYWRlT3V0IiwicmVwZWF0IiwiRVZFTlRfVVBEQVRFX0dBU19TSE9XIiwic2FmZVBvc2l0aW9uIiwiaXNJbnRlcnNlY3QiLCJhYnMiLCJrIiwieSIsIngiLCJ4X29mZiIsInBhcnNlRmxvYXQiLCJzcXJ0IiwiZHJvcEJveCIsImRyb3BCb29tIiwiX3RoaXMyIiwidGhlTnVtQXJyIiwiX2xvb3AiLCJpIiwic2hvd0dhbWVPYmplY3QiLCJwdXNoIiwidGhlUG9zIiwicGFyYW1Qb3MiLCJjb252ZXJ0VG9Ob2RlU3BhY2VBUiIsImNvbnZlcnRUb1dvcmxkU3BhY2VBUiIsIkVWRU5UX0RST1BfQk9YIiwiRVZFTlRfRFJPUF9CT09NIiwiX2luZGV4IiwicGFyc2VJbnQiLCJkZXN0cm95IiwiX3RoaXMzIiwiZm9yRWFjaCIsImVsZW1lbnQiLCJhcnIiLCJyYW5kTnVtIiwicmFuZG9tTnVtIiwicmFuZEFyciIsImdldFJhbmRvbUFtb3VudEVsZW1lbnRVblJlcGVhdCIsIm5vZGVBcnIiLCJfcmFuayIsImdldEl0ZW1BdHRyQXJyIiwicmFuayIsInBhcmFtIiwiaXRlbSIsIkl0ZW1BdHRyIiwiZGVzIiwiYm94SXRlbVVJQnRuQ2xpY2siLCJldmVudFRvdWNoIiwiY3VzdG9tRXZlbnREYXRhIiwiX3NlbGVjdEluZGV4IiwiZXF1aXBCb3hJdGVtIiwidXBkYXRlRXF1aXBTaG93VUkiLCJnZXRFcXVpcFNob3dBdHRyIiwiZXZlbnQiLCJFVkVOVF9BSU0iLCJFVkVOVF9QTEFZRVJfU0hPT1QiLCJjdXJBbW9OdW0iLCJFVkVOVF9VUERBVEVfVE9QQkFSX1NIT1ciLCJfZ3VuRGF0YSIsImNvbW1vbkF0bGFzIiwiZ2V0U3ByaXRlRnJhbWUiLCJ3ZWFwb25pZCIsIm5hbWUiLCJ0aGVSYW5rIiwiYWxsUm9sZUFyciIsImxlbmd0aCIsInRoZVJvbGUiLCJfcGJjIiwidGFnIiwiVGFncyIsInBsYXllciIsImdldFBvcHVwIiwic2hvd1BvcHVwIiwidXBkYXRlTWlwbWFwQm94IiwidGhlQXJyIiwiaW5HYW1lS2lsbE51bSIsImNvbmNhdCIsInNvcnQiLCJhIiwiYiIsIl9raWxsTnVtIiwidGhlTmFtZSIsIl9iZWxvbmdOYW1lIiwicGxheWVyTmFtZSIsInJlbG9hZEJ0bkNsaWNrIiwicmVsb2FkSW50ZXJ2YWwiLCJFVkVOVF9QTEFZRVJfUkVMT0FEIiwid2VhcG9uQnRuQ2xpY2siLCJFVkVOVF9QSUNLVVBfV0VBUE9OIiwiZmxhc2hCdG5DbGljayIsIkVWRU5UX0ZMQVNIIiwiZ2V0U2tpbGxDRCIsImhlYWx0aEJ0bkNsaWNrIiwiRVZFTlRfUkVTVU1FX0hFQUxUSCIsImJhY2tCdG5DbGljayIsInNob3dVSSIsInNvdW5kQnRuQ2xpY2siLCJvbm9mZiIsIl9lZmZlY3RPbiIsInNldEVmZmVjdCIsInVwZGF0ZVJlY29yZEJ0blNob3ciLCJyZWNvcmRTdGF0ZSIsIlJlY29yZFN0YXRlIiwiUkVDT1JEIiwiUEFVU0UiLCJSRUFEWSIsInJlY29yZEJ0bkNsaWNrIiwic2VsZiIsInBhdXNlUmVjb3JkIiwiY2hhbmdlUmVjb3JkU3RhdGUiLCJyZXN1bWVSZWNvcmQiLCJjb25zb2xlIiwibG9nIl0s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V0FBVyxJQUFJQyxXQUFXLENBQUNHLEtBQU07RUFDaEssQ0FBQztFQUNEQyxjQUFjLFdBQUFBLGVBQUEsRUFBRztJQUNidk0sT0FBTyxDQUFDMkUsWUFBWSxDQUFDQyxVQUFVLENBQUMsT0FBTyxDQUFDO0lBQ3hDLElBQUk0SCxJQUFJLEdBQUcsSUFBSTtJQUNmLFFBQVF4TSxPQUFPLENBQUNtQyxXQUFXLENBQUNxQixVQUFVLENBQUMwSSxXQUFXO01BQzlDLEtBQUtDLFdBQVcsQ0FBQ0MsTUFBTTtRQUFFL1AsS0FBSyxDQUFDb1EsV0FBVyxDQUFDLFlBQVk7VUFDbkR6TSxPQUFPLENBQUNtQyxXQUFXLENBQUN1SyxpQkFBaUIsQ0FBQ1AsV0FBVyxDQUFDRSxLQUFLLENBQUM7VUFDeERHLElBQUksQ0FBQ1AsbUJBQW1CLEVBQUU7UUFDOUIsQ0FBQyxDQUFDO1FBQUU7TUFDSixLQUFLRSxXQUFXLENBQUNFLEtBQUs7UUFBRWhRLEtBQUssQ0FBQ3NRLFlBQVksQ0FBQyxZQUFZO1VBQ25EM00sT0FBTyxDQUFDbUMsV0FBVyxDQUFDdUssaUJBQWlCLENBQUNQLFdBQVcsQ0FBQ0MsTUFBTSxDQUFDO1VBQ3pESSxJQUFJLENBQUNQLG1CQUFtQixFQUFFO1FBQzlCLENBQUMsQ0FBQztRQUFFO01BQ0o7TUFDQSxLQUFLRSxXQUFXLENBQUNHLEtBQUs7UUFBRU0sT0FBTyxDQUFDQyxHQUFHLENBQUMsUUFBUSxDQUFDO1FBQUU7SUFBTTtFQUU3RCxDQUFDLENBQ0Q7QUFDSixDQUFDLENBQUMiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImNvbnN0IFV0aWxzID0gcmVxdWlyZShcIlV0aWxzXCIpXHJcbmNjLkNsYXNzKHtcclxuICAgIGV4dGVuZHM6IGNjLkNvbXBvbmVudCxcclxuXHJcbiAgICBwcm9wZXJ0aWVzOiB7XHJcbiAgICAgICAgam95c3RpY2s6IHtcclxuICAgICAgICAgICAgZGVmYXVsdDogbnVsbCxcclxuICAgICAgICAgICAgdHlwZTogY2MuTm9kZSxcclxuICAgICAgICAgICAgdG9vbHRpcDogJ+aRh+adhueahOiEmuacrCdcclxuICAgICAgICB9LFxyXG4gICAgICAgIGJ0bkFycjoge1xyXG4gICAgICAgICAgICBkZWZhdWx0OiBbXSxcclxuICAgICAgICAgICAgdHlwZTogW2NjLk5vZGVdLFxyXG4gICAgICAgIH0sXHJcbiAgICAgICAgc291bmROb2RlOiBjYy5Ob2RlLFxyXG4gICAgICAgIGdhbWVVSVBhbmVsOiBjYy5Ob2RlLFxyXG4gICAgICAgIHNob290QnRuOiBjYy5Ob2RlLFxyXG4gICAgICAgIHJlbG9hZEJ0bk5vZGU6IGNjLk5vZGUsXHJcbiAgICAgICAgYW1vVUk6IGNjLkxhYmVsLFxyXG4gICAgICAgIGFsbFJvbGVOdW1VSTogY2MuTGFiZWwsXHJcbiAgICAgICAgd2VhcG9uQnRuTm9kZTogY2MuTm9kZSxcclxuICAgICAgICBtaXBtYXBOb2RlOiBjYy5Ob2RlLFxyXG5cclxuICAgICAgICBwcmVwYXJlVG9wTm9kZTogY2MuTm9kZSxcclxuICAgICAgICAvLyByZWFkQWN0U3A6IGNjLlNwcml0ZUZyYW1lLFxyXG4gICAgICAgIGNvdW50RG93blNwR3JvdXA6IFtjYy5TcHJpdGVGcmFtZV0sXHJcbiAgICAgICAgcmFua0dyb3VwOiBbY2MuTm9kZV0sXHJcbiAgICAgICAgX3Nob290RmxhZzogZmFsc2UsXHJcbiAgICAgICAgX3Nob290VGltZXI6IDAsXHJcbiAgICAgICAgX3JlbG9hZEZsYWc6IGZhbHNlLFxyXG4gICAgICAgIF9yZWxvYWRUaW1lcjogMCxcclxuXHJcbiAgICAgICAgX3RoZUdhbWVCZWdpbjogZmFsc2UsXHJcbiAgICAgICAgX3Byb3RlY3RUaW1lQ291bnREb3duOiA4LFxyXG4gICAgICAgIF9vbmNlQ291bnREb3duQW5pbTogZmFsc2UsXHJcbiAgICAgICAgX29uY2VHYXNDb3VudERvd25BbmltOiBmYWxzZSxcclxuICAgICAgICBnYXNOb2RlVUk6IGNjLk5vZGUsXHJcbiAgICAgICAgc2FmZU5vZGU6IGNjLk5vZGUsXHJcbiAgICAgICAgZ2FzTm9kZTogY2MuTm9kZSxcclxuICAgICAgICBib29tTm9kZTogY2MuTm9kZSxcclxuICAgICAgICBfZ2FzU3RhdGU6IDAsLy8w5piv5LiN5Yqo5ZyILOS4jeeOsOaXtuOAgjHmmK/nlLvlnIgs5YCS6K6h5pe244CCMuaYr+e8qeWciCzmj5DnpLrlrZfjgIJcclxuICAgICAgICBfZ2FzQ291bnREb3duVGltZXI6IDQwLFxyXG4gICAgICAgIF9nYXNDb3VudERvd25JbnRlcnZhbDogMjAsXHJcbiAgICAgICAgc2FmZUNpcmNsZTogMTUwLFxyXG4gICAgICAgIF9ib3hDb3VudERvd25UaW1lcjogMjAsXHJcbiAgICAgICAgX2JveENvdW50RG93bkludGVydmFsOiA1MCxcclxuICAgICAgICBfZHJvcFRpbWU6IDAsXHJcbiAgICAgICAgX2Jvb21Db3VudERvd25UaW1lcjogMzAsXHJcbiAgICAgICAgX2Jvb21Db3VudERvd25JbnRlcnZhbDogNTAsXHJcbiAgICAgICAgdGlwTm9kZTogY2MuTm9kZSxcclxuICAgICAgICBmbGFzaEJ0bjogY2MuTm9kZSxcclxuICAgICAgICBmbGFzaENEVUk6IGNjLkxhYmVsLFxyXG4gICAgICAgIGhlYWx0aEJ0bjogY2MuTm9kZSxcclxuICAgICAgICBoZWFsdGhDRFVJOiBjYy5MYWJlbCxcclxuICAgICAgICBfZmxhc2hUaW1lcjogMCxcclxuICAgICAgICBfZmxhc2hJbkNEOiBmYWxzZSxcclxuICAgICAgICBfaGVhbHRoVGltZXI6IDAsXHJcbiAgICAgICAgX2hlYWx0aEluQ0Q6IGZhbHNlLFxyXG5cclxuICAgICAgICBtaXBOb2RlOiBjYy5Ob2RlLFxyXG4gICAgICAgIF9taXBCb3hHcm91cDogW10sXHJcbiAgICAgICAgYm94QXR0ck5vZGVHcm91cDogW2NjLk5vZGVdLFxyXG4gICAgICAgIGVxdWlwQXR0ck5vZGVHcm91cDogW2NjLk5vZGVdLFxyXG4gICAgfSxcclxuXHJcbiAgICBvbkxvYWQoKSB7XHJcbiAgICAgICAgdGhpcy5fZ2FzU3RhdGUgPSAwXHJcbiAgICAgICAgdGhpcy5fZ2FzQ291bnREb3duVGltZXIgPSA0MFxyXG4gICAgICAgIHRoaXMuX2dhc0NvdW50RG93bkludGVydmFsID0gMjBcclxuICAgICAgICB0aGlzLnNhZmVDaXJjbGUgPSAxNTBcclxuICAgICAgICB0aGlzLl9ib3hDb3VudERvd25UaW1lciA9IDIwXHJcbiAgICAgICAgdGhpcy5fYm94Q291bnREb3duSW50ZXJ2YWwgPSA1MFxyXG5cclxuICAgICAgICB0aGlzLl9ib29tQ291bnREb3duVGltZXIgPSAzMFxyXG4gICAgICAgIHRoaXMuX2Jvb21Db3VudERvd25JbnRlcnZhbCA9IDUwXHJcblxyXG4gICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLm9uKEV2ZW50TmFtZXMuRVZFTlRfVVBEQVRFX0FNT19TSE9XLCB0aGlzLnVwZGF0ZUFtb1Nob3cuYmluZCh0aGlzKSlcclxuICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5vbihFdmVudE5hbWVzLkVWRU5UX1NIT1dfR1VOX1VJLCB0aGlzLnVwZGF0ZUd1blVJU2hvdy5iaW5kKHRoaXMpKVxyXG4gICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLm9uKEV2ZW50TmFtZXMuRVZFTlRfU0hPV19SRUxPQURfVUksIHRoaXMudXBkYXRlUmVsb2FkVUlTaG93LmJpbmQodGhpcykpXHJcbiAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIub24oRXZlbnROYW1lcy5FVkVOVF9TSE9XX0FMTFJPTEVOVU1fVUksIHRoaXMudXBkYXRlQWxsUm9sZU51bVVJU2hvdy5iaW5kKHRoaXMpKVxyXG5cclxuICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5vbihFdmVudE5hbWVzLkVWRU5UX0dBTUVfQkVHSU4sIHRoaXMuZ2FtZUJlZ2luLmJpbmQodGhpcykpXHJcbiAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIub24oRXZlbnROYW1lcy5FVkVOVF9VUERBVEVfTUlQTUFQX1BMQVlFUiwgdGhpcy51cGRhdGVNaXBtYXBQbGF5ZXIuYmluZCh0aGlzKSlcclxuICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5vbihFdmVudE5hbWVzLkVWRU5UX1VQREFURV9SQU5LX1NIT1csIHRoaXMudXBkYXRlUmFua1Nob3cuYmluZCh0aGlzKSlcclxuICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5vbihFdmVudE5hbWVzLkVWRU5UX05PVFlGWV9CT1hfRElTTUlTUywgdGhpcy5ub3RpZnlCb3hEaXNtaXNzLmJpbmQodGhpcykpXHJcbiAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIub24oRXZlbnROYW1lcy5FVkVOVF9OT1RZRllfQk9PTV9ESVNNSVNTLCB0aGlzLm5vdGlmeUJvb21EaXNtaXNzLmJpbmQodGhpcykpXHJcbiAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIub24oRXZlbnROYW1lcy5FVkVOVF9TSE9XX0JPWElURU0sIHRoaXMuc2hvd0JveEl0ZW1VSS5iaW5kKHRoaXMpKVxyXG4gICAgICAgIHRoaXMuc2hvb3RCdG4ub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfU1RBUlQsIHRoaXMub25Ub3VjaEJlZ2luLCB0aGlzKTtcclxuICAgICAgICB0aGlzLnNob290QnRuLm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX0VORCwgdGhpcy5vblRvdWNoTGVhdmUsIHRoaXMpO1xyXG4gICAgICAgIHRoaXMuc2hvb3RCdG4ub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfQ0FOQ0VMLCB0aGlzLm9uVG91Y2hMZWF2ZSwgdGhpcyk7XHJcbiAgICAgICAgdGhpcy53ZWFwb25CdG5Ob2RlLmNoaWxkcmVuWzBdLnJ1bkFjdGlvbihjYy5yb3RhdGVCeSgwLjIsIDkwKS5yZXBlYXRGb3JldmVyKCkpXHJcbiAgICAgICAgaWYgKEdhbWVBcHAuZGF0YU1hbmFnZXIudXNlckRhdGEuaXNGaXJzdFBsYXkpIHtcclxuICAgICAgICAgICAgdGhpcy50aXBOb2RlLmFjdGl2ZSA9IHRydWVcclxuICAgICAgICAgICAgdGhpcy50aXBOb2RlLmNoaWxkcmVuWzBdLnJ1bkFjdGlvbihjYy5zZXF1ZW5jZShjYy5tb3ZlVG8oMC41LCBjYy52MigwLCAxMCkpLCBjYy5tb3ZlVG8oMC41LCBjYy52MigwLCAtMTApKSkucmVwZWF0Rm9yZXZlcigpKVxyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLnVwZGF0ZVNvdW5kQnRuU2hvdygpXHJcbiAgICB9LFxyXG4gICAgb25EZXN0cm95KCkge1xyXG4gICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLnJlbW92ZUxpc3RlbmVyKEV2ZW50TmFtZXMuRVZFTlRfVVBEQVRFX0FNT19TSE9XKVxyXG4gICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLnJlbW92ZUxpc3RlbmVyKEV2ZW50TmFtZXMuRVZFTlRfU0hPV19HVU5fVUkpXHJcbiAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIucmVtb3ZlTGlzdGVuZXIoRXZlbnROYW1lcy5FVkVOVF9TSE9XX1JFTE9BRF9VSSlcclxuICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5yZW1vdmVMaXN0ZW5lcihFdmVudE5hbWVzLkVWRU5UX1NIT1dfQUxMUk9MRU5VTV9VSSlcclxuXHJcbiAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIucmVtb3ZlTGlzdGVuZXIoRXZlbnROYW1lcy5FVkVOVF9HQU1FX0JFR0lOKVxyXG4gICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLnJlbW92ZUxpc3RlbmVyKEV2ZW50TmFtZXMuRVZFTlRfVVBEQVRFX01JUE1BUF9QTEFZRVIpXHJcbiAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIucmVtb3ZlTGlzdGVuZXIoRXZlbnROYW1lcy5FVkVOVF9VUERBVEVfUkFOS19TSE9XKVxyXG4gICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLnJlbW92ZUxpc3RlbmVyKEV2ZW50TmFtZXMuRVZFTlRfTk9UWUZZX0JPWF9ESVNNSVNTKVxyXG4gICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLnJlbW92ZUxpc3RlbmVyKEV2ZW50TmFtZXMuRVZFTlRfTk9UWUZZX0JPT01fRElTTUlTUylcclxuICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5yZW1vdmVMaXN0ZW5lcihFdmVudE5hbWVzLkVWRU5UX1NIT1dfQk9YSVRFTSlcclxuXHJcbiAgICB9LFxyXG4gICAgaW5pdChfY2hvb3NlVHlwZSwgX2JpbGksIF9zcGVlZFVwSnVtcCkge1xyXG4gICAgICAgIEdhbWVBcHAudWlNYW5hZ2VyLnNob3dHYW1lKCdHYW1lTWFwJywgKG5vZGUpID0+IHtcclxuICAgICAgICAgICAgbm9kZS5nZXRDb21wb25lbnQoXCJHYW1lTWFwXCIpLmluaXQoX2Nob29zZVR5cGUsIF9iaWxpLCBfc3BlZWRVcEp1bXApXHJcbiAgICAgICAgfSlcclxuICAgICAgICBHYW1lQXBwLnVpTWFuYWdlci5zaG93VG9hc3QoXCJGaW5kIGEgd2VhcG9uIHF1aWNrbHkgYWZ0ZXIgbGFuZGluZ1wiKVxyXG5cclxuICAgIH0sXHJcblxyXG4gICAgZ2FtZUJlZ2luKCkge1xyXG4gICAgICAgIHRoaXMuX3RoZUdhbWVCZWdpbiA9IHRydWVcclxuICAgICAgICB0aGlzLmdhbWVVSVBhbmVsLmFjdGl2ZSA9IHRydWVcclxuICAgIH0sXHJcbiAgICB1cGRhdGUoZHQpIHtcclxuICAgICAgICB0aGlzLl9zaG9vdFRpbWVyIC09IGR0XHJcbiAgICAgICAgaWYgKHRoaXMuX3Nob290RmxhZyAmJiB0aGlzLl9zaG9vdFRpbWVyIDwgMCAmJiAhdGhpcy5fcmVsb2FkRmxhZykge1xyXG4gICAgICAgICAgICB0aGlzLl9zaG9vdFRpbWVyID0gR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLnNob290SW50ZXJ2YWxcclxuICAgICAgICAgICAgdGhpcy5zaG9vdCgpXHJcbiAgICAgICAgfVxyXG4gICAgICAgIGlmICh0aGlzLl9yZWxvYWRGbGFnKSB7XHJcbiAgICAgICAgICAgIHRoaXMuX3JlbG9hZFRpbWVyIC09IGR0XHJcbiAgICAgICAgICAgIGlmICh0aGlzLl9yZWxvYWRGbGFnICYmIHRoaXMuX3JlbG9hZFRpbWVyIDwgMCkge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5fcmVsb2FkRmxhZyA9IGZhbHNlXHJcbiAgICAgICAgICAgICAgICBHYW1lQXBwLmRhdGFNYW5hZ2VyLnJlbG9hZEFtbygpXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICAgICAgdGhpcy5nYXNDb3VudERvd24oZHQpXHJcbiAgICAgICAgdGhpcy5ib3hDb3VudERvd24oZHQpXHJcbiAgICAgICAgdGhpcy5ib29tQ291bnREb3duKGR0KVxyXG4gICAgICAgIHRoaXMuZHVsZUZsYXNoKGR0KVxyXG4gICAgICAgIHRoaXMuZHVsZUhlYWx0aChkdClcclxuXHJcbiAgICAgICAgaWYgKCF0aGlzLl90aGVHYW1lQmVnaW4pIHJldHVyblxyXG4gICAgICAgIHRoaXMucHJvdGVjdENjb3VudERvd24oZHQpXHJcbiAgICB9LFxyXG4gICAgZHVsZUZsYXNoKGR0KSB7XHJcbiAgICAgICAgdGhpcy5fZmxhc2hUaW1lciAtPSBkdFxyXG4gICAgICAgIGlmICh0aGlzLl9mbGFzaFRpbWVyIDwgMCkge1xyXG4gICAgICAgICAgICB0aGlzLl9mbGFzaEluQ0QgPSBmYWxzZVxyXG4gICAgICAgICAgICB0aGlzLmZsYXNoQnRuLmNoaWxkcmVuWzBdLmFjdGl2ZSA9IHRydWVcclxuICAgICAgICAgICAgdGhpcy5mbGFzaEJ0bi5jaGlsZHJlblsxXS5hY3RpdmUgPSBmYWxzZVxyXG4gICAgICAgIH1cclxuICAgICAgICBpZiAodGhpcy5fZmxhc2hJbkNEKSB7XHJcbiAgICAgICAgICAgIHRoaXMuZmxhc2hDRFVJLnN0cmluZyA9IE1hdGguZmxvb3IodGhpcy5fZmxhc2hUaW1lcilcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICB0aGlzLmZsYXNoQ0RVSS5zdHJpbmcgPSBcIlwiXHJcbiAgICAgICAgfVxyXG4gICAgfSxcclxuICAgIGR1bGVIZWFsdGgoZHQpIHtcclxuICAgICAgICB0aGlzLl9oZWFsdGhUaW1lciAtPSBkdFxyXG4gICAgICAgIGlmICh0aGlzLl9oZWFsdGhUaW1lciA8IDApIHtcclxuICAgICAgICAgICAgdGhpcy5faGVhbHRoSW5DRCA9IGZhbHNlXHJcbiAgICAgICAgICAgIHRoaXMuaGVhbHRoQnRuLmNoaWxkcmVuWzBdLmFjdGl2ZSA9IHRydWVcclxuICAgICAgICAgICAgdGhpcy5oZWFsdGhCdG4uY2hpbGRyZW5bMV0uYWN0aXZlID0gZmFsc2VcclxuICAgICAgICB9XHJcbiAgICAgICAgaWYgKHRoaXMuX2hlYWx0aEluQ0QpIHtcclxuICAgICAgICAgICAgdGhpcy5oZWFsdGhDRFVJLnN0cmluZyA9IE1hdGguZmxvb3IodGhpcy5faGVhbHRoVGltZXIpXHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgdGhpcy5oZWFsdGhDRFVJLnN0cmluZyA9IFwiXCJcclxuICAgICAgICB9XHJcbiAgICB9LFxyXG4gICAgcHJvdGVjdENjb3VudERvd24oZHQpIHtcclxuICAgICAgICB0aGlzLl9wcm90ZWN0VGltZUNvdW50RG93biAtPSBkdFxyXG4gICAgICAgIGlmICh0aGlzLl9wcm90ZWN0VGltZUNvdW50RG93biA8IDYpIHtcclxuICAgICAgICAgICAgdGhpcy5wcmVwYXJlVG9wTm9kZS5jaGlsZHJlblsxXS5hY3RpdmUgPSB0cnVlXHJcbiAgICAgICAgICAgIHRoaXMucHJvdGVjdENjb3VudERvd25BbmltKClcclxuICAgICAgICAgICAgdGhpcy5wcmVwYXJlVG9wTm9kZS5jaGlsZHJlblsxXS5nZXRDb21wb25lbnQoY2MuU3ByaXRlKS5zcHJpdGVGcmFtZSA9IHRoaXMuY291bnREb3duU3BHcm91cFtNYXRoLmZsb29yKHRoaXMuX3Byb3RlY3RUaW1lQ291bnREb3duIC0gMSldXHJcbiAgICAgICAgfVxyXG4gICAgICAgIGlmIChNYXRoLmZsb29yKHRoaXMuX3Byb3RlY3RUaW1lQ291bnREb3duKSA8PSAwKSB7XHJcbiAgICAgICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLmVtaXQoRXZlbnROYW1lcy5FVkVOVF9USEVHQU1FU1RBUlQpXHJcbiAgICAgICAgICAgIHRoaXMucHJlcGFyZVRvcE5vZGUuYWN0aXZlID0gZmFsc2VcclxuICAgICAgICAgICAgdGhpcy5fdGhlR2FtZUJlZ2luID0gZmFsc2VcclxuICAgICAgICB9XHJcbiAgICB9LFxyXG4gICAgcHJvdGVjdENjb3VudERvd25BbmltKCkge1xyXG4gICAgICAgIGlmICh0aGlzLl9vbmNlQ291bnREb3duQW5pbSkgcmV0dXJuXHJcbiAgICAgICAgdGhpcy5fb25jZUNvdW50RG93bkFuaW0gPSB0cnVlXHJcbiAgICAgICAgR2FtZUFwcC5hdWRpb01hbmFnZXIucGxheUVmZmVjdCgnd2FpdFNjZW5lQ3V0RG93bicpXHJcbiAgICAgICAgdmFyIHNlcSA9IGNjLnNlcXVlbmNlKGNjLnNjYWxlVG8oMC4yLCAxLjUpLCBjYy5zY2FsZVRvKDAuMywgMSksIGNjLmRlbGF5VGltZSgwLjUpLCBjYy5jYWxsRnVuYygoKSA9PiB7XHJcbiAgICAgICAgICAgIHRoaXMuX29uY2VDb3VudERvd25BbmltID0gZmFsc2VcclxuICAgICAgICB9KSlcclxuICAgICAgICB0aGlzLnByZXBhcmVUb3BOb2RlLmNoaWxkcmVuWzFdLnJ1bkFjdGlvbihzZXEpXHJcbiAgICB9LFxyXG4gICAgZ2FzQ291bnREb3duKGR0KSB7XHJcbiAgICAgICAgdGhpcy5fZ2FzQ291bnREb3duVGltZXIgLT0gZHRcclxuICAgICAgICAvLzDmmK/kuI3liqjlnIgs5LiN546w5pe244CCMeaYr+eUu+WciCzlgJLorqHml7bjgIIy5piv57yp5ZyILOaPkOekuuWtl+OAglxyXG4gICAgICAgIHN3aXRjaCAodGhpcy5fZ2FzU3RhdGUpIHtcclxuICAgICAgICAgICAgY2FzZSAwOiB0aGlzLnF1aWV0R2FzU3RhdGUoKTsgYnJlYWs7XHJcbiAgICAgICAgICAgIGNhc2UgMTogdGhpcy5yZWZyZXNoQ2lyY2xlQW5kQ0QoZHQpOyBicmVhaztcclxuICAgICAgICAgICAgY2FzZSAyOiB0aGlzLnJlZHVjZUNpcmNsZUFuZFRpcChkdCk7IGJyZWFrO1xyXG4gICAgICAgIH1cclxuICAgIH0sXHJcblxyXG4gICAgcXVpZXRHYXNTdGF0ZSgpIHtcclxuICAgICAgICBpZiAodGhpcy5fZ2FzQ291bnREb3duVGltZXIgPCAxNikge1xyXG4gICAgICAgICAgICB0aGlzLmdhc05vZGVVSS5jaGlsZHJlblswXS5hY3RpdmUgPSB0cnVlXHJcbiAgICAgICAgICAgIHRoaXMuZ2FzTm9kZVVJLmNoaWxkcmVuWzFdLmFjdGl2ZSA9IHRydWVcclxuICAgICAgICAgICAgdGhpcy5nYXNOb2RlVUkuY2hpbGRyZW5bMl0uYWN0aXZlID0gZmFsc2VcclxuICAgICAgICAgICAgdGhpcy5nYXNOb2RlVUkuY2hpbGRyZW5bM10uZ2V0Q29tcG9uZW50KGNjLlJpY2hUZXh0KS5zdHJpbmcgPSBcIlBvaXNvbiBHYXMgQ291bnRkb3duXCJcclxuICAgICAgICAgICAgdGhpcy5nYXNOb2RlVUkuYWN0aXZlID0gdHJ1ZVxyXG4gICAgICAgICAgICB0aGlzLnNhZmVOb2RlLmNoaWxkcmVuWzBdLmFjdGl2ZSA9IHRydWVcclxuICAgICAgICAgICAgdGhpcy5zYWZlTm9kZS5jaGlsZHJlblswXS53aWR0aCA9IHRoaXMuc2FmZU5vZGUuY2hpbGRyZW5bMF0uaGVpZ2h0ID0gdGhpcy5zYWZlQ2lyY2xlICsgNVxyXG4gICAgICAgICAgICB2YXIgdGhlV2lkdGggPSB0aGlzLmdhc05vZGUud2lkdGhcclxuICAgICAgICAgICAgaWYgKHRoZVdpZHRoID09IDMwMCkge1xyXG4gICAgICAgICAgICAgICAgdGhlV2lkdGggPSAyMDRcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBpZiAodGhpcy5zYWZlQ2lyY2xlID09IDApIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuc2FmZU5vZGUuc2V0UG9zaXRpb24odGhpcy5nYXNOb2RlLnBvc2l0aW9uKVxyXG4gICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5zYWZlTm9kZS5zZXRQb3NpdGlvbihUb29scy5wb2ludE9mUmFuZG9tKHRoaXMuc2FmZU5vZGUucG9zaXRpb24sIHRoZVdpZHRoIC8gMiwgdGhpcy5zYWZlQ2lyY2xlIC8gMikpXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgdGhpcy5zYWZlTm9kZS53aWR0aCA9IHRoaXMuc2FmZU5vZGUuaGVpZ2h0ID0gdGhpcy5zYWZlQ2lyY2xlXHJcbiAgICAgICAgICAgIEdhbWVBcHAuYXVkaW9NYW5hZ2VyLnBsYXlFZmZlY3QoJ2dhc0FsZXJ0JylcclxuICAgICAgICAgICAgR2FtZUFwcC5hdWRpb01hbmFnZXIucGxheUVmZmVjdCgnbm90aWNlR2FzQ29taW5nJylcclxuICAgICAgICAgICAgdGhpcy5zYWZlTm9kZS5jaGlsZHJlblswXS5ydW5BY3Rpb24oY2Muc2VxdWVuY2UoY2Muc3Bhd24oY2Muc2NhbGVUbygwLCAxKSwgY2MuZmFkZUluKDApKSwgY2Muc3Bhd24oY2Muc2NhbGVUbygxLCAxLjMpLCBjYy5mYWRlT3V0KDEpKSkucmVwZWF0KDIpKVxyXG4gICAgICAgICAgICB0aGlzLl9nYXNTdGF0ZSA9IDFcclxuICAgICAgICAgICAgLy8gR2FtZUFwcC5ldmVudE1hbmFnZXIuZW1pdChFdmVudE5hbWVzLkVWRU5UX1VQREFURV9HQVNfU0hPVywgMSwgdGhpcy5zYWZlQ2lyY2xlKVxyXG4gICAgICAgIH1cclxuICAgIH0sXHJcbiAgICByZWZyZXNoQ2lyY2xlQW5kQ0QoZHQpIHtcclxuICAgICAgICB0aGlzLmdhc05vZGVVSS5jaGlsZHJlblswXS5nZXRDb21wb25lbnQoY2MuUmljaFRleHQpLnN0cmluZyA9IE1hdGguZmxvb3IodGhpcy5fZ2FzQ291bnREb3duVGltZXIpICsgXCJzXCJcclxuICAgICAgICBpZiAodGhpcy5fZ2FzQ291bnREb3duVGltZXIgPCAwKSB7XHJcblxyXG4gICAgICAgICAgICB0aGlzLmdhc05vZGVVSS5jaGlsZHJlblswXS5hY3RpdmUgPSBmYWxzZVxyXG4gICAgICAgICAgICB0aGlzLmdhc05vZGVVSS5jaGlsZHJlblsxXS5hY3RpdmUgPSBmYWxzZVxyXG4gICAgICAgICAgICB0aGlzLmdhc05vZGVVSS5jaGlsZHJlblsyXS5hY3RpdmUgPSB0cnVlXHJcbiAgICAgICAgICAgIHRoaXMuZ2FzTm9kZVVJLmNoaWxkcmVuWzNdLmdldENvbXBvbmVudChjYy5SaWNoVGV4dCkuc3RyaW5nID0gXCI8Y29sb3I9IzBmZmZmZj5Qb2lzb24gZ2FzIGlzIHNwcmVhZGluZzwvY29sb3I+XCJcclxuICAgICAgICAgICAgR2FtZUFwcC5hdWRpb01hbmFnZXIucGxheUVmZmVjdCgnbm90aWNlR2FzRGlmZnVzaW9uJylcclxuICAgICAgICAgICAgdGhpcy5nYXNOb2RlVUkuY2hpbGRyZW5bMl0ucnVuQWN0aW9uKGNjLnNlcXVlbmNlKGNjLmZhZGVPdXQoMC4zKSwgY2MuZmFkZUluKDAuNSkpLnJlcGVhdEZvcmV2ZXIoKSlcclxuICAgICAgICAgICAgdGhpcy5fZ2FzU3RhdGUgPSAyXHJcblxyXG4gICAgICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5lbWl0KEV2ZW50TmFtZXMuRVZFTlRfVVBEQVRFX0dBU19TSE9XLCAyLCB7IHNhZmVDaXJjbGU6IHRoaXMuc2FmZUNpcmNsZSwgc2FmZVBvc2l0aW9uOiB0aGlzLnNhZmVOb2RlLnBvc2l0aW9uIH0pXHJcblxyXG4gICAgICAgIH1cclxuICAgIH0sXHJcbiAgICByZWR1Y2VDaXJjbGVBbmRUaXAoZHQpIHtcclxuICAgICAgICBpZiAodGhpcy5zYWZlQ2lyY2xlIDwgMCkge1xyXG4gICAgICAgICAgICByZXR1cm5cclxuICAgICAgICB9XHJcbiAgICAgICAgaWYgKHRoaXMuZ2FzTm9kZS53aWR0aCA8PSB0aGlzLnNhZmVDaXJjbGUpIHtcclxuICAgICAgICAgICAgdGhpcy5fZ2FzQ291bnREb3duVGltZXIgPSB0aGlzLl9nYXNDb3VudERvd25JbnRlcnZhbFxyXG4gICAgICAgICAgICB0aGlzLmdhc05vZGUud2lkdGggPSB0aGlzLmdhc05vZGUuaGVpZ2h0ID0gdGhpcy5zYWZlQ2lyY2xlXHJcbiAgICAgICAgICAgIHRoaXMuc2FmZUNpcmNsZSAtPSA1MFxyXG4gICAgICAgICAgICB0aGlzLmdhc05vZGVVSS5hY3RpdmUgPSBmYWxzZVxyXG4gICAgICAgICAgICBpZiAodGhpcy5zYWZlQ2lyY2xlIDwgMCkge1xyXG4gICAgICAgICAgICAgICAgR2FtZUFwcC5hdWRpb01hbmFnZXIucGxheUVmZmVjdCgnbm90aWNlR2FzTm9XYXknKVxyXG4gICAgICAgICAgICAgICAgcmV0dXJuXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgdGhpcy5fZ2FzU3RhdGUgPSAwXHJcbiAgICAgICAgICAgIHJldHVyblxyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLmdhc05vZGUud2lkdGggLT0gZHQgKiAxMFxyXG4gICAgICAgIHRoaXMuZ2FzTm9kZS5oZWlnaHQgLT0gZHQgKiAxMFxyXG4gICAgICAgIGlmICh0aGlzLnNhZmVDaXJjbGUgPT0gMCkgcmV0dXJuXHJcbiAgICAgICAgaWYgKCFUb29scy5pc0ludGVyc2VjdCh0aGlzLmdhc05vZGUucG9zaXRpb24sIHRoaXMuZ2FzTm9kZS53aWR0aCAvIDIsIHRoaXMuc2FmZU5vZGUucG9zaXRpb24sIHRoaXMuc2FmZUNpcmNsZSAvIDIpKSB7XHJcblxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIGlmIChNYXRoLmFicyh0aGlzLmdhc05vZGUud2lkdGggLSB0aGlzLnNhZmVDaXJjbGUpID4gMC4wNSkgIC8v5aSW5ZyI5ZKM5YaF5ZyI5ZyG5b+D6YeN5ZCILOWNiuW+hOebuOWQjFxyXG4gICAgICAgICAgICB7XHJcbiAgICAgICAgICAgICAgICAvLyBrID0geS94XHJcbiAgICAgICAgICAgICAgICAvLyB5ID0ga3hcclxuICAgICAgICAgICAgICAgIC8vIHheMit5XjIgPSAxXHJcbiAgICAgICAgICAgICAgICAvLyB4XjIgPSAxLyhrXjIrMSlcclxuICAgICAgICAgICAgICAgIHZhciBrID0gKHRoaXMuZ2FzTm9kZS55IC0gdGhpcy5zYWZlTm9kZS55KSAvICh0aGlzLmdhc05vZGUueCAtIHRoaXMuc2FmZU5vZGUueCk7XHJcblxyXG4gICAgICAgICAgICAgICAgdmFyIHhfb2ZmID0gZHQgKiAxMCAqIHBhcnNlRmxvYXQoTWF0aC5zcXJ0KDEgLyAoayAqIGsgKyAxKSkpXHJcblxyXG4gICAgICAgICAgICAgICAgLy8g6YCa6L+HbVBvaW50X291dGVy5ZKMbVBvaW50X2lubmVy55qEeOWdkOagh+adpeWIpOaWreatpOaXtuWkluWchuWchuW/g+imgeenu+WKqOeahOaYr+ivpSArIHhfb2Zm77yIeOi9tOWBj+enu+mHj++8iei/mOaYryAteF9vZmZcclxuICAgICAgICAgICAgICAgIHRoaXMuZ2FzTm9kZS54ICs9IDEgKiAodGhpcy5nYXNOb2RlLnggPCB0aGlzLnNhZmVOb2RlLnggPyAxIDogLTEpICogeF9vZmY7XHJcbiAgICAgICAgICAgICAgICAvLyDnn6XpgZPlj5jljJblkI7nmoTlpJblnIjlnIblv4PnmoR45Z2Q5qCH77yM5ZKM55u057q/5pa556iL5p2l5rGC5a+55bqU55qEeeWdkOagh1xyXG4gICAgICAgICAgICAgICAgdGhpcy5nYXNOb2RlLnkgPSBrICogKHRoaXMuZ2FzTm9kZS54IC0gdGhpcy5zYWZlTm9kZS54KSArIHRoaXMuc2FmZU5vZGUueTtcclxuXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICB9LFxyXG4gICAgYm94Q291bnREb3duKGR0KSB7XHJcbiAgICAgICAgaWYgKHRoaXMuX2Ryb3BUaW1lID49IDIpIHJldHVybjtcclxuICAgICAgICB0aGlzLl9ib3hDb3VudERvd25UaW1lciAtPSBkdFxyXG4gICAgICAgIGlmICh0aGlzLl9ib3hDb3VudERvd25UaW1lciA8IDApIHtcclxuICAgICAgICAgICAgdGhpcy5fYm94Q291bnREb3duVGltZXIgPSB0aGlzLl9ib3hDb3VudERvd25JbnRlcnZhbFxyXG4gICAgICAgICAgICB0aGlzLmRyb3BCb3goKVxyXG4gICAgICAgIH1cclxuICAgIH0sXHJcbiAgICBib29tQ291bnREb3duKGR0KSB7XHJcbiAgICAgICAgaWYgKHRoaXMuX2Ryb3BUaW1lID49IDIpIHJldHVybjtcclxuICAgICAgICB0aGlzLl9ib29tQ291bnREb3duVGltZXIgLT0gZHRcclxuICAgICAgICBpZiAodGhpcy5fYm9vbUNvdW50RG93blRpbWVyIDwgMCkge1xyXG4gICAgICAgICAgICB0aGlzLl9ib29tQ291bnREb3duVGltZXIgPSB0aGlzLl9ib29tQ291bnREb3duSW50ZXJ2YWxcclxuICAgICAgICAgICAgdGhpcy5kcm9wQm9vbSgpXHJcbiAgICAgICAgfVxyXG4gICAgfSxcclxuICAgIGRyb3BCb3goKSB7XHJcbiAgICAgICAgR2FtZUFwcC5hdWRpb01hbmFnZXIucGxheUVmZmVjdCgnbm90aWNlRXhwU2hvdycpXHJcbiAgICAgICAgdmFyIHRoZU51bUFyciA9IFsxMCwgNiwgMywgMl1cclxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoZU51bUFyclt0aGlzLl9kcm9wVGltZV07IGkrKykge1xyXG4gICAgICAgICAgICBHYW1lQXBwLnVpTWFuYWdlci5zaG93R2FtZU9iamVjdChcIk1pcEJveFwiLCAobm9kZSkgPT4ge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5fbWlwQm94R3JvdXAucHVzaChub2RlKVxyXG4gICAgICAgICAgICAgICAgdmFyIHRoZVBvcyA9IFRvb2xzLnBvaW50T2ZSYW5kb20odGhpcy5zYWZlTm9kZS5wb3NpdGlvbiwgdGhpcy5zYWZlQ2lyY2xlIC8gMiwgMClcclxuICAgICAgICAgICAgICAgIG5vZGUuc2V0UG9zaXRpb24odGhlUG9zKVxyXG4gICAgICAgICAgICAgICAgbGV0IHBhcmFtUG9zID0gdGhpcy5taXBOb2RlLmNvbnZlcnRUb05vZGVTcGFjZUFSKG5vZGUuY29udmVydFRvV29ybGRTcGFjZUFSKGNjLnYyKDAuNSwgMC41KSkpXHJcbiAgICAgICAgICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5lbWl0KEV2ZW50TmFtZXMuRVZFTlRfRFJPUF9CT1gsIHBhcmFtUG9zLCB0aGlzLl9kcm9wVGltZSArIFwiXCIgKyBpKVxyXG4gICAgICAgICAgICAgICAgbm9kZS5jaGlsZHJlblswXS5ydW5BY3Rpb24oY2Muc2VxdWVuY2UoY2Muc2NhbGVUbygxLCA0KSwgY2Muc2NhbGVUbygwLCAxKSwgY2MuZmFkZU91dCgwKSkucmVwZWF0KDIpKVxyXG4gICAgICAgICAgICAgICAgLy8gbm9kZS5nZXRDb21wb25lbnQoXCJEcm9wQm94XCIpLmluaXQoKVxyXG4gICAgICAgICAgICB9LCB0aGlzLm1pcE5vZGUpXHJcbiAgICAgICAgfVxyXG4gICAgICAgIHRoaXMuX2Ryb3BUaW1lKytcclxuICAgICAgICAvLyBHYW1lQXBwLmV2ZW50TWFuYWdlci5lbWl0KEV2ZW50TmFtZXMuRVZFTlRfRFJPUF9CT1gsIHRoaXMuc2FmZUNpcmNsZSlcclxuICAgIH0sXHJcbiAgICBkcm9wQm9vbSgpIHtcclxuICAgICAgICBpZiAodGhpcy5zYWZlQ2lyY2xlIDw9IDApIHJldHVyblxyXG4gICAgICAgIEdhbWVBcHAuYXVkaW9NYW5hZ2VyLnBsYXlFZmZlY3QoJ25vdGljZUJvb21Db21pbmcnKVxyXG4gICAgICAgIHRoaXMuYm9vbU5vZGUuYWN0aXZlID0gdHJ1ZVxyXG4gICAgICAgIHRoaXMuYm9vbU5vZGUuc2V0UG9zaXRpb24oVG9vbHMucG9pbnRPZlJhbmRvbSh0aGlzLnNhZmVOb2RlLnBvc2l0aW9uLCB0aGlzLnNhZmVDaXJjbGUgLyAyLCB0aGlzLmJvb21Ob2RlLndpZHRoIC8gMikpXHJcbiAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIuZW1pdChFdmVudE5hbWVzLkVWRU5UX0RST1BfQk9PTSwgdGhpcy5taXBOb2RlLmNvbnZlcnRUb05vZGVTcGFjZUFSKHRoaXMuYm9vbU5vZGUuY29udmVydFRvV29ybGRTcGFjZUFSKGNjLnYyKDAuNSwgMC41KSkpLCB0aGlzLmJvb21Ob2RlLndpZHRoKVxyXG4gICAgfSxcclxuICAgIG5vdGlmeUJveERpc21pc3MoX2luZGV4KSB7XHJcbiAgICAgICAgdGhpcy5fbWlwQm94R3JvdXBbcGFyc2VJbnQoX2luZGV4KV0uZGVzdHJveSgpXHJcbiAgICB9LFxyXG4gICAgbm90aWZ5Qm9vbURpc21pc3MoX2luZGV4KSB7XHJcbiAgICAgICAgdGhpcy5ib29tTm9kZS5hY3RpdmUgPSBmYWxzZVxyXG4gICAgfSxcclxuICAgIHNob3dCb3hJdGVtVUkoKSB7XHJcbiAgICAgICAgdGhpcy5ib3hBdHRyTm9kZUdyb3VwLmZvckVhY2goZWxlbWVudCA9PiB7XHJcbiAgICAgICAgICAgIGVsZW1lbnQuYWN0aXZlID0gZmFsc2VcclxuICAgICAgICB9KTtcclxuICAgICAgICB2YXIgYXJyID0gWzAsIDEsIDIsIDNdXHJcbiAgICAgICAgdmFyIHJhbmROdW0gPSBUb29scy5yYW5kb21OdW0oMywgNClcclxuICAgICAgICB2YXIgcmFuZEFyciA9IFRvb2xzLmdldFJhbmRvbUFtb3VudEVsZW1lbnRVblJlcGVhdChhcnIsIHJhbmROdW0pLm5vZGVBcnJcclxuICAgICAgICAvLyBjb25zb2xlLmxvZyhyYW5kQXJyKVxyXG4gICAgICAgIHJhbmRBcnIuZm9yRWFjaChlbGVtZW50ID0+IHtcclxuICAgICAgICAgICAgdmFyIF9yYW5rID0gR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmdldEl0ZW1BdHRyQXJyW2VsZW1lbnRdLnJhbmtcclxuICAgICAgICAgICAgaWYgKF9yYW5rID09IDMpIHtcclxuICAgICAgICAgICAgICAgIC8vIGNvbnNvbGUubG9nKGVsZW1lbnQgKyBcIuWPt+WFs+mXreS6hlwiKVxyXG4gICAgICAgICAgICAgICAgdGhpcy5ib3hBdHRyTm9kZUdyb3VwW2VsZW1lbnRdLmFjdGl2ZSA9IGZhbHNlXHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICB2YXIgcGFyYW0gPSB7XHJcbiAgICAgICAgICAgICAgICAgICAgcmFuazogX3JhbmsgKyAxLFxyXG4gICAgICAgICAgICAgICAgICAgIGl0ZW06IEl0ZW1BdHRyW2VsZW1lbnRdW19yYW5rXSxcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIHRoaXMuYm94QXR0ck5vZGVHcm91cFtlbGVtZW50XS5jaGlsZHJlblswXS5nZXRDb21wb25lbnQoY2MuTGFiZWwpLnN0cmluZyA9IFwiTHYuXCIgKyBwYXJhbS5yYW5rXHJcbiAgICAgICAgICAgICAgICB0aGlzLmJveEF0dHJOb2RlR3JvdXBbZWxlbWVudF0uY2hpbGRyZW5bMV0uZ2V0Q29tcG9uZW50KGNjLkxhYmVsKS5zdHJpbmcgPSBwYXJhbS5pdGVtLmRlc1xyXG4gICAgICAgICAgICAgICAgdGhpcy5ib3hBdHRyTm9kZUdyb3VwW2VsZW1lbnRdLmNoaWxkcmVuWzJdLnJ1bkFjdGlvbihjYy5yb3RhdGVCeSgwLjIsIDkwKS5yZXBlYXRGb3JldmVyKCkpXHJcbiAgICAgICAgICAgICAgICB0aGlzLmJveEF0dHJOb2RlR3JvdXBbZWxlbWVudF0uYWN0aXZlID0gdHJ1ZVxyXG4gICAgICAgICAgICAgICAgLy8gY29uc29sZS5sb2coZWxlbWVudCArIFwi5Y+35omT5byA5LqGXCIpXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9KTtcclxuICAgIH0sXHJcbiAgICBib3hJdGVtVUlCdG5DbGljayhldmVudFRvdWNoLCBjdXN0b21FdmVudERhdGEpIHtcclxuICAgICAgICB2YXIgX3NlbGVjdEluZGV4ID0gcGFyc2VJbnQoY3VzdG9tRXZlbnREYXRhKSAtIDFcclxuICAgICAgICAvLyBjb25zb2xlLmxvZyhcIumAieaLqeS6hlwiICsgX3NlbGVjdEluZGV4ICsgXCLlj7foo4XlpIdcIilcclxuICAgICAgICBHYW1lQXBwLmRhdGFNYW5hZ2VyLmVxdWlwQm94SXRlbShfc2VsZWN0SW5kZXgpXHJcbiAgICAgICAgdGhpcy5ib3hBdHRyTm9kZUdyb3VwLmZvckVhY2goZWxlbWVudCA9PiB7XHJcbiAgICAgICAgICAgIGVsZW1lbnQuYWN0aXZlID0gZmFsc2VcclxuICAgICAgICB9KTtcclxuICAgICAgICB0aGlzLnVwZGF0ZUVxdWlwU2hvd1VJKClcclxuICAgIH0sXHJcbiAgICB1cGRhdGVFcXVpcFNob3dVSSgpIHtcclxuICAgICAgICB2YXIgYXJyID0gR2FtZUFwcC5kYXRhTWFuYWdlci5nZXRFcXVpcFNob3dBdHRyKClcclxuICAgICAgICBmb3IgKHZhciBpIGluIHRoaXMuZXF1aXBBdHRyTm9kZUdyb3VwKSB7XHJcbiAgICAgICAgICAgIGlmIChhcnJbaV0gPT0gbnVsbCkge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5lcXVpcEF0dHJOb2RlR3JvdXBbaV0uYWN0aXZlID0gZmFsc2VcclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuZXF1aXBBdHRyTm9kZUdyb3VwW2ldLmNoaWxkcmVuWzBdLmdldENvbXBvbmVudChjYy5MYWJlbCkuc3RyaW5nID0gXCJMdi5cIiArIGFycltpXS5yYW5rXHJcbiAgICAgICAgICAgICAgICB0aGlzLmVxdWlwQXR0ck5vZGVHcm91cFtpXS5jaGlsZHJlblsxXS5nZXRDb21wb25lbnQoY2MuTGFiZWwpLnN0cmluZyA9IGFycltpXS5pdGVtLmRlc1xyXG4gICAgICAgICAgICAgICAgdGhpcy5lcXVpcEF0dHJOb2RlR3JvdXBbaV0uYWN0aXZlID0gdHJ1ZVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgfSxcclxuICAgIC8vIGdhc0NvdW50RG93bkFuaW0oKSB7XHJcbiAgICAvLyAgICAgaWYgKHRoaXMuX29uY2VHYXNDb3VudERvd25BbmltKSByZXR1cm5cclxuICAgIC8vICAgICB0aGlzLl9vbmNlR2FzQ291bnREb3duQW5pbSA9IHRydWVcclxuXHJcbiAgICAvLyB9LFxyXG4gICAgb25Ub3VjaEJlZ2luKGV2ZW50KSB7XHJcbiAgICAgICAgdGhpcy5fc2hvb3RGbGFnID0gdHJ1ZVxyXG5cclxuICAgIH0sXHJcbiAgICBvblRvdWNoTGVhdmUoZXZlbnQpIHtcclxuICAgICAgICB0aGlzLl9zaG9vdEZsYWcgPSBmYWxzZVxyXG4gICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLmVtaXQoRXZlbnROYW1lcy5FVkVOVF9BSU0sIGZhbHNlKVxyXG4gICAgfSxcclxuICAgIHNob290KCkge1xyXG4gICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLmVtaXQoRXZlbnROYW1lcy5FVkVOVF9BSU0sIHRydWUpXHJcbiAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIuZW1pdChFdmVudE5hbWVzLkVWRU5UX1BMQVlFUl9TSE9PVClcclxuICAgIH0sXHJcbiAgICB1cGRhdGVBbW9TaG93KCkge1xyXG4gICAgICAgIHRoaXMuYW1vVUkuc3RyaW5nID0gR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmN1ckFtb051bVxyXG4gICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLmVtaXQoRXZlbnROYW1lcy5FVkVOVF9VUERBVEVfVE9QQkFSX1NIT1cpXHJcbiAgICB9LFxyXG4gICAgdXBkYXRlR3VuVUlTaG93KGV2ZW50LCBfZ3VuRGF0YSkge1xyXG4gICAgICAgIGlmIChfZ3VuRGF0YSkge1xyXG4gICAgICAgICAgICB0aGlzLndlYXBvbkJ0bk5vZGUuZ2V0Q29tcG9uZW50KGNjLlNwcml0ZSkuc3ByaXRlRnJhbWUgPSBHYW1lQXBwLnVpTWFuYWdlci5jb21tb25BdGxhcy5nZXRTcHJpdGVGcmFtZShcInVpX3dlYXBvbl9cIiArIF9ndW5EYXRhLndlYXBvbmlkKVxyXG4gICAgICAgICAgICB0aGlzLndlYXBvbkJ0bk5vZGUuY2hpbGRyZW5bMV0uY2hpbGRyZW5bMF0uZ2V0Q29tcG9uZW50KGNjLkxhYmVsKS5zdHJpbmcgPSBfZ3VuRGF0YS5uYW1lXHJcbiAgICAgICAgfVxyXG4gICAgICAgIHRoaXMud2VhcG9uQnRuTm9kZS5hY3RpdmUgPSBldmVudFxyXG4gICAgfSxcclxuICAgIHVwZGF0ZVJlbG9hZFVJU2hvdyhldmVudCkge1xyXG4gICAgICAgIHRoaXMucmVsb2FkQnRuTm9kZS5hY3RpdmUgPSBldmVudFxyXG4gICAgfSxcclxuICAgIHVwZGF0ZUFsbFJvbGVOdW1VSVNob3coKSB7XHJcbiAgICAgICAgdmFyIHRoZVJhbmsgPSBHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEuYWxsUm9sZUFyci5sZW5ndGhcclxuICAgICAgICBpZiAodGhlUmFuayA9PSAxKSB7XHJcbiAgICAgICAgICAgIHZhciB0aGVSb2xlID0gR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmFsbFJvbGVBcnJbMF1cclxuICAgICAgICAgICAgaWYgKHRoZVJvbGUuX3BiYy50YWcgPT0gVGFncy5wbGF5ZXIpIHtcclxuICAgICAgICAgICAgICAgIEdhbWVBcHAudWlNYW5hZ2VyLmdldFBvcHVwKFwiT3ZlclBvcHVwXCIpID09IG51bGwgJiYgR2FtZUFwcC51aU1hbmFnZXIuc2hvd1BvcHVwKFwiT3ZlclBvcHVwXCIsIChub2RlKSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgbm9kZS5nZXRDb21wb25lbnQoXCJPdmVyUG9wdXBcIikuaW5pdCh0cnVlLCB0aGVSYW5rKVxyXG4gICAgICAgICAgICAgICAgfSlcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLmFsbFJvbGVOdW1VSS5zdHJpbmcgPSB0aGVSYW5rICsgXCIgYWxpdmVcIlxyXG4gICAgfSxcclxuICAgIHVwZGF0ZU1pcG1hcFBsYXllcihldmVudCkge1xyXG4gICAgICAgIHRoaXMubWlwbWFwTm9kZS5jaGlsZHJlblsyXS5zZXRQb3NpdGlvbihldmVudClcclxuICAgIH0sXHJcbiAgICB1cGRhdGVNaXBtYXBCb3goZXZlbnQpIHtcclxuXHJcbiAgICB9LFxyXG4gICAgdXBkYXRlUmFua1Nob3coKSB7XHJcbiAgICAgICAgdmFyIHRoZUFyciA9IEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5pbkdhbWVLaWxsTnVtLmNvbmNhdCgpXHJcbiAgICAgICAgdGhlQXJyLnNvcnQoKGEsIGIpID0+IGIuX2tpbGxOdW0gLSBhLl9raWxsTnVtKVxyXG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNTsgaSsrKSB7XHJcbiAgICAgICAgICAgIHZhciB0aGVOYW1lID0gdGhlQXJyW2ldLl9iZWxvbmdOYW1lXHJcbiAgICAgICAgICAgIGlmICh0aGVOYW1lID09IEdhbWVBcHAuZGF0YU1hbmFnZXIudXNlckRhdGEucGxheWVyTmFtZSkge1xyXG4gICAgICAgICAgICAgICAgdGhlTmFtZSA9IFwiPGNvbG9yPSMwZmZmZmY+XCIgKyB0aGVBcnJbaV0uX2JlbG9uZ05hbWUgKyBcIjwvY29sb3I+XCJcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB0aGlzLnJhbmtHcm91cFtpXS5jaGlsZHJlblswXS5nZXRDb21wb25lbnQoY2MuUmljaFRleHQpLnN0cmluZyA9IHRoZU5hbWVcclxuICAgICAgICAgICAgdGhpcy5yYW5rR3JvdXBbaV0uY2hpbGRyZW5bMV0uZ2V0Q29tcG9uZW50KGNjLkxhYmVsKS5zdHJpbmcgPSB0aGVBcnJbaV0uX2tpbGxOdW1cclxuICAgICAgICB9XHJcbiAgICB9LFxyXG4gICAgcmVsb2FkQnRuQ2xpY2soKSB7XHJcbiAgICAgICAgR2FtZUFwcC5hdWRpb01hbmFnZXIucGxheUVmZmVjdCgnY2xpY2snKVxyXG4gICAgICAgIGlmICh0aGlzLl9yZWxvYWRGbGFnKSByZXR1cm47XHJcbiAgICAgICAgdGhpcy5fcmVsb2FkVGltZXIgPSBHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEucmVsb2FkSW50ZXJ2YWxcclxuICAgICAgICB0aGlzLl9yZWxvYWRGbGFnID0gdHJ1ZVxyXG4gICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLmVtaXQoRXZlbnROYW1lcy5FVkVOVF9QTEFZRVJfUkVMT0FEKVxyXG4gICAgfSxcclxuICAgIHdlYXBvbkJ0bkNsaWNrKCkge1xyXG4gICAgICAgIEdhbWVBcHAuYXVkaW9NYW5hZ2VyLnBsYXlFZmZlY3QoJ2NsaWNrJylcclxuICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5lbWl0KEV2ZW50TmFtZXMuRVZFTlRfUElDS1VQX1dFQVBPTilcclxuICAgIH0sXHJcbiAgICBmbGFzaEJ0bkNsaWNrKCkge1xyXG4gICAgICAgIGlmICh0aGlzLl9mbGFzaEluQ0QpIHtcclxuICAgICAgICAgICAgR2FtZUFwcC51aU1hbmFnZXIuc2hvd1RvYXN0KFwiU2tpbGwgaXMgb24gY29vbGRvd25cIilcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICB0aGlzLnRpcE5vZGUuYWN0aXZlID0gZmFsc2VcclxuICAgICAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIuZW1pdChFdmVudE5hbWVzLkVWRU5UX0ZMQVNIKVxyXG4gICAgICAgICAgICB0aGlzLmZsYXNoQnRuLmNoaWxkcmVuWzBdLmFjdGl2ZSA9IGZhbHNlXHJcbiAgICAgICAgICAgIHRoaXMuZmxhc2hCdG4uY2hpbGRyZW5bMV0uYWN0aXZlID0gdHJ1ZVxyXG4gICAgICAgICAgICB0aGlzLl9mbGFzaFRpbWVyID0gR2FtZUFwcC5kYXRhTWFuYWdlci5nZXRTa2lsbENEKClcclxuICAgICAgICAgICAgdGhpcy5fZmxhc2hJbkNEID0gdHJ1ZVxyXG4gICAgICAgIH1cclxuICAgIH0sXHJcbiAgICBoZWFsdGhCdG5DbGljaygpIHtcclxuICAgICAgICBHYW1lQXBwLmF1ZGlvTWFuYWdlci5wbGF5RWZmZWN0KCdjbGljaycpXHJcbiAgICAgICAgaWYgKHRoaXMuX2hlYWx0aEluQ0QpIHtcclxuICAgICAgICAgICAgR2FtZUFwcC51aU1hbmFnZXIuc2hvd1RvYXN0KFwiU2tpbGwgaXMgb24gY29vbGRvd25cIilcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5lbWl0KEV2ZW50TmFtZXMuRVZFTlRfUkVTVU1FX0hFQUxUSClcclxuICAgICAgICAgICAgdGhpcy5oZWFsdGhCdG4uY2hpbGRyZW5bMF0uYWN0aXZlID0gZmFsc2VcclxuICAgICAgICAgICAgdGhpcy5oZWFsdGhCdG4uY2hpbGRyZW5bMV0uYWN0aXZlID0gdHJ1ZVxyXG4gICAgICAgICAgICB0aGlzLl9oZWFsdGhUaW1lciA9IEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2V0U2tpbGxDRCgpXHJcbiAgICAgICAgICAgIHRoaXMuX2hlYWx0aEluQ0QgPSB0cnVlXHJcbiAgICAgICAgfVxyXG4gICAgfSxcclxuICAgIGJhY2tCdG5DbGljaygpIHtcclxuICAgICAgICBHYW1lQXBwLnVpTWFuYWdlci5zaG93VUkoJ0xvZ2luVUknKVxyXG4gICAgfSxcclxuICAgIHNvdW5kQnRuQ2xpY2soKSB7XHJcbiAgICAgICAgR2FtZUFwcC5hdWRpb01hbmFnZXIucGxheUVmZmVjdCgnY2xpY2snKVxyXG4gICAgICAgIHZhciBvbm9mZiA9ICFHYW1lQXBwLmF1ZGlvTWFuYWdlci5fZWZmZWN0T25cclxuICAgICAgICBHYW1lQXBwLmF1ZGlvTWFuYWdlci5zZXRFZmZlY3Qob25vZmYpXHJcbiAgICAgICAgLy8gR2FtZUFwcC5hdWRpb01hbmFnZXIuc2V0RWZmZWN0KG9ub2ZmKVxyXG4gICAgICAgIHRoaXMudXBkYXRlU291bmRCdG5TaG93KClcclxuICAgIH0sXHJcbiAgICB1cGRhdGVTb3VuZEJ0blNob3coKSB7XHJcbiAgICAgICAgdGhpcy5zb3VuZE5vZGUuY2hpbGRyZW5bMF0uYWN0aXZlID0gR2FtZUFwcC5hdWRpb01hbmFnZXIuX2VmZmVjdE9uXHJcbiAgICAgICAgdGhpcy5zb3VuZE5vZGUuY2hpbGRyZW5bMV0uYWN0aXZlID0gIUdhbWVBcHAuYXVkaW9NYW5hZ2VyLl9lZmZlY3RPblxyXG4gICAgfSxcclxuICAgIHVwZGF0ZVJlY29yZEJ0blNob3coKSB7XHJcbiAgICAgICAgdGhpcy5idG5BcnJbMF0uYWN0aXZlID0gKEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5yZWNvcmRTdGF0ZSA9PSBSZWNvcmRTdGF0ZS5SRUNPUkQpXHJcbiAgICAgICAgdGhpcy5idG5BcnJbMV0uYWN0aXZlID0gKEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5yZWNvcmRTdGF0ZSA9PSBSZWNvcmRTdGF0ZS5QQVVTRSB8fCBHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEucmVjb3JkU3RhdGUgPT0gUmVjb3JkU3RhdGUuUkVBRFkpXHJcbiAgICB9LFxyXG4gICAgcmVjb3JkQnRuQ2xpY2soKSB7XHJcbiAgICAgICAgR2FtZUFwcC5hdWRpb01hbmFnZXIucGxheUVmZmVjdCgnY2xpY2snKVxyXG4gICAgICAgIGxldCBzZWxmID0gdGhpc1xyXG4gICAgICAgIHN3aXRjaCAoR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLnJlY29yZFN0YXRlKSB7XHJcbiAgICAgICAgICAgIGNhc2UgUmVjb3JkU3RhdGUuUkVDT1JEOiBVdGlscy5wYXVzZVJlY29yZChmdW5jdGlvbiAoKSB7XHJcbiAgICAgICAgICAgICAgICBHYW1lQXBwLmRhdGFNYW5hZ2VyLmNoYW5nZVJlY29yZFN0YXRlKFJlY29yZFN0YXRlLlBBVVNFKVxyXG4gICAgICAgICAgICAgICAgc2VsZi51cGRhdGVSZWNvcmRCdG5TaG93KClcclxuICAgICAgICAgICAgfSk7IGJyZWFrO1xyXG4gICAgICAgICAgICBjYXNlIFJlY29yZFN0YXRlLlBBVVNFOiBVdGlscy5yZXN1bWVSZWNvcmQoZnVuY3Rpb24gKCkge1xyXG4gICAgICAgICAgICAgICAgR2FtZUFwcC5kYXRhTWFuYWdlci5jaGFuZ2VSZWNvcmRTdGF0ZShSZWNvcmRTdGF0ZS5SRUNPUkQpXHJcbiAgICAgICAgICAgICAgICBzZWxmLnVwZGF0ZVJlY29yZEJ0blNob3coKVxyXG4gICAgICAgICAgICB9KTsgYnJlYWs7XHJcbiAgICAgICAgICAgIC8v6aKE5aSHYnVn5oOF5Ya1XHJcbiAgICAgICAgICAgIGNhc2UgUmVjb3JkU3RhdGUuUkVBRFk6IGNvbnNvbGUubG9nKFwi5b2V5bGPYnVn5LqGXCIpOyBicmVhaztcclxuICAgICAgICB9XHJcbiAgICB9XHJcbiAgICAvLyB1cGRhdGUgKGR0KSB7fSxcclxufSk7XHJcbiJdfQ==