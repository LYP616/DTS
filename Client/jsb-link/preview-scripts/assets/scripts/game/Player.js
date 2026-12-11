
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/game/Player.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '175c9l71jJIOK/erMuxWhel', 'Player');
// scripts/game/Player.js

"use strict";

var _JoystickCommon = require("JoystickCommon");
cc.Class({
  "extends": cc.Component,
  properties: {
    // from joystick
    moveDir: {
      "default": cc.v2(1, 0),
      displayName: 'Move Dir',
      tooltip: '移动方向'
    },
    _speedType: {
      "default": _JoystickCommon.SpeedType.STOP,
      displayName: 'Speed Type',
      type: _JoystickCommon.SpeedType,
      tooltip: '速度级别'
    },
    // from self
    _moveSpeed: {
      "default": 0,
      displayName: 'Move Speed',
      tooltip: '移动速度'
    },
    stopSpeed: {
      "default": 0,
      type: cc.Integer,
      tooltip: '停止时速度'
    },
    // normalSpeed: {//暂时不用
    //     default: 100,
    //     type: cc.Integer,
    //     tooltip: '正常速度'
    // },
    // fastSpeed: {//暂时不用
    //     default: 200,
    //     type: cc.Integer,
    //     tooltip: '最快速度'
    // },

    roleAnim: {
      "default": null,
      type: sp.Skeleton,
      tooltip: '角色的Spine动画组件'
    },
    _gunDir: {
      "default": cc.v2(1, 0)
    },
    gunAnim: {
      "default": null,
      type: sp.Skeleton,
      tooltip: '枪的Spine动画组件'
    },
    gunNode: {
      "default": null,
      type: cc.Node,
      tooltip: '枪节点'
    },
    _haveGun: false,
    gunData: {
      "default": {}
    },
    skinData: {
      "default": {}
    },
    _pbc: cc.PhysicsBoxCollider,
    nameUI: cc.Label,
    bulletPrefab: cc.Prefab,
    tempGroundWeapon: null,
    hpBar: cc.ProgressBar,
    amoBar: cc.ProgressBar,
    starNode: cc.Node,
    lastHitBullet: null,
    //避免被火箭筒的爆炸范围或导弹头重复计算伤害
    _isAim: false,
    //瞄准状态，此状态下枪不可自主转向，避免鬼畜
    _aimTimer: 0,
    _aimInterval: 0.05,
    _stepTimer: 0,
    _stepInterval: 0.3,
    _isDie: false,
    arrowNode: cc.Node,
    _mapNoGun: false,
    _isProtect: false,
    _isGas: false,
    _inGasTimer: 0,
    _inGasInterval: 0.5
  },
  onLoad: function onLoad() {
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
    // console.log(this._pbc)
    this._pbc.tag = Tags.player;
  },
  onEnable: function onEnable() {},
  onDisable: function onDisable() {},
  onDestroy: function onDestroy() {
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
  init: function init() {
    // this.schedule(() => {
    //     console.log(GameApp.dataManager.userData.choosedSkinId)
    //     GameApp.dataManager.setSkinId(GameApp.dataManager.userData.choosedSkinId += 1)
    // }, 2);
    if (GameApp.dataManager.globalData.isInGame) {
      this.roleProtect();
    }
    this.skinData = GameApp.dataManager.jsonData.SkinsData[GameApp.dataManager.userData.choosedSkinId - 1];
    this.initNameShow();
    this.initSkinShow();
  },
  roleProtect: function roleProtect() {
    GameApp.audioManager.playEffect('noticeFindGun', 0.5);
    if (!this._haveGun) {
      this._isProtect = true;
      this.arrowNode.active = true;
    }
    this.node.opacity = 100;
  },
  theGameStart: function theGameStart() {
    this._isProtect = false;
    this.node.opacity = 255;
  },
  doFlash: function doFlash() {
    if (this._isDie) return;
    this.move(null, true);
  },
  doResumeHealth: function doResumeHealth() {
    if (this._isDie) return;
    this.resumeHealth(GameApp.dataManager.getResumeHealthNum());
  },
  resumeHealth: function resumeHealth(_num) {
    var _this = this;
    this.node.runAction(cc.sequence(cc.callFunc(function () {
      GameApp.uiManager.showGameObject("InfoLabel", function (node) {
        node.getComponent(cc.RichText).string = "<b><color=green>+" + _num + "</color></b>";
        var init = cc.callFunc(function () {
          GameApp.dataManager.addHp(_num);
          node.setPosition(0, 110);
        });
        var seq = cc.sequence(init, cc.spawn(cc.fadeIn(0.2), cc.scaleTo(0, 1.5), cc.moveTo(0.3, cc.v2(0, 190))), cc.fadeOut(0.3), cc.callFunc(function () {
          node.destroy();
        }));
        node.runAction(seq);
      }, _this.node);
    }), cc.delayTime(0.3)).repeat(4));
  },
  updateStarShow: function updateStarShow() {
    var _sum = 0;
    for (var i = 0; i < 4; i++) {
      _sum += GameApp.dataManager.globalData.getItemAttrArr[i].rank;
    }
    if (_sum == 0) {
      // console.log("没有星")
      this.starNode.active = false;
    } else {
      var level = parseInt((_sum - 1) / 3);
      var starNum = _sum - level * 3;
      // console.log(level)
      // console.log(starNum)
      this.starNode.children[0].getComponent(cc.Sprite).spriteFrame = GameApp.uiManager.commonAtlas.getSpriteFrame("level_bg_" + (level + 1));
      this.starNode.children[1].getComponent(cc.Sprite).spriteFrame = GameApp.uiManager.commonAtlas.getSpriteFrame("level_star_" + (level + 1) + "_" + starNum);
      this.starNode.active = true;
      // console.log(this.starNode)
    }
  },
  initNameShow: function initNameShow() {
    this.nameUI.string = GameApp.dataManager.userData.playerName;
    // var colorIndex = Math.floor((this.skinData.skinid - 1) / 5)
    // this.nameUI.node.color = new cc.Color().fromHEX(NameColor[colorIndex]);
  },
  initSkinShow: function initSkinShow() {
    if (GameApp.dataManager.userData.choosedSkinId < 21) {
      this.roleAnim.skeletonData = GameApp.uiManager.normalSkinData;
      this.roleAnim.setSkin(this.skinData.skinname);
    } else {
      this.roleAnim.skeletonData = GameApp.uiManager.advanceSkinDataGroup[GameApp.dataManager.userData.choosedSkinId - 21];
    }
    var arr = GameApp.dataManager.userData.choosedSkinId < 21 ? ['await'] : ['await_fight_1'];
    this.roleAnim.setAnimation(0, arr[0], true);
  },
  updatePlayerTopBarShow: function updatePlayerTopBarShow() {
    this.hpBar.progress = GameApp.dataManager.globalData.curHp / GameApp.dataManager.globalData.maxHp;
    this.amoBar.progress = GameApp.dataManager.globalData.curAmoNum / GameApp.dataManager.globalData.maxAmoNum;
  },
  // methods
  move: function move(dt, _flash) {
    if (_flash) {
      var _borderGroup = GameApp.uiManager.getGame("GameMap").getComponent("GameMap").enemySpawnPosGroupNode.children;
      // console.log(_borderGroup)
      var newPos1 = this.node.position.add(this.moveDir.mul(1000));
      if (newPos1.x < _borderGroup[0].x) {
        newPos1.x = _borderGroup[0].x;
      }
      if (newPos1.x > _borderGroup[1].x) {
        newPos1.x = _borderGroup[1].x;
      }
      if (newPos1.y > _borderGroup[0].y) {
        newPos1.y = _borderGroup[0].y;
      }
      if (newPos1.y < _borderGroup[2].y) {
        newPos1.y = _borderGroup[2].y;
      }
      this.node.setPosition(newPos1);
      GameApp.audioManager.playEffect('flash');
      return;
    }
    if (this._moveSpeed != 0) {
      this._stepTimer -= dt;
      if (this._stepTimer < 0) {
        this._stepTimer = this._stepInterval;
        GameApp.audioManager.playEffect('run', 0.3);
      }
    }
    var theAngle = 90 - cc.misc.radiansToDegrees(Math.atan2(this.moveDir.y, this.moveDir.x));
    if (theAngle > 180 || theAngle < 0) {
      this.roleAnim.node.scaleX = -1;
    } else {
      this.roleAnim.node.scaleX = 1;
    }
    var newPos = this.node.position.add(this.moveDir.mul(this._moveSpeed * dt));
    this.node.setPosition(newPos);
    GameApp.eventManager.emit(EventNames.EVENT_UPDATE_MIPMAP_PLAYER, cc.v2(this.node.x / 50, this.node.y / 50));
    // this.roleAnim.node.setPosition(0, 0)
  },
  setSpeedType: function setSpeedType(_type) {
    if (this._isDie) return;
    if (this._speedType != _type) {
      this._speedType = _type;
      var arr = GameApp.dataManager.userData.choosedSkinId < 21 ? ['await', 'run2', 'run2'] : ['await_fight_1', 'run', 'run'];
      this.roleAnim && this.roleAnim.setAnimation(0, arr[_type], true);
    }
  },
  setDir: function setDir(_dir) {
    if (this._isDie) return;
    this.moveDir = _dir;
    if (this._isAim) return;
    this.setGunDir(_dir);
  },
  setGunDir: function setGunDir(_dir) {
    if (!this._haveGun) return;
    if (!this.gunNode) return;
    if (_dir == null) {
      _dir = this.moveDir;
    }
    this._gunDir = _dir;
    this.gunNode.rotation = -cc.misc.radiansToDegrees(Math.atan2(_dir.y, _dir.x));
    var theAngle = 90 - this.gunNode.rotation;
    if (theAngle > 180 || theAngle < 0) {
      this.gunNode.scaleY = -1;
    } else {
      this.gunNode.scaleY = 1;
    }
  },
  setArrowDir: function setArrowDir(_dir) {
    this.arrowNode.setPosition(cc.v2(this.arrowNode.parent.position).add(_dir.mul(100)));
    this.arrowNode.children[0].children[0].setPosition(cc.v2(this.arrowNode.children[0].position).add(_dir.mul(30)));
    this.arrowNode.children[0].children[0].rotation = -cc.misc.radiansToDegrees(Math.atan2(_dir.y, _dir.x));
  },
  update: function update(dt) {
    if (this._isDie) return;
    if (GameApp.dataManager.globalData.isInGame) {
      GameApp.dataManager.globalData.lifeTime += dt;
    }
    switch (this._speedType) {
      case _JoystickCommon.SpeedType.STOP:
        this._moveSpeed = this.stopSpeed;
        break;
      case _JoystickCommon.SpeedType.NORMAL:
        this._moveSpeed = GameApp.dataManager.globalData.curSpeed;
        // this._moveSpeed = this.fastSpeed;
        break;
      case _JoystickCommon.SpeedType.FAST:
        this._moveSpeed = GameApp.dataManager.globalData.curSpeed + Math.floor(GameApp.dataManager.globalData.curSpeed * GameApp.dataManager.getEquipItemAttr(EquipType.speed));
        break;
      default:
        break;
    }
    this.move(dt);
    this.checkGas(dt);
    if (!this._haveGun && !this._mapNoGun) {
      this._aimTimer -= dt;
      if (this._aimTimer < 0) {
        this._aimTimer = this._aimInterval;
        this.arrowToNearestGun();
      }
    }
    if (this._isProtect) return;
    if (this._isAim) {
      this._aimTimer -= dt;
      if (this._aimTimer < 0) {
        this._aimTimer = this._aimInterval;
        this.aimToNearest();
      }
    } else {
      this._aimTimer = 0;
    }
  },
  lateUpdate: function lateUpdate(dt) {
    // this.mainC.node.setPosition(this.player.position)
    // this.testC.node.setPosition(this.player.position)
    GameApp.uiManager.mapCamera.node.setPosition(this.node.position);
    // this.mipmapCamera.node.setPosition(this.node.position)
  },
  checkGas: function checkGas(dt) {
    if (GameApp.dataManager.globalData.gasConfig != null) {
      var distance = cc.v2(GameApp.dataManager.globalData.gasConfig.safePosition).sub(cc.v2(this.node.position)).mag();
      if (distance > GameApp.dataManager.globalData.gasConfig.gasCircle / 2) {
        this._inGasTimer -= dt;
        if (this._inGasTimer < 0) {
          this._inGasTimer = this._inGasInterval;
          this.beDamage(5, -1);
        }
        this._isGas = true;
      } else {
        this._isGas = false;
      }
    } else {
      this._isGas = false;
    }
  },
  aimState: function aimState(event) {
    if (this._isDie) return;
    if (!this._haveGun) return;
    this._isAim = event;
    if (this._isAim) {
      this.aimToNearest();
    }
  },
  aimToNearest: function aimToNearest() {
    var allRoleArr = GameApp.dataManager.globalData.allRoleArr.concat();
    // for (let i = 0; i < allRoleArr.length; i++) {
    //     if (allRoleArr[i].skinData.skinid == this.skinData.skinid) {
    //         allRoleArr.splice(i, 1)
    //         break
    //     }
    // }
    Tools.removeArray(allRoleArr, this.getComponent("Player"));
    var minDis = 1000000;
    var index = -1;
    for (var i = 0; i < allRoleArr.length; i++) {
      // if (GameApp.uiManager.isInMapSight(allRoleArr[i].node)) {
      var distance = cc.v2(allRoleArr[i].node.position).sub(cc.v2(this.node.position)).mag();
      if (distance < minDis && distance < this.gunData.range * 1.4) {
        minDis = distance;
        index = i;
      }
      // }
    }

    var dir = null;
    if (index == -1) {
      this._isAim = false;
    } else {
      this._isAim = true;
      var aimEnemy = allRoleArr[index].node;
      dir = cc.v2(aimEnemy.position).sub(cc.v2(this.node.position)).normalize();
    }
    this.setGunDir(dir);
  },
  arrowToNearestGun: function arrowToNearestGun() {
    var allGunArr = GameApp.dataManager.globalData.allGunArr.concat();
    var minDis = 1000000;
    var index = -1;
    for (var i = 0; i < allGunArr.length; i++) {
      var distance = cc.v2(allGunArr[i].position).sub(cc.v2(this.node.position)).mag();
      if (distance < minDis) {
        minDis = distance;
        index = i;
      }
    }
    var dir = null;
    if (index == -1) {
      this._mapNoGun = true;
      this.arrowNode.active = false;
    } else {
      var aimGun = allGunArr[index];
      dir = cc.v2(aimGun.position).sub(cc.v2(this.node.position)).normalize();
      this.setArrowDir(dir);
    }
  },
  shoot: function shoot() {
    if (this._isDie) return;
    if (!this._haveGun) return;
    if (GameApp.dataManager.reduceAmo()) {
      this.gunAnim.setAnimation(0, 'attack_' + this.gunData.skinname, false);
      var power = Math.ceil(this.gunData.power * (GameApp.dataManager.globalData.curDamage + GameApp.dataManager.getEquipItemAttr(EquipType.damage)));
      var isCrit = false;
      if (Tools.isCrit(GameApp.dataManager.globalData.curCrit + GameApp.dataManager.getEquipItemAttr(EquipType.crit))) {
        power *= 2;
        isCrit = true;
      }
      if (this.gunData.weaponid == 1002) {
        GameApp.audioManager.playEffect('shot_shoot', 0.6);
        var bullet1 = cc.instantiate(this.bulletPrefab);
        var bullet2 = cc.instantiate(this.bulletPrefab);
        var bullet3 = cc.instantiate(this.bulletPrefab);
        var bulletPos = this.node.parent.parent.convertToNodeSpaceAR(this.gunNode.children[0].convertToWorldSpaceAR(cc.v2(0, 0)));
        bullet1.parent = bullet2.parent = bullet3.parent = this.node.parent.parent;
        bullet1.setPosition(bulletPos);
        bullet2.setPosition(bulletPos);
        bullet3.setPosition(bulletPos);
        bullet1.rotation = this.gunNode.rotation;
        bullet2.rotation = this.gunNode.rotation + 30;
        bullet3.rotation = this.gunNode.rotation - 30;
        var cloneGunDir = cc.v2(this._gunDir);
        var bulletC1 = bullet1.getComponent('Bullet');
        bulletC1._belongTag = this._pbc.tag;
        bulletC1._belongName = GameApp.dataManager.userData.playerName;
        bulletC1._flyDir = cloneGunDir;
        bulletC1.init(this.gunData, power, isCrit);
        var bulletC2 = bullet2.getComponent('Bullet');
        bulletC2._belongTag = this._pbc.tag;
        bulletC2._belongName = GameApp.dataManager.userData.playerName;
        bulletC2._flyDir = cloneGunDir.rotate(-cc.misc.degreesToRadians(30));
        bulletC2.init(this.gunData, power, isCrit);
        var bulletC3 = bullet3.getComponent('Bullet');
        bulletC3._belongTag = this._pbc.tag;
        bulletC3._belongName = GameApp.dataManager.userData.playerName;
        bulletC3._flyDir = cloneGunDir.rotate(-cc.misc.degreesToRadians(-30));
        bulletC3.init(this.gunData, power, isCrit);
      } else {
        if (this.gunData.weaponid == 1003 || this.gunData.weaponid == 1103) {
          GameApp.audioManager.playEffect('charge_shoot', 0.6);
        } else if (this.gunData.weaponid == 1005 || this.gunData.weaponid == 1105) {
          GameApp.audioManager.playEffect('missile_shoot', 0.6);
        } else if (this.gunData.weaponid == 1102) {
          GameApp.audioManager.playEffect('shot_shoot', 0.6);
        }
        var bullet = cc.instantiate(this.bulletPrefab);
        var _bulletPos = this.node.parent.parent.convertToNodeSpaceAR(this.gunNode.children[0].convertToWorldSpaceAR(cc.v2(0, 0)));
        bullet.parent = this.node.parent.parent;
        bullet.setPosition(_bulletPos);
        bullet.rotation = this.gunNode.rotation;
        var bulletC = bullet.getComponent('Bullet');
        bulletC._belongTag = this._pbc.tag;
        bulletC._belongName = GameApp.dataManager.userData.playerName;
        bulletC._flyDir = this._gunDir;
        bulletC.init(this.gunData, power, isCrit);
      }
      this.updatePlayerTopBarShow();
    } else {
      GameApp.uiManager.getUI(GameApp.uiManager.uiRoot.children[0].name).getComponent(GameApp.uiManager.uiRoot.children[0].name).reloadBtnClick();
    }
    if (GameApp.dataManager.globalData.curAmoNum == 0) {
      GameApp.uiManager.getUI(GameApp.uiManager.uiRoot.children[0].name).getComponent(GameApp.uiManager.uiRoot.children[0].name).reloadBtnClick();
    }
  },
  reload: function reload() {
    if (this._isDie) return;
    if (!this._haveGun) return;
    GameApp.audioManager.playEffect('reload', 0.6);
    this.gunAnim.setAnimation(0, 'reload_' + this.gunData.skinname, false);
  },
  equipWeapon: function equipWeapon(_kind) {
    GameApp.audioManager.playEffect('pick_item', 0.6);
    this.gunData = GameApp.dataManager.jsonData.WeaponData[_kind];
    this._haveGun = true;
    this.arrowNode.active = false;
    GameApp.eventManager.emit(EventNames.EVENT_SHOW_RELOAD_UI, true);
    GameApp.dataManager.globalData.shootInterval = this.gunData.shootdelay;
    GameApp.dataManager.globalData.reloadInterval = this.gunData.reloaddelay;
    GameApp.dataManager.globalData.maxAmoNum = this.gunData.clipnum;
    GameApp.dataManager.reloadAmo();
    this.gunNode.active = true;
    if (_kind < 3) {
      this.gunAnim.skeletonData = GameApp.uiManager.gunSkinDataGroup[0];
    } else {
      this.gunAnim.skeletonData = GameApp.uiManager.gunSkinDataGroup[1];
    }
    this.gunAnim.setSkin(this.gunData.skinname);
    this.setGunDir(this.moveDir);

    // this.gunAnim.setAnimation(0, 'attack_' + this.gunData.skinname, false)
  },
  getItem: function getItem() {},
  onBeginContact: function onBeginContact(contact, self, other) {
    if (self.tag == Tags.empty) return;
    if (other.tag == Tags.item) {
      var groundItem = other.node.getComponent('GroundItem');
      if (groundItem.itemType._type == ItemType.weapon) {
        this.tempGroundWeapon = groundItem;
        if (!this._haveGun) {
          Tools.removeArray(GameApp.dataManager.globalData.allGunArr, other.node);
          this.pickUpWeapon();
        } else {
          GameApp.eventManager.emit(EventNames.EVENT_SHOW_GUN_UI, true, GameApp.dataManager.jsonData.WeaponData[groundItem.itemType._kind]);
        }
        // var _kind = groundItem.itemType._kind
        // if (!this._haveGun) {
        //     other.node.destroy()
        // } else {
        //     let _param = {
        //         _type: ItemType.weapon,
        //         _kind: GameApp.dataManager.jsonData.WeaponData.indexOf(this.gunData)
        //     }
        //     groundItem.init(_param)
        // }
        // this.equipWeapon(_kind)
      } else if (groundItem.itemType._type == ItemType.item) {
        this.getItem();
      }
    } else if (other.tag == Tags.bullet) {
      if (!GameApp.dataManager.globalData.isInGame) return;
      if (this._isDie) return;
      var bC = other.node.getComponent('Bullet');
      if (bC._belongTag == self.tag) return;
      if (other.node == this.lastHitBullet) return;
      this.lastHitBullet = other.node;
      this.beDamage(bC._power, bC._belongTag, bC._belongName, bC._isCrit);
    } else if (other.tag == Tags.boom) {
      if (this._isDie) return;
      this.beDamage(999, -2);
    }
  },
  onEndContact: function onEndContact(contact, self, other) {
    if (self.tag == Tags.empty) return;
    if (other.tag == Tags.item) {
      var groundItem = other.node.getComponent('GroundItem');
      if (groundItem.itemType._type == ItemType.weapon) {
        // console.log("初始化")
        this.tempGroundWeapon = null;
        GameApp.eventManager.emit(EventNames.EVENT_SHOW_GUN_UI, false);
      } else if (groundItem.itemType._type == ItemType.item) {}
    }
  },
  pickUpWeapon: function pickUpWeapon() {
    var _kind = this.tempGroundWeapon.itemType._kind;
    if (!this._haveGun) {
      this.tempGroundWeapon.node.destroy();
    } else {
      var _param = {
        _type: ItemType.weapon,
        _kind: GameApp.dataManager.jsonData.WeaponData.indexOf(this.gunData)
      };
      this.tempGroundWeapon.init(_param);
      GameApp.eventManager.emit(EventNames.EVENT_SHOW_GUN_UI, true, this.gunData);
    }
    this.equipWeapon(_kind);
  },
  beDamage: function beDamage(_power, _belongIndex, _belongName, _isCrit) {
    var _this2 = this;
    GameApp.uiManager.showGameObject("InfoLabel", function (node) {
      var originPos = node.parent.convertToNodeSpaceAR(_this2.node.convertToWorldSpaceAR(cc.v2(0.5, 0.5)));
      node.setPosition(originPos);
      //皮肤减伤+装备减伤
      var _isDef = Math.ceil(_power * GameApp.dataManager.globalData.curDef) + Math.ceil(_power * GameApp.dataManager.getEquipItemAttr(EquipType.def));
      _power -= _isDef;
      var str = "<color=red>-" + _power + "</color>";
      if (_isCrit) {
        str = "<color=red>CRIT -" + _power + "</color>";
      }
      if (_isDef) {
        str += "<color=#0fffff> DEF -" + _isDef + "</color>";
      }
      node.getComponent(cc.RichText).string = "<b>" + str + "</b>";
      var desPos = cc.v2(Tools.randomNum(60, 100), Tools.randomNum(60, 100));
      var bezier = [originPos, cc.v2(originPos.x + desPos.x - 20, originPos.y + desPos.y + 20), originPos.add(desPos)];
      var seq = cc.sequence(cc.spawn(cc.fadeIn(0.2), cc.scaleTo(0.3, 1.5), cc.bezierTo(0.3, bezier)), cc.delayTime(0.5), cc.fadeOut(0.3), cc.callFunc(function () {
        node.destroy();
      }));
      node.runAction(seq);
    }, this.node.parent.parent);
    if (GameApp.dataManager.reduceHp(_power)) {
      // console.log('收到子弹攻击')
    } else {
      // console.log('死掉了!!!!!!')
      GameApp.audioManager.playEffect('maleDeath', 0.5);
      this.node.parent = GameApp.uiManager.getGame("GameMap").getChildByName("DeadObjectNode");
      this._pbc.enabled = false;
      this._isDie = true;
      if (_belongIndex == -1) {
        GameApp.uiManager.showToast(GameApp.dataManager.userData.playerName + " was eliminated by poison gas");
      } else if (_belongIndex == -2) {
        GameApp.uiManager.showToast(GameApp.dataManager.userData.playerName + " was eliminated by bombing");
      } else {
        var killNum = GameApp.dataManager.addKillNum(_belongIndex, _belongName);
        if (killNum > 1) {
          var soundIndex = killNum > 5 ? 5 : killNum;
          GameApp.audioManager.playEffect('kill' + soundIndex, 0.5);
          GameApp.uiManager.showToast(_belongName, null, killNum);
        } else {
          GameApp.uiManager.showToast(_belongName + " killed " + GameApp.dataManager.userData.playerName);
        }
      }

      // for (var i in GameApp.dataManager.globalData.allRoleArr) {
      //     if (GameApp.dataManager.globalData.allRoleArr[i].skinData.skinid == this.skinData.skinid) {
      //         GameApp.dataManager.globalData.allRoleArr.splice(i, 1)
      //         break
      //     }
      // }
      if (this._haveGun) {
        var theParentC = GameApp.uiManager.gameRoot.children[0].getComponent("GameMap");
        GameApp.uiManager.showGameObject("GroundItem", function (node) {
          var ddd = theParentC.allGunNode.convertToNodeSpaceAR(_this2.node.convertToWorldSpaceAR(cc.v2(0, 0)));
          node.parent = theParentC.allGunNode;
          node.setPosition(ddd);
          var _param = {
            _type: ItemType.weapon,
            _kind: Tools.getIndex(GameApp.dataManager.jsonData.WeaponData, _this2.gunData)
          };
          // console.log(_param._kind)
          node.getComponent('GroundItem').init(_param);
          GameApp.dataManager.globalData.allGunArr.push(node);
        });
      }
      var arr = GameApp.dataManager.userData.choosedSkinId < 21 ? ['dead'] : ['dead2'];
      this.roleAnim.setAnimation(0, arr[0], false);
      this.gunNode.active = false;
      Tools.removeArray(GameApp.dataManager.globalData.allRoleArr, this.node.getComponent('Player'));
      var theRank = GameApp.dataManager.globalData.allRoleArr.length;
      GameApp.uiManager.getPopup("OverPopup") == null && GameApp.uiManager.showPopup("OverPopup", function (node) {
        node.getComponent("OverPopup").init(false, theRank + 1);
      });
      GameApp.eventManager.emit(EventNames.EVENT_SHOW_ALLROLENUM_UI);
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZ2FtZVxcUGxheWVyLmpzIl0sIm5hbWVzIjpbIl9Kb3lzdGlja0NvbW1vbiIsInJlcXVpcmUiLCJjYyIsIkNsYXNzIiwiQ29tcG9uZW50IiwicHJvcGVydGllcyIsIm1vdmVEaXIiLCJ2MiIsImRpc3BsYXlOYW1lIiwidG9vbHRpcCIsIl9zcGVlZFR5cGUiLCJTcGVlZFR5cGUiLCJTVE9QIiwidHlwZSIsIl9tb3ZlU3BlZWQiLCJzdG9wU3BlZWQiLCJJbnRlZ2VyIiwicm9sZUFuaW0iLCJzcCIsIlNrZWxldG9uIiwiX2d1bkRpciIsImd1bkFuaW0iLCJndW5Ob2RlIiwiTm9kZSIsIl9oYXZlR3VuIiwiZ3VuRGF0YSIsInNraW5EYXRhIiwiX3BiYyIsIlBoeXNpY3NCb3hDb2xsaWRlciIsIm5hbWVVSSIsIkxhYmVsIiwiYnVsbGV0UHJlZmFiIiwiUHJlZmFiIiwidGVtcEdyb3VuZFdlYXBvbiIsImhwQmFyIiwiUHJvZ3Jlc3NCYXIiLCJhbW9CYXIiLCJzdGFyTm9kZSIsImxhc3RIaXRCdWxsZXQiLCJfaXNBaW0iLCJfYWltVGltZXIiLCJfYWltSW50ZXJ2YWwiLCJfc3RlcFRpbWVyIiwiX3N0ZXBJbnRlcnZhbCIsIl9pc0RpZSIsImFycm93Tm9kZSIsIl9tYXBOb0d1biIsIl9pc1Byb3RlY3QiLCJfaXNHYXMiLCJfaW5HYXNUaW1lciIsIl9pbkdhc0ludGVydmFsIiwib25Mb2FkIiwiR2FtZUFwcCIsImV2ZW50TWFuYWdlciIsIm9uIiwiRXZlbnROYW1lcyIsIkVWRU5UX1BMQVlFUl9TSE9PVCIsInNob290IiwiYmluZCIsIkVWRU5UX1BMQVlFUl9SRUxPQUQiLCJyZWxvYWQiLCJFVkVOVF9QSUNLVVBfV0VBUE9OIiwicGlja1VwV2VhcG9uIiwiRVZFTlRfVVBEQVRFX1RPUEJBUl9TSE9XIiwidXBkYXRlUGxheWVyVG9wQmFyU2hvdyIsIkVWRU5UX0FJTSIsImFpbVN0YXRlIiwiRVZFTlRfVEhFR0FNRVNUQVJUIiwidGhlR2FtZVN0YXJ0IiwiRVZFTlRfRkxBU0giLCJkb0ZsYXNoIiwiRVZFTlRfUkVTVU1FX0hFQUxUSCIsImRvUmVzdW1lSGVhbHRoIiwiRVZFTlRfVVBEQVRFX1NUQVJfU0hPVyIsInVwZGF0ZVN0YXJTaG93IiwiZ2V0Q29tcG9uZW50IiwidGFnIiwiVGFncyIsInBsYXllciIsIm9uRW5hYmxlIiwib25EaXNhYmxlIiwib25EZXN0cm95IiwicmVtb3ZlTGlzdGVuZXIiLCJpbml0IiwiZGF0YU1hbmFnZXIiLCJnbG9iYWxEYXRhIiwiaXNJbkdhbWUiLCJyb2xlUHJvdGVjdCIsImpzb25EYXRhIiwiU2tpbnNEYXRhIiwidXNlckRhdGEiLCJjaG9vc2VkU2tpbklkIiwiaW5pdE5hbWVTaG93IiwiaW5pdFNraW5TaG93IiwiYXVkaW9NYW5hZ2VyIiwicGxheUVmZmVjdCIsImFjdGl2ZSIsIm5vZGUiLCJvcGFjaXR5IiwibW92ZSIsInJlc3VtZUhlYWx0aCIsImdldFJlc3VtZUhlYWx0aE51bSIsIl9udW0iLCJfdGhpcyIsInJ1bkFjdGlvbiIsInNlcXVlbmNlIiwiY2FsbEZ1bmMiLCJ1aU1hbmFnZXIiLCJzaG93R2FtZU9iamVjdCIsIlJpY2hUZXh0Iiwic3RyaW5nIiwiYWRkSHAiLCJzZXRQb3NpdGlvbiIsInNlcSIsInNwYXduIiwiZmFkZUluIiwic2NhbGVUbyIsIm1vdmVUbyIsImZhZGVPdXQiLCJkZXN0cm95IiwiZGVsYXlUaW1lIiwicmVwZWF0IiwiX3N1bSIsImkiLCJnZXRJdGVtQXR0ckFyciIsInJhbmsiLCJsZXZlbCIsInBhcnNlSW50Iiwic3Rhck51bSIsImNoaWxkcmVuIiwiU3ByaXRlIiwic3ByaXRlRnJhbWUiLCJjb21tb25BdGxhcyIsImdldFNwcml0ZUZyYW1lIiwicGxheWVyTmFtZSIsInNrZWxldG9uRGF0YSIsIm5vcm1hbFNraW5EYXRhIiwic2V0U2tpbiIsInNraW5uYW1lIiwiYWR2YW5jZVNraW5EYXRhR3JvdXAiLCJhcnIiLCJzZXRBbmltYXRpb24iLCJwcm9ncmVzcyIsImN1ckhwIiwibWF4SHAiLCJjdXJBbW9OdW0iLCJtYXhBbW9OdW0iLCJkdCIsIl9mbGFzaCIsIl9ib3JkZXJHcm91cCIsImdldEdhbWUiLCJlbmVteVNwYXduUG9zR3JvdXBOb2RlIiwibmV3UG9zMSIsInBvc2l0aW9uIiwiYWRkIiwibXVsIiwieCIsInkiLCJ0aGVBbmdsZSIsIm1pc2MiLCJyYWRpYW5zVG9EZWdyZWVzIiwiTWF0aCIsImF0YW4yIiwic2NhbGVYIiwibmV3UG9zIiwiZW1pdCIsIkVWRU5UX1VQREFURV9NSVBNQVBfUExBWUVSIiwic2V0U3BlZWRUeXBlIiwiX3R5cGUiLCJzZXREaXIiLCJfZGlyIiwic2V0R3VuRGlyIiwicm90YXRpb24iLCJzY2FsZVkiLCJzZXRBcnJvd0RpciIsInBhcmVudCIsInVwZGF0ZSIsImxpZmVUaW1lIiwiTk9STUFMIiwiY3VyU3BlZWQiLCJGQVNUIiwiZmxvb3IiLCJnZXRFcXVpcEl0ZW1BdHRyIiwiRXF1aXBUeXBlIiwic3BlZWQiLCJjaGVja0dhcyIsImFycm93VG9OZWFyZXN0R3VuIiwiYWltVG9OZWFyZXN0IiwibGF0ZVVwZGF0ZSIsIm1hcENhbWVyYSIsImdhc0NvbmZpZyIsImRpc3RhbmNlIiwic2FmZVBvc2l0aW9uIiwic3ViIiwibWFnIiwiZ2FzQ2lyY2xlIiwiYmVEYW1hZ2UiLCJldmVudCIsImFsbFJvbGVBcnIiLCJjb25jYXQiLCJUb29scyIsInJlbW92ZUFycmF5IiwibWluRGlzIiwiaW5kZXgiLCJsZW5ndGgiLCJyYW5nZSIsImRpciIsImFpbUVuZW15Iiwibm9ybWFsaXplIiwiYWxsR3VuQXJyIiwiYWltR3VuIiwicmVkdWNlQW1vIiwicG93ZXIiLCJjZWlsIiwiY3VyRGFtYWdlIiwiZGFtYWdlIiwiaXNDcml0IiwiY3VyQ3JpdCIsImNyaXQiLCJ3ZWFwb25pZCIsImJ1bGxldDEiLCJpbnN0YW50aWF0ZSIsImJ1bGxldDIiLCJidWxsZXQzIiwiYnVsbGV0UG9zIiwiY29udmVydFRvTm9kZVNwYWNlQVIiLCJjb252ZXJ0VG9Xb3JsZFNwYWNlQVIiLCJjbG9uZUd1bkRpciIsImJ1bGxldEMxIiwiX2JlbG9uZ1RhZyIsIl9iZWxvbmdOYW1lIiwiX2ZseURpciIsImJ1bGxldEMyIiwicm90YXRlIiwiZGVncmVlc1RvUmFkaWFucyIsImJ1bGxldEMzIiwiYnVsbGV0IiwiYnVsbGV0QyIsImdldFVJIiwidWlSb290IiwibmFtZSIsInJlbG9hZEJ0bkNsaWNrIiwiZXF1aXBXZWFwb24iLCJfa2luZCIsIldlYXBvbkRhdGEiLCJFVkVOVF9TSE9XX1JFTE9BRF9VSSIsInNob290SW50ZXJ2YWwiLCJzaG9vdGRlbGF5IiwicmVsb2FkSW50ZXJ2YWwiLCJyZWxvYWRkZWxheSIsImNsaXBudW0iLCJyZWxvYWRBbW8iLCJndW5Ta2luRGF0YUdyb3VwIiwiZ2V0SXRlbSIsIm9uQmVnaW5Db250YWN0IiwiY29udGFjdCIsInNlbGYiLCJvdGhlciIsImVtcHR5IiwiaXRlbSIsImdyb3VuZEl0ZW0iLCJpdGVtVHlwZSIsIkl0ZW1UeXBlIiwid2VhcG9uIiwiRVZFTlRfU0hPV19HVU5fVUkiLCJiQyIsIl9wb3dlciIsIl9pc0NyaXQiLCJib29tIiwib25FbmRDb250YWN0IiwiX3BhcmFtIiwiaW5kZXhPZiIsIl9iZWxvbmdJbmRleCIsIl90aGlzMiIsIm9yaWdpblBvcyIsIl9pc0RlZiIsImN1ckRlZiIsImRlZiIsInN0ciIsImRlc1BvcyIsInJhbmRvbU51bSIsImJlemllciIsImJlemllclRvIiwicmVkdWNlSHAiLCJnZXRDaGlsZEJ5TmFtZSIsImVuYWJsZWQiLCJzaG93VG9hc3QiLCJraWxsTnVtIiwiYWRkS2lsbE51bSIsInNvdW5kSW5kZXgiLCJ0aGVQYXJlbnRDIiwiZ2FtZVJvb3QiLCJkZGQiLCJhbGxHdW5Ob2RlIiwiZ2V0SW5kZXgiLCJwdXNoIiwidGhlUmFuayIsImdldFBvcHVwIiwic2hvd1BvcHVwIiwiRVZFTlRfU0hPV19BTExST0xFTlVNX1VJIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLElBQUFBLGVBQUEsR0FBQUMsT0FBQTtBQUVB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LENBQUMsQ0FBQyxFQUFFLEtBQUssQ0FBQztNQUM1QyxJQUFJLENBQUN0SCxPQUFPLENBQUMwRSxNQUFNLEdBQUcsS0FBSztNQUMzQndHLEtBQUssQ0FBQ0MsV0FBVyxDQUFDckosT0FBTyxDQUFDZ0MsV0FBVyxDQUFDQyxVQUFVLENBQUNpSCxVQUFVLEVBQUUsSUFBSSxDQUFDckcsSUFBSSxDQUFDdEIsWUFBWSxDQUFDLFFBQVEsQ0FBQyxDQUFDO01BQzlGLElBQUk2TixPQUFPLEdBQUdwUCxPQUFPLENBQUNnQyxXQUFXLENBQUNDLFVBQVUsQ0FBQ2lILFVBQVUsQ0FBQ00sTUFBTTtNQUM5RHhKLE9BQU8sQ0FBQ3VELFNBQVMsQ0FBQzhMLFFBQVEsQ0FBQyxXQUFXLENBQUMsSUFBSSxJQUFJLElBQUlyUCxPQUFPLENBQUN1RCxTQUFTLENBQUMrTCxTQUFTLENBQUMsV0FBVyxFQUFFLFVBQUN6TSxJQUFJLEVBQUs7UUFDbEdBLElBQUksQ0FBQ3RCLFlBQVksQ0FBQyxXQUFXLENBQUMsQ0FBQ1EsSUFBSSxDQUFDLEtBQUssRUFBRXFOLE9BQU8sR0FBRyxDQUFDLENBQUM7TUFDM0QsQ0FBQyxDQUFDO01BQ0ZwUCxPQUFPLENBQUNDLFlBQVksQ0FBQ2dILElBQUksQ0FBQzlHLFVBQVUsQ0FBQ29QLHdCQUF3QixDQUFDO0lBRWxFO0VBQ0o7QUFDSixDQUFDLENBQUMiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IFNwZWVkVHlwZSB9IGZyb20gJ0pveXN0aWNrQ29tbW9uJ1xyXG5cclxuY2MuQ2xhc3Moe1xyXG4gICAgZXh0ZW5kczogY2MuQ29tcG9uZW50LFxyXG4gICAgcHJvcGVydGllczoge1xyXG5cclxuICAgICAgICAvLyBmcm9tIGpveXN0aWNrXHJcbiAgICAgICAgbW92ZURpcjoge1xyXG4gICAgICAgICAgICBkZWZhdWx0OiBjYy52MigxLCAwKSxcclxuICAgICAgICAgICAgZGlzcGxheU5hbWU6ICdNb3ZlIERpcicsXHJcbiAgICAgICAgICAgIHRvb2x0aXA6ICfnp7vliqjmlrnlkJEnLFxyXG4gICAgICAgIH0sXHJcbiAgICAgICAgX3NwZWVkVHlwZToge1xyXG4gICAgICAgICAgICBkZWZhdWx0OiBTcGVlZFR5cGUuU1RPUCxcclxuICAgICAgICAgICAgZGlzcGxheU5hbWU6ICdTcGVlZCBUeXBlJyxcclxuICAgICAgICAgICAgdHlwZTogU3BlZWRUeXBlLFxyXG4gICAgICAgICAgICB0b29sdGlwOiAn6YCf5bqm57qn5YirJ1xyXG4gICAgICAgIH0sXHJcblxyXG4gICAgICAgIC8vIGZyb20gc2VsZlxyXG4gICAgICAgIF9tb3ZlU3BlZWQ6IHtcclxuICAgICAgICAgICAgZGVmYXVsdDogMCxcclxuICAgICAgICAgICAgZGlzcGxheU5hbWU6ICdNb3ZlIFNwZWVkJyxcclxuICAgICAgICAgICAgdG9vbHRpcDogJ+enu+WKqOmAn+W6pidcclxuICAgICAgICB9LFxyXG5cclxuICAgICAgICBzdG9wU3BlZWQ6IHtcclxuICAgICAgICAgICAgZGVmYXVsdDogMCxcclxuICAgICAgICAgICAgdHlwZTogY2MuSW50ZWdlcixcclxuICAgICAgICAgICAgdG9vbHRpcDogJ+WBnOatouaXtumAn+W6pidcclxuICAgICAgICB9LFxyXG4gICAgICAgIC8vIG5vcm1hbFNwZWVkOiB7Ly/mmoLml7bkuI3nlKhcclxuICAgICAgICAvLyAgICAgZGVmYXVsdDogMTAwLFxyXG4gICAgICAgIC8vICAgICB0eXBlOiBjYy5JbnRlZ2VyLFxyXG4gICAgICAgIC8vICAgICB0b29sdGlwOiAn5q2j5bi46YCf5bqmJ1xyXG4gICAgICAgIC8vIH0sXHJcbiAgICAgICAgLy8gZmFzdFNwZWVkOiB7Ly/mmoLml7bkuI3nlKhcclxuICAgICAgICAvLyAgICAgZGVmYXVsdDogMjAwLFxyXG4gICAgICAgIC8vICAgICB0eXBlOiBjYy5JbnRlZ2VyLFxyXG4gICAgICAgIC8vICAgICB0b29sdGlwOiAn5pyA5b+r6YCf5bqmJ1xyXG4gICAgICAgIC8vIH0sXHJcblxyXG4gICAgICAgIHJvbGVBbmltOiB7XHJcbiAgICAgICAgICAgIGRlZmF1bHQ6IG51bGwsXHJcbiAgICAgICAgICAgIHR5cGU6IHNwLlNrZWxldG9uLFxyXG4gICAgICAgICAgICB0b29sdGlwOiAn6KeS6Imy55qEU3BpbmXliqjnlLvnu4Tku7YnLFxyXG4gICAgICAgIH0sXHJcbiAgICAgICAgX2d1bkRpcjoge1xyXG4gICAgICAgICAgICBkZWZhdWx0OiBjYy52MigxLCAwKSxcclxuICAgICAgICB9LFxyXG4gICAgICAgIGd1bkFuaW06IHtcclxuICAgICAgICAgICAgZGVmYXVsdDogbnVsbCxcclxuICAgICAgICAgICAgdHlwZTogc3AuU2tlbGV0b24sXHJcbiAgICAgICAgICAgIHRvb2x0aXA6ICfmnqrnmoRTcGluZeWKqOeUu+e7hOS7ticsXHJcbiAgICAgICAgfSxcclxuICAgICAgICBndW5Ob2RlOiB7XHJcbiAgICAgICAgICAgIGRlZmF1bHQ6IG51bGwsXHJcbiAgICAgICAgICAgIHR5cGU6IGNjLk5vZGUsXHJcbiAgICAgICAgICAgIHRvb2x0aXA6ICfmnqroioLngrknLFxyXG4gICAgICAgIH0sXHJcbiAgICAgICAgX2hhdmVHdW46IGZhbHNlLFxyXG4gICAgICAgIGd1bkRhdGE6IHtcclxuICAgICAgICAgICAgZGVmYXVsdDoge31cclxuICAgICAgICB9LFxyXG4gICAgICAgIHNraW5EYXRhOiB7XHJcbiAgICAgICAgICAgIGRlZmF1bHQ6IHt9XHJcbiAgICAgICAgfSxcclxuICAgICAgICBfcGJjOiBjYy5QaHlzaWNzQm94Q29sbGlkZXIsXHJcbiAgICAgICAgbmFtZVVJOiBjYy5MYWJlbCxcclxuICAgICAgICBidWxsZXRQcmVmYWI6IGNjLlByZWZhYixcclxuXHJcbiAgICAgICAgdGVtcEdyb3VuZFdlYXBvbjogbnVsbCxcclxuXHJcbiAgICAgICAgaHBCYXI6IGNjLlByb2dyZXNzQmFyLFxyXG4gICAgICAgIGFtb0JhcjogY2MuUHJvZ3Jlc3NCYXIsXHJcblxyXG4gICAgICAgIHN0YXJOb2RlOiBjYy5Ob2RlLFxyXG4gICAgICAgIGxhc3RIaXRCdWxsZXQ6IG51bGwsIC8v6YG/5YWN6KKr54Gr566t562S55qE54iG54K46IyD5Zu05oiW5a+85by55aS06YeN5aSN6K6h566X5Lyk5a6zXHJcbiAgICAgICAgX2lzQWltOiBmYWxzZSwvL+eehOWHhueKtuaAge+8jOatpOeKtuaAgeS4i+aequS4jeWPr+iHquS4u+i9rOWQke+8jOmBv+WFjemsvOeVnFxyXG4gICAgICAgIF9haW1UaW1lcjogMCxcclxuICAgICAgICBfYWltSW50ZXJ2YWw6IDAuMDUsXHJcbiAgICAgICAgX3N0ZXBUaW1lcjogMCxcclxuICAgICAgICBfc3RlcEludGVydmFsOiAwLjMsXHJcbiAgICAgICAgX2lzRGllOiBmYWxzZSxcclxuICAgICAgICBhcnJvd05vZGU6IGNjLk5vZGUsXHJcbiAgICAgICAgX21hcE5vR3VuOiBmYWxzZSxcclxuICAgICAgICBfaXNQcm90ZWN0OiBmYWxzZSxcclxuICAgICAgICBfaXNHYXM6IGZhbHNlLFxyXG4gICAgICAgIF9pbkdhc1RpbWVyOiAwLFxyXG4gICAgICAgIF9pbkdhc0ludGVydmFsOiAwLjUsXHJcbiAgICB9LFxyXG4gICAgb25Mb2FkKCkge1xyXG4gICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLm9uKEV2ZW50TmFtZXMuRVZFTlRfUExBWUVSX1NIT09ULCB0aGlzLnNob290LmJpbmQodGhpcykpXHJcbiAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIub24oRXZlbnROYW1lcy5FVkVOVF9QTEFZRVJfUkVMT0FELCB0aGlzLnJlbG9hZC5iaW5kKHRoaXMpKVxyXG4gICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLm9uKEV2ZW50TmFtZXMuRVZFTlRfUElDS1VQX1dFQVBPTiwgdGhpcy5waWNrVXBXZWFwb24uYmluZCh0aGlzKSlcclxuICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5vbihFdmVudE5hbWVzLkVWRU5UX1VQREFURV9UT1BCQVJfU0hPVywgdGhpcy51cGRhdGVQbGF5ZXJUb3BCYXJTaG93LmJpbmQodGhpcykpXHJcbiAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIub24oRXZlbnROYW1lcy5FVkVOVF9BSU0sIHRoaXMuYWltU3RhdGUuYmluZCh0aGlzKSlcclxuICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5vbihFdmVudE5hbWVzLkVWRU5UX1RIRUdBTUVTVEFSVCwgdGhpcy50aGVHYW1lU3RhcnQuYmluZCh0aGlzKSlcclxuICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5vbihFdmVudE5hbWVzLkVWRU5UX0ZMQVNILCB0aGlzLmRvRmxhc2guYmluZCh0aGlzKSlcclxuICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5vbihFdmVudE5hbWVzLkVWRU5UX1JFU1VNRV9IRUFMVEgsIHRoaXMuZG9SZXN1bWVIZWFsdGguYmluZCh0aGlzKSlcclxuICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5vbihFdmVudE5hbWVzLkVWRU5UX1VQREFURV9TVEFSX1NIT1csIHRoaXMudXBkYXRlU3RhclNob3cuYmluZCh0aGlzKSlcclxuICAgICAgICB0aGlzLl9wYmMgPSB0aGlzLmdldENvbXBvbmVudChjYy5QaHlzaWNzQm94Q29sbGlkZXIpXHJcbiAgICAgICAgLy8gY29uc29sZS5sb2codGhpcy5fcGJjKVxyXG4gICAgICAgIHRoaXMuX3BiYy50YWcgPSBUYWdzLnBsYXllclxyXG4gICAgfSxcclxuICAgIG9uRW5hYmxlKCkge1xyXG5cclxuICAgIH0sXHJcbiAgICBvbkRpc2FibGUoKSB7XHJcblxyXG4gICAgfSxcclxuICAgIG9uRGVzdHJveSgpIHtcclxuICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5yZW1vdmVMaXN0ZW5lcihFdmVudE5hbWVzLkVWRU5UX1BMQVlFUl9TSE9PVClcclxuICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5yZW1vdmVMaXN0ZW5lcihFdmVudE5hbWVzLkVWRU5UX1BMQVlFUl9SRUxPQUQpXHJcbiAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIucmVtb3ZlTGlzdGVuZXIoRXZlbnROYW1lcy5FVkVOVF9QSUNLVVBfV0VBUE9OKVxyXG4gICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLnJlbW92ZUxpc3RlbmVyKEV2ZW50TmFtZXMuRVZFTlRfVVBEQVRFX1RPUEJBUl9TSE9XKVxyXG4gICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLnJlbW92ZUxpc3RlbmVyKEV2ZW50TmFtZXMuRVZFTlRfQUlNKVxyXG4gICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLnJlbW92ZUxpc3RlbmVyKEV2ZW50TmFtZXMuRVZFTlRfVEhFR0FNRVNUQVJUKVxyXG4gICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLnJlbW92ZUxpc3RlbmVyKEV2ZW50TmFtZXMuRVZFTlRfRkxBU0gpXHJcbiAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIucmVtb3ZlTGlzdGVuZXIoRXZlbnROYW1lcy5FVkVOVF9SRVNVTUVfSEVBTFRIKVxyXG4gICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLnJlbW92ZUxpc3RlbmVyKEV2ZW50TmFtZXMuRVZFTlRfVVBEQVRFX1NUQVJfU0hPVylcclxuXHJcbiAgICB9LFxyXG4gICAgaW5pdCgpIHtcclxuICAgICAgICAvLyB0aGlzLnNjaGVkdWxlKCgpID0+IHtcclxuICAgICAgICAvLyAgICAgY29uc29sZS5sb2coR2FtZUFwcC5kYXRhTWFuYWdlci51c2VyRGF0YS5jaG9vc2VkU2tpbklkKVxyXG4gICAgICAgIC8vICAgICBHYW1lQXBwLmRhdGFNYW5hZ2VyLnNldFNraW5JZChHYW1lQXBwLmRhdGFNYW5hZ2VyLnVzZXJEYXRhLmNob29zZWRTa2luSWQgKz0gMSlcclxuICAgICAgICAvLyB9LCAyKTtcclxuICAgICAgICBpZiAoR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmlzSW5HYW1lKSB7XHJcbiAgICAgICAgICAgIHRoaXMucm9sZVByb3RlY3QoKVxyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLnNraW5EYXRhID0gR2FtZUFwcC5kYXRhTWFuYWdlci5qc29uRGF0YS5Ta2luc0RhdGFbR2FtZUFwcC5kYXRhTWFuYWdlci51c2VyRGF0YS5jaG9vc2VkU2tpbklkIC0gMV1cclxuICAgICAgICB0aGlzLmluaXROYW1lU2hvdygpXHJcbiAgICAgICAgdGhpcy5pbml0U2tpblNob3coKVxyXG5cclxuICAgIH0sXHJcbiAgICByb2xlUHJvdGVjdCgpIHtcclxuICAgICAgICBHYW1lQXBwLmF1ZGlvTWFuYWdlci5wbGF5RWZmZWN0KCdub3RpY2VGaW5kR3VuJywgMC41KVxyXG4gICAgICAgIGlmICghdGhpcy5faGF2ZUd1bikge1xyXG4gICAgICAgICAgICB0aGlzLl9pc1Byb3RlY3QgPSB0cnVlXHJcbiAgICAgICAgICAgIHRoaXMuYXJyb3dOb2RlLmFjdGl2ZSA9IHRydWVcclxuICAgICAgICB9XHJcbiAgICAgICAgdGhpcy5ub2RlLm9wYWNpdHkgPSAxMDBcclxuICAgIH0sXHJcbiAgICB0aGVHYW1lU3RhcnQoKSB7XHJcbiAgICAgICAgdGhpcy5faXNQcm90ZWN0ID0gZmFsc2VcclxuICAgICAgICB0aGlzLm5vZGUub3BhY2l0eSA9IDI1NVxyXG4gICAgfSxcclxuICAgIGRvRmxhc2goKSB7XHJcbiAgICAgICAgaWYgKHRoaXMuX2lzRGllKSByZXR1cm47XHJcbiAgICAgICAgdGhpcy5tb3ZlKG51bGwsIHRydWUpXHJcbiAgICB9LFxyXG4gICAgZG9SZXN1bWVIZWFsdGgoKSB7XHJcbiAgICAgICAgaWYgKHRoaXMuX2lzRGllKSByZXR1cm47XHJcbiAgICAgICAgdGhpcy5yZXN1bWVIZWFsdGgoR2FtZUFwcC5kYXRhTWFuYWdlci5nZXRSZXN1bWVIZWFsdGhOdW0oKSlcclxuICAgIH0sXHJcbiAgICByZXN1bWVIZWFsdGgoX251bSkge1xyXG4gICAgICAgIHRoaXMubm9kZS5ydW5BY3Rpb24oY2Muc2VxdWVuY2UoY2MuY2FsbEZ1bmMoKCkgPT4ge1xyXG4gICAgICAgICAgICBHYW1lQXBwLnVpTWFuYWdlci5zaG93R2FtZU9iamVjdChcIkluZm9MYWJlbFwiLCAobm9kZSkgPT4ge1xyXG4gICAgICAgICAgICAgICAgbm9kZS5nZXRDb21wb25lbnQoY2MuUmljaFRleHQpLnN0cmluZyA9IFwiPGI+PGNvbG9yPWdyZWVuPitcIiArIF9udW0gKyBcIjwvY29sb3I+PC9iPlwiXHJcbiAgICAgICAgICAgICAgICBsZXQgaW5pdCA9IGNjLmNhbGxGdW5jKCgpID0+IHtcclxuICAgICAgICAgICAgICAgICAgICBHYW1lQXBwLmRhdGFNYW5hZ2VyLmFkZEhwKF9udW0pXHJcbiAgICAgICAgICAgICAgICAgICAgbm9kZS5zZXRQb3NpdGlvbigwLCAxMTApXHJcbiAgICAgICAgICAgICAgICB9KVxyXG4gICAgICAgICAgICAgICAgbGV0IHNlcSA9IGNjLnNlcXVlbmNlKGluaXQsIGNjLnNwYXduKGNjLmZhZGVJbigwLjIpLCBjYy5zY2FsZVRvKDAsIDEuNSksIGNjLm1vdmVUbygwLjMsIGNjLnYyKDAsIDE5MCkpKSwgY2MuZmFkZU91dCgwLjMpLCBjYy5jYWxsRnVuYygoKSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgbm9kZS5kZXN0cm95KClcclxuICAgICAgICAgICAgICAgIH0pKVxyXG4gICAgICAgICAgICAgICAgbm9kZS5ydW5BY3Rpb24oc2VxKVxyXG4gICAgICAgICAgICB9LCB0aGlzLm5vZGUpXHJcbiAgICAgICAgfSksIGNjLmRlbGF5VGltZSgwLjMpKS5yZXBlYXQoNCkpXHJcbiAgICB9LFxyXG4gICAgdXBkYXRlU3RhclNob3coKSB7XHJcbiAgICAgICAgdmFyIF9zdW0gPSAwXHJcbiAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCA0OyBpKyspIHtcclxuICAgICAgICAgICAgX3N1bSArPSBHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEuZ2V0SXRlbUF0dHJBcnJbaV0ucmFua1xyXG4gICAgICAgIH1cclxuICAgICAgICBpZiAoX3N1bSA9PSAwKSB7XHJcbiAgICAgICAgICAgIC8vIGNvbnNvbGUubG9nKFwi5rKh5pyJ5pifXCIpXHJcbiAgICAgICAgICAgIHRoaXMuc3Rhck5vZGUuYWN0aXZlID0gZmFsc2VcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICB2YXIgbGV2ZWwgPSBwYXJzZUludCgoX3N1bSAtIDEpIC8gMylcclxuICAgICAgICAgICAgdmFyIHN0YXJOdW0gPSBfc3VtIC0gbGV2ZWwgKiAzXHJcbiAgICAgICAgICAgIC8vIGNvbnNvbGUubG9nKGxldmVsKVxyXG4gICAgICAgICAgICAvLyBjb25zb2xlLmxvZyhzdGFyTnVtKVxyXG4gICAgICAgICAgICB0aGlzLnN0YXJOb2RlLmNoaWxkcmVuWzBdLmdldENvbXBvbmVudChjYy5TcHJpdGUpLnNwcml0ZUZyYW1lID0gR2FtZUFwcC51aU1hbmFnZXIuY29tbW9uQXRsYXMuZ2V0U3ByaXRlRnJhbWUoXCJsZXZlbF9iZ19cIiArIChsZXZlbCArIDEpKVxyXG4gICAgICAgICAgICB0aGlzLnN0YXJOb2RlLmNoaWxkcmVuWzFdLmdldENvbXBvbmVudChjYy5TcHJpdGUpLnNwcml0ZUZyYW1lID0gR2FtZUFwcC51aU1hbmFnZXIuY29tbW9uQXRsYXMuZ2V0U3ByaXRlRnJhbWUoXCJsZXZlbF9zdGFyX1wiICsgKGxldmVsICsgMSkgKyBcIl9cIiArIHN0YXJOdW0pXHJcbiAgICAgICAgICAgIHRoaXMuc3Rhck5vZGUuYWN0aXZlID0gdHJ1ZVxyXG4gICAgICAgICAgICAvLyBjb25zb2xlLmxvZyh0aGlzLnN0YXJOb2RlKVxyXG4gICAgICAgIH1cclxuICAgIH0sXHJcbiAgICBpbml0TmFtZVNob3coKSB7XHJcbiAgICAgICAgdGhpcy5uYW1lVUkuc3RyaW5nID0gR2FtZUFwcC5kYXRhTWFuYWdlci51c2VyRGF0YS5wbGF5ZXJOYW1lXHJcbiAgICAgICAgLy8gdmFyIGNvbG9ySW5kZXggPSBNYXRoLmZsb29yKCh0aGlzLnNraW5EYXRhLnNraW5pZCAtIDEpIC8gNSlcclxuICAgICAgICAvLyB0aGlzLm5hbWVVSS5ub2RlLmNvbG9yID0gbmV3IGNjLkNvbG9yKCkuZnJvbUhFWChOYW1lQ29sb3JbY29sb3JJbmRleF0pO1xyXG4gICAgfSxcclxuICAgIGluaXRTa2luU2hvdygpIHtcclxuICAgICAgICBpZiAoR2FtZUFwcC5kYXRhTWFuYWdlci51c2VyRGF0YS5jaG9vc2VkU2tpbklkIDwgMjEpIHtcclxuICAgICAgICAgICAgdGhpcy5yb2xlQW5pbS5za2VsZXRvbkRhdGEgPSBHYW1lQXBwLnVpTWFuYWdlci5ub3JtYWxTa2luRGF0YVxyXG4gICAgICAgICAgICB0aGlzLnJvbGVBbmltLnNldFNraW4odGhpcy5za2luRGF0YS5za2lubmFtZSlcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICB0aGlzLnJvbGVBbmltLnNrZWxldG9uRGF0YSA9IEdhbWVBcHAudWlNYW5hZ2VyLmFkdmFuY2VTa2luRGF0YUdyb3VwW0dhbWVBcHAuZGF0YU1hbmFnZXIudXNlckRhdGEuY2hvb3NlZFNraW5JZCAtIDIxXVxyXG4gICAgICAgIH1cclxuICAgICAgICB2YXIgYXJyID0gR2FtZUFwcC5kYXRhTWFuYWdlci51c2VyRGF0YS5jaG9vc2VkU2tpbklkIDwgMjEgPyBbJ2F3YWl0J10gOiBbJ2F3YWl0X2ZpZ2h0XzEnXVxyXG4gICAgICAgIHRoaXMucm9sZUFuaW0uc2V0QW5pbWF0aW9uKDAsIGFyclswXSwgdHJ1ZSlcclxuICAgIH0sXHJcbiAgICB1cGRhdGVQbGF5ZXJUb3BCYXJTaG93KCkge1xyXG4gICAgICAgIHRoaXMuaHBCYXIucHJvZ3Jlc3MgPSBHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEuY3VySHAgLyBHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEubWF4SHBcclxuICAgICAgICB0aGlzLmFtb0Jhci5wcm9ncmVzcyA9IEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5jdXJBbW9OdW0gLyBHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEubWF4QW1vTnVtXHJcbiAgICB9LFxyXG4gICAgLy8gbWV0aG9kc1xyXG4gICAgbW92ZShkdCwgX2ZsYXNoKSB7XHJcbiAgICAgICAgaWYgKF9mbGFzaCkge1xyXG4gICAgICAgICAgICB2YXIgX2JvcmRlckdyb3VwID0gR2FtZUFwcC51aU1hbmFnZXIuZ2V0R2FtZShcIkdhbWVNYXBcIikuZ2V0Q29tcG9uZW50KFwiR2FtZU1hcFwiKS5lbmVteVNwYXduUG9zR3JvdXBOb2RlLmNoaWxkcmVuXHJcbiAgICAgICAgICAgIC8vIGNvbnNvbGUubG9nKF9ib3JkZXJHcm91cClcclxuICAgICAgICAgICAgbGV0IG5ld1BvczEgPSB0aGlzLm5vZGUucG9zaXRpb24uYWRkKHRoaXMubW92ZURpci5tdWwoMTAwMCkpO1xyXG4gICAgICAgICAgICBpZiAobmV3UG9zMS54IDwgX2JvcmRlckdyb3VwWzBdLngpIHtcclxuICAgICAgICAgICAgICAgIG5ld1BvczEueCA9IF9ib3JkZXJHcm91cFswXS54XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgaWYgKG5ld1BvczEueCA+IF9ib3JkZXJHcm91cFsxXS54KSB7XHJcbiAgICAgICAgICAgICAgICBuZXdQb3MxLnggPSBfYm9yZGVyR3JvdXBbMV0ueFxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIGlmIChuZXdQb3MxLnkgPiBfYm9yZGVyR3JvdXBbMF0ueSkge1xyXG4gICAgICAgICAgICAgICAgbmV3UG9zMS55ID0gX2JvcmRlckdyb3VwWzBdLnlcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBpZiAobmV3UG9zMS55IDwgX2JvcmRlckdyb3VwWzJdLnkpIHtcclxuICAgICAgICAgICAgICAgIG5ld1BvczEueSA9IF9ib3JkZXJHcm91cFsyXS55XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgdGhpcy5ub2RlLnNldFBvc2l0aW9uKG5ld1BvczEpO1xyXG4gICAgICAgICAgICBHYW1lQXBwLmF1ZGlvTWFuYWdlci5wbGF5RWZmZWN0KCdmbGFzaCcpXHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcbiAgICAgICAgaWYgKHRoaXMuX21vdmVTcGVlZCAhPSAwKSB7XHJcbiAgICAgICAgICAgIHRoaXMuX3N0ZXBUaW1lciAtPSBkdDtcclxuICAgICAgICAgICAgaWYgKHRoaXMuX3N0ZXBUaW1lciA8IDApIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuX3N0ZXBUaW1lciA9IHRoaXMuX3N0ZXBJbnRlcnZhbFxyXG4gICAgICAgICAgICAgICAgR2FtZUFwcC5hdWRpb01hbmFnZXIucGxheUVmZmVjdCgncnVuJywgMC4zKVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgICAgIHZhciB0aGVBbmdsZSA9IDkwIC0gY2MubWlzYy5yYWRpYW5zVG9EZWdyZWVzKE1hdGguYXRhbjIodGhpcy5tb3ZlRGlyLnksIHRoaXMubW92ZURpci54KSlcclxuICAgICAgICBpZiAodGhlQW5nbGUgPiAxODAgfHwgdGhlQW5nbGUgPCAwKSB7XHJcbiAgICAgICAgICAgIHRoaXMucm9sZUFuaW0ubm9kZS5zY2FsZVggPSAtMVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIHRoaXMucm9sZUFuaW0ubm9kZS5zY2FsZVggPSAxXHJcbiAgICAgICAgfVxyXG4gICAgICAgIGxldCBuZXdQb3MgPSB0aGlzLm5vZGUucG9zaXRpb24uYWRkKHRoaXMubW92ZURpci5tdWwodGhpcy5fbW92ZVNwZWVkICogZHQpKTtcclxuICAgICAgICB0aGlzLm5vZGUuc2V0UG9zaXRpb24obmV3UG9zKTtcclxuICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5lbWl0KEV2ZW50TmFtZXMuRVZFTlRfVVBEQVRFX01JUE1BUF9QTEFZRVIsIGNjLnYyKHRoaXMubm9kZS54IC8gNTAsIHRoaXMubm9kZS55IC8gNTApKVxyXG4gICAgICAgIC8vIHRoaXMucm9sZUFuaW0ubm9kZS5zZXRQb3NpdGlvbigwLCAwKVxyXG4gICAgfSxcclxuICAgIHNldFNwZWVkVHlwZShfdHlwZSkge1xyXG4gICAgICAgIGlmICh0aGlzLl9pc0RpZSkgcmV0dXJuO1xyXG4gICAgICAgIGlmICh0aGlzLl9zcGVlZFR5cGUgIT0gX3R5cGUpIHtcclxuICAgICAgICAgICAgdGhpcy5fc3BlZWRUeXBlID0gX3R5cGVcclxuXHJcbiAgICAgICAgICAgIHZhciBhcnIgPSBHYW1lQXBwLmRhdGFNYW5hZ2VyLnVzZXJEYXRhLmNob29zZWRTa2luSWQgPCAyMSA/IFsnYXdhaXQnLCAncnVuMicsICdydW4yJ10gOiBbJ2F3YWl0X2ZpZ2h0XzEnLCAncnVuJywgJ3J1biddXHJcbiAgICAgICAgICAgIHRoaXMucm9sZUFuaW0gJiYgdGhpcy5yb2xlQW5pbS5zZXRBbmltYXRpb24oMCwgYXJyW190eXBlXSwgdHJ1ZSlcclxuICAgICAgICB9XHJcbiAgICB9LFxyXG4gICAgc2V0RGlyKF9kaXIpIHtcclxuICAgICAgICBpZiAodGhpcy5faXNEaWUpIHJldHVybjtcclxuICAgICAgICB0aGlzLm1vdmVEaXIgPSBfZGlyXHJcbiAgICAgICAgaWYgKHRoaXMuX2lzQWltKSByZXR1cm47XHJcbiAgICAgICAgdGhpcy5zZXRHdW5EaXIoX2RpcilcclxuICAgIH0sXHJcbiAgICBzZXRHdW5EaXIoX2Rpcikge1xyXG4gICAgICAgIGlmICghdGhpcy5faGF2ZUd1bikgcmV0dXJuXHJcbiAgICAgICAgaWYgKCF0aGlzLmd1bk5vZGUpIHJldHVyblxyXG4gICAgICAgIGlmIChfZGlyID09IG51bGwpIHtcclxuICAgICAgICAgICAgX2RpciA9IHRoaXMubW92ZURpclxyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLl9ndW5EaXIgPSBfZGlyXHJcbiAgICAgICAgdGhpcy5ndW5Ob2RlLnJvdGF0aW9uID0gLWNjLm1pc2MucmFkaWFuc1RvRGVncmVlcyhcclxuICAgICAgICAgICAgTWF0aC5hdGFuMihfZGlyLnksIF9kaXIueClcclxuICAgICAgICApO1xyXG4gICAgICAgIGxldCB0aGVBbmdsZSA9IDkwIC0gdGhpcy5ndW5Ob2RlLnJvdGF0aW9uXHJcblxyXG4gICAgICAgIGlmICh0aGVBbmdsZSA+IDE4MCB8fCB0aGVBbmdsZSA8IDApIHtcclxuICAgICAgICAgICAgdGhpcy5ndW5Ob2RlLnNjYWxlWSA9IC0xXHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgdGhpcy5ndW5Ob2RlLnNjYWxlWSA9IDFcclxuICAgICAgICB9XHJcbiAgICB9LFxyXG4gICAgc2V0QXJyb3dEaXIoX2Rpcikge1xyXG4gICAgICAgIHRoaXMuYXJyb3dOb2RlLnNldFBvc2l0aW9uKGNjLnYyKHRoaXMuYXJyb3dOb2RlLnBhcmVudC5wb3NpdGlvbikuYWRkKF9kaXIubXVsKDEwMCkpKVxyXG4gICAgICAgIHRoaXMuYXJyb3dOb2RlLmNoaWxkcmVuWzBdLmNoaWxkcmVuWzBdLnNldFBvc2l0aW9uKGNjLnYyKHRoaXMuYXJyb3dOb2RlLmNoaWxkcmVuWzBdLnBvc2l0aW9uKS5hZGQoX2Rpci5tdWwoMzApKSlcclxuICAgICAgICB0aGlzLmFycm93Tm9kZS5jaGlsZHJlblswXS5jaGlsZHJlblswXS5yb3RhdGlvbiA9IC1jYy5taXNjLnJhZGlhbnNUb0RlZ3JlZXMoXHJcbiAgICAgICAgICAgIE1hdGguYXRhbjIoX2Rpci55LCBfZGlyLngpXHJcbiAgICAgICAgKTtcclxuICAgIH0sXHJcbiAgICB1cGRhdGUoZHQpIHtcclxuICAgICAgICBpZiAodGhpcy5faXNEaWUpIHJldHVybjtcclxuICAgICAgICBpZiAoR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmlzSW5HYW1lKSB7XHJcbiAgICAgICAgICAgIEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5saWZlVGltZSArPSBkdFxyXG4gICAgICAgIH1cclxuICAgICAgICBzd2l0Y2ggKHRoaXMuX3NwZWVkVHlwZSkge1xyXG4gICAgICAgICAgICBjYXNlIFNwZWVkVHlwZS5TVE9QOlxyXG4gICAgICAgICAgICAgICAgdGhpcy5fbW92ZVNwZWVkID0gdGhpcy5zdG9wU3BlZWQ7XHJcbiAgICAgICAgICAgICAgICBicmVhaztcclxuICAgICAgICAgICAgY2FzZSBTcGVlZFR5cGUuTk9STUFMOlxyXG4gICAgICAgICAgICAgICAgdGhpcy5fbW92ZVNwZWVkID0gR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmN1clNwZWVkO1xyXG4gICAgICAgICAgICAgICAgLy8gdGhpcy5fbW92ZVNwZWVkID0gdGhpcy5mYXN0U3BlZWQ7XHJcbiAgICAgICAgICAgICAgICBicmVhaztcclxuICAgICAgICAgICAgY2FzZSBTcGVlZFR5cGUuRkFTVDpcclxuICAgICAgICAgICAgICAgIHRoaXMuX21vdmVTcGVlZCA9IEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5jdXJTcGVlZCArIE1hdGguZmxvb3IoR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmN1clNwZWVkICogR2FtZUFwcC5kYXRhTWFuYWdlci5nZXRFcXVpcEl0ZW1BdHRyKEVxdWlwVHlwZS5zcGVlZCkpO1xyXG4gICAgICAgICAgICAgICAgYnJlYWs7XHJcbiAgICAgICAgICAgIGRlZmF1bHQ6XHJcbiAgICAgICAgICAgICAgICBicmVhaztcclxuICAgICAgICB9XHJcbiAgICAgICAgdGhpcy5tb3ZlKGR0KTtcclxuICAgICAgICB0aGlzLmNoZWNrR2FzKGR0KVxyXG4gICAgICAgIGlmICghdGhpcy5faGF2ZUd1biAmJiAhdGhpcy5fbWFwTm9HdW4pIHtcclxuICAgICAgICAgICAgdGhpcy5fYWltVGltZXIgLT0gZHRcclxuICAgICAgICAgICAgaWYgKHRoaXMuX2FpbVRpbWVyIDwgMCkge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5fYWltVGltZXIgPSB0aGlzLl9haW1JbnRlcnZhbFxyXG4gICAgICAgICAgICAgICAgdGhpcy5hcnJvd1RvTmVhcmVzdEd1bigpXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLl9pc1Byb3RlY3QpIHJldHVyblxyXG5cclxuICAgICAgICBpZiAodGhpcy5faXNBaW0pIHtcclxuICAgICAgICAgICAgdGhpcy5fYWltVGltZXIgLT0gZHRcclxuICAgICAgICAgICAgaWYgKHRoaXMuX2FpbVRpbWVyIDwgMCkge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5fYWltVGltZXIgPSB0aGlzLl9haW1JbnRlcnZhbFxyXG4gICAgICAgICAgICAgICAgdGhpcy5haW1Ub05lYXJlc3QoKVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgdGhpcy5fYWltVGltZXIgPSAwXHJcbiAgICAgICAgfVxyXG4gICAgfSxcclxuICAgIGxhdGVVcGRhdGUoZHQpIHtcclxuICAgICAgICAvLyB0aGlzLm1haW5DLm5vZGUuc2V0UG9zaXRpb24odGhpcy5wbGF5ZXIucG9zaXRpb24pXHJcbiAgICAgICAgLy8gdGhpcy50ZXN0Qy5ub2RlLnNldFBvc2l0aW9uKHRoaXMucGxheWVyLnBvc2l0aW9uKVxyXG4gICAgICAgIEdhbWVBcHAudWlNYW5hZ2VyLm1hcENhbWVyYS5ub2RlLnNldFBvc2l0aW9uKHRoaXMubm9kZS5wb3NpdGlvbilcclxuICAgICAgICAvLyB0aGlzLm1pcG1hcENhbWVyYS5ub2RlLnNldFBvc2l0aW9uKHRoaXMubm9kZS5wb3NpdGlvbilcclxuICAgIH0sXHJcbiAgICBjaGVja0dhcyhkdCkge1xyXG4gICAgICAgIGlmIChHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEuZ2FzQ29uZmlnICE9IG51bGwpIHtcclxuICAgICAgICAgICAgbGV0IGRpc3RhbmNlID0gY2MudjIoR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmdhc0NvbmZpZy5zYWZlUG9zaXRpb24pLnN1YihjYy52Mih0aGlzLm5vZGUucG9zaXRpb24pKS5tYWcoKVxyXG4gICAgICAgICAgICBpZiAoZGlzdGFuY2UgPiBHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEuZ2FzQ29uZmlnLmdhc0NpcmNsZSAvIDIpIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuX2luR2FzVGltZXIgLT0gZHRcclxuICAgICAgICAgICAgICAgIGlmICh0aGlzLl9pbkdhc1RpbWVyIDwgMCkge1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuX2luR2FzVGltZXIgPSB0aGlzLl9pbkdhc0ludGVydmFsXHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5iZURhbWFnZSg1LCAtMSlcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIHRoaXMuX2lzR2FzID0gdHJ1ZVxyXG4gICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5faXNHYXMgPSBmYWxzZVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgdGhpcy5faXNHYXMgPSBmYWxzZVxyXG4gICAgICAgIH1cclxuICAgIH0sXHJcbiAgICBhaW1TdGF0ZShldmVudCkge1xyXG4gICAgICAgIGlmICh0aGlzLl9pc0RpZSkgcmV0dXJuO1xyXG4gICAgICAgIGlmICghdGhpcy5faGF2ZUd1bikgcmV0dXJuXHJcbiAgICAgICAgdGhpcy5faXNBaW0gPSBldmVudFxyXG4gICAgICAgIGlmICh0aGlzLl9pc0FpbSkge1xyXG4gICAgICAgICAgICB0aGlzLmFpbVRvTmVhcmVzdCgpXHJcbiAgICAgICAgfVxyXG4gICAgfSxcclxuICAgIGFpbVRvTmVhcmVzdCgpIHtcclxuICAgICAgICB2YXIgYWxsUm9sZUFyciA9IEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5hbGxSb2xlQXJyLmNvbmNhdCgpXHJcbiAgICAgICAgLy8gZm9yIChsZXQgaSA9IDA7IGkgPCBhbGxSb2xlQXJyLmxlbmd0aDsgaSsrKSB7XHJcbiAgICAgICAgLy8gICAgIGlmIChhbGxSb2xlQXJyW2ldLnNraW5EYXRhLnNraW5pZCA9PSB0aGlzLnNraW5EYXRhLnNraW5pZCkge1xyXG4gICAgICAgIC8vICAgICAgICAgYWxsUm9sZUFyci5zcGxpY2UoaSwgMSlcclxuICAgICAgICAvLyAgICAgICAgIGJyZWFrXHJcbiAgICAgICAgLy8gICAgIH1cclxuICAgICAgICAvLyB9XHJcbiAgICAgICAgVG9vbHMucmVtb3ZlQXJyYXkoYWxsUm9sZUFyciwgdGhpcy5nZXRDb21wb25lbnQoXCJQbGF5ZXJcIikpXHJcbiAgICAgICAgdmFyIG1pbkRpcyA9IDEwMDAwMDA7XHJcbiAgICAgICAgdmFyIGluZGV4ID0gLTE7XHJcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBhbGxSb2xlQXJyLmxlbmd0aDsgaSsrKSB7XHJcbiAgICAgICAgICAgIC8vIGlmIChHYW1lQXBwLnVpTWFuYWdlci5pc0luTWFwU2lnaHQoYWxsUm9sZUFycltpXS5ub2RlKSkge1xyXG4gICAgICAgICAgICB2YXIgZGlzdGFuY2UgPSBjYy52MihhbGxSb2xlQXJyW2ldLm5vZGUucG9zaXRpb24pLnN1YihjYy52Mih0aGlzLm5vZGUucG9zaXRpb24pKS5tYWcoKVxyXG4gICAgICAgICAgICBpZiAoZGlzdGFuY2UgPCBtaW5EaXMgJiYgZGlzdGFuY2UgPCB0aGlzLmd1bkRhdGEucmFuZ2UgKiAxLjQpIHtcclxuICAgICAgICAgICAgICAgIG1pbkRpcyA9IGRpc3RhbmNlXHJcbiAgICAgICAgICAgICAgICBpbmRleCA9IGlcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAvLyB9XHJcbiAgICAgICAgfVxyXG4gICAgICAgIHZhciBkaXIgPSBudWxsXHJcbiAgICAgICAgaWYgKGluZGV4ID09IC0xKSB7XHJcbiAgICAgICAgICAgIHRoaXMuX2lzQWltID0gZmFsc2VcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICB0aGlzLl9pc0FpbSA9IHRydWVcclxuICAgICAgICAgICAgdmFyIGFpbUVuZW15ID0gYWxsUm9sZUFycltpbmRleF0ubm9kZVxyXG4gICAgICAgICAgICBkaXIgPSBjYy52MihhaW1FbmVteS5wb3NpdGlvbikuc3ViKGNjLnYyKHRoaXMubm9kZS5wb3NpdGlvbikpLm5vcm1hbGl6ZSgpXHJcbiAgICAgICAgfVxyXG4gICAgICAgIHRoaXMuc2V0R3VuRGlyKGRpcilcclxuICAgIH0sXHJcbiAgICBhcnJvd1RvTmVhcmVzdEd1bigpIHtcclxuICAgICAgICB2YXIgYWxsR3VuQXJyID0gR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmFsbEd1bkFyci5jb25jYXQoKVxyXG4gICAgICAgIHZhciBtaW5EaXMgPSAxMDAwMDAwO1xyXG4gICAgICAgIHZhciBpbmRleCA9IC0xO1xyXG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgYWxsR3VuQXJyLmxlbmd0aDsgaSsrKSB7XHJcbiAgICAgICAgICAgIHZhciBkaXN0YW5jZSA9IGNjLnYyKGFsbEd1bkFycltpXS5wb3NpdGlvbikuc3ViKGNjLnYyKHRoaXMubm9kZS5wb3NpdGlvbikpLm1hZygpXHJcbiAgICAgICAgICAgIGlmIChkaXN0YW5jZSA8IG1pbkRpcykge1xyXG4gICAgICAgICAgICAgICAgbWluRGlzID0gZGlzdGFuY2VcclxuICAgICAgICAgICAgICAgIGluZGV4ID0gaVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgICAgIHZhciBkaXIgPSBudWxsXHJcbiAgICAgICAgaWYgKGluZGV4ID09IC0xKSB7XHJcbiAgICAgICAgICAgIHRoaXMuX21hcE5vR3VuID0gdHJ1ZVxyXG4gICAgICAgICAgICB0aGlzLmFycm93Tm9kZS5hY3RpdmUgPSBmYWxzZVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIHZhciBhaW1HdW4gPSBhbGxHdW5BcnJbaW5kZXhdXHJcbiAgICAgICAgICAgIGRpciA9IGNjLnYyKGFpbUd1bi5wb3NpdGlvbikuc3ViKGNjLnYyKHRoaXMubm9kZS5wb3NpdGlvbikpLm5vcm1hbGl6ZSgpXHJcbiAgICAgICAgICAgIHRoaXMuc2V0QXJyb3dEaXIoZGlyKVxyXG4gICAgICAgIH1cclxuICAgIH0sXHJcbiAgICBzaG9vdCgpIHtcclxuICAgICAgICBpZiAodGhpcy5faXNEaWUpIHJldHVybjtcclxuICAgICAgICBpZiAoIXRoaXMuX2hhdmVHdW4pIHJldHVyblxyXG4gICAgICAgIGlmIChHYW1lQXBwLmRhdGFNYW5hZ2VyLnJlZHVjZUFtbygpKSB7XHJcblxyXG4gICAgICAgICAgICB0aGlzLmd1bkFuaW0uc2V0QW5pbWF0aW9uKDAsICdhdHRhY2tfJyArIHRoaXMuZ3VuRGF0YS5za2lubmFtZSwgZmFsc2UpXHJcbiAgICAgICAgICAgIHZhciBwb3dlciA9IE1hdGguY2VpbCh0aGlzLmd1bkRhdGEucG93ZXIgKiAoR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmN1ckRhbWFnZSArIEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2V0RXF1aXBJdGVtQXR0cihFcXVpcFR5cGUuZGFtYWdlKSkpXHJcbiAgICAgICAgICAgIHZhciBpc0NyaXQgPSBmYWxzZVxyXG4gICAgICAgICAgICBpZiAoVG9vbHMuaXNDcml0KEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5jdXJDcml0ICsgR2FtZUFwcC5kYXRhTWFuYWdlci5nZXRFcXVpcEl0ZW1BdHRyKEVxdWlwVHlwZS5jcml0KSkpIHtcclxuICAgICAgICAgICAgICAgIHBvd2VyICo9IDJcclxuICAgICAgICAgICAgICAgIGlzQ3JpdCA9IHRydWVcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBpZiAodGhpcy5ndW5EYXRhLndlYXBvbmlkID09IDEwMDIpIHtcclxuICAgICAgICAgICAgICAgIEdhbWVBcHAuYXVkaW9NYW5hZ2VyLnBsYXlFZmZlY3QoJ3Nob3Rfc2hvb3QnLCAwLjYpXHJcbiAgICAgICAgICAgICAgICB2YXIgYnVsbGV0MSA9IGNjLmluc3RhbnRpYXRlKHRoaXMuYnVsbGV0UHJlZmFiKVxyXG4gICAgICAgICAgICAgICAgdmFyIGJ1bGxldDIgPSBjYy5pbnN0YW50aWF0ZSh0aGlzLmJ1bGxldFByZWZhYilcclxuICAgICAgICAgICAgICAgIHZhciBidWxsZXQzID0gY2MuaW5zdGFudGlhdGUodGhpcy5idWxsZXRQcmVmYWIpXHJcbiAgICAgICAgICAgICAgICBsZXQgYnVsbGV0UG9zID0gdGhpcy5ub2RlLnBhcmVudC5wYXJlbnQuY29udmVydFRvTm9kZVNwYWNlQVIodGhpcy5ndW5Ob2RlLmNoaWxkcmVuWzBdLmNvbnZlcnRUb1dvcmxkU3BhY2VBUihjYy52MigwLCAwKSkpXHJcbiAgICAgICAgICAgICAgICBidWxsZXQxLnBhcmVudCA9IGJ1bGxldDIucGFyZW50ID0gYnVsbGV0My5wYXJlbnQgPSB0aGlzLm5vZGUucGFyZW50LnBhcmVudFxyXG4gICAgICAgICAgICAgICAgYnVsbGV0MS5zZXRQb3NpdGlvbihidWxsZXRQb3MpXHJcbiAgICAgICAgICAgICAgICBidWxsZXQyLnNldFBvc2l0aW9uKGJ1bGxldFBvcylcclxuICAgICAgICAgICAgICAgIGJ1bGxldDMuc2V0UG9zaXRpb24oYnVsbGV0UG9zKVxyXG4gICAgICAgICAgICAgICAgYnVsbGV0MS5yb3RhdGlvbiA9IHRoaXMuZ3VuTm9kZS5yb3RhdGlvblxyXG4gICAgICAgICAgICAgICAgYnVsbGV0Mi5yb3RhdGlvbiA9IHRoaXMuZ3VuTm9kZS5yb3RhdGlvbiArIDMwXHJcbiAgICAgICAgICAgICAgICBidWxsZXQzLnJvdGF0aW9uID0gdGhpcy5ndW5Ob2RlLnJvdGF0aW9uIC0gMzBcclxuICAgICAgICAgICAgICAgIHZhciBjbG9uZUd1bkRpciA9IGNjLnYyKHRoaXMuX2d1bkRpcilcclxuICAgICAgICAgICAgICAgIHZhciBidWxsZXRDMSA9IGJ1bGxldDEuZ2V0Q29tcG9uZW50KCdCdWxsZXQnKVxyXG4gICAgICAgICAgICAgICAgYnVsbGV0QzEuX2JlbG9uZ1RhZyA9IHRoaXMuX3BiYy50YWdcclxuICAgICAgICAgICAgICAgIGJ1bGxldEMxLl9iZWxvbmdOYW1lID0gR2FtZUFwcC5kYXRhTWFuYWdlci51c2VyRGF0YS5wbGF5ZXJOYW1lXHJcbiAgICAgICAgICAgICAgICBidWxsZXRDMS5fZmx5RGlyID0gY2xvbmVHdW5EaXJcclxuICAgICAgICAgICAgICAgIGJ1bGxldEMxLmluaXQodGhpcy5ndW5EYXRhLCBwb3dlciwgaXNDcml0KVxyXG4gICAgICAgICAgICAgICAgdmFyIGJ1bGxldEMyID0gYnVsbGV0Mi5nZXRDb21wb25lbnQoJ0J1bGxldCcpXHJcbiAgICAgICAgICAgICAgICBidWxsZXRDMi5fYmVsb25nVGFnID0gdGhpcy5fcGJjLnRhZ1xyXG4gICAgICAgICAgICAgICAgYnVsbGV0QzIuX2JlbG9uZ05hbWUgPSBHYW1lQXBwLmRhdGFNYW5hZ2VyLnVzZXJEYXRhLnBsYXllck5hbWVcclxuICAgICAgICAgICAgICAgIGJ1bGxldEMyLl9mbHlEaXIgPSBjbG9uZUd1bkRpci5yb3RhdGUoLWNjLm1pc2MuZGVncmVlc1RvUmFkaWFucygzMCkpXHJcbiAgICAgICAgICAgICAgICBidWxsZXRDMi5pbml0KHRoaXMuZ3VuRGF0YSwgcG93ZXIsIGlzQ3JpdClcclxuICAgICAgICAgICAgICAgIHZhciBidWxsZXRDMyA9IGJ1bGxldDMuZ2V0Q29tcG9uZW50KCdCdWxsZXQnKVxyXG4gICAgICAgICAgICAgICAgYnVsbGV0QzMuX2JlbG9uZ1RhZyA9IHRoaXMuX3BiYy50YWdcclxuICAgICAgICAgICAgICAgIGJ1bGxldEMzLl9iZWxvbmdOYW1lID0gR2FtZUFwcC5kYXRhTWFuYWdlci51c2VyRGF0YS5wbGF5ZXJOYW1lXHJcbiAgICAgICAgICAgICAgICBidWxsZXRDMy5fZmx5RGlyID0gY2xvbmVHdW5EaXIucm90YXRlKC1jYy5taXNjLmRlZ3JlZXNUb1JhZGlhbnMoLTMwKSlcclxuICAgICAgICAgICAgICAgIGJ1bGxldEMzLmluaXQodGhpcy5ndW5EYXRhLCBwb3dlciwgaXNDcml0KVxyXG4gICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgaWYgKHRoaXMuZ3VuRGF0YS53ZWFwb25pZCA9PSAxMDAzIHx8IHRoaXMuZ3VuRGF0YS53ZWFwb25pZCA9PSAxMTAzKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgR2FtZUFwcC5hdWRpb01hbmFnZXIucGxheUVmZmVjdCgnY2hhcmdlX3Nob290JywgMC42KVxyXG4gICAgICAgICAgICAgICAgfSBlbHNlIGlmICh0aGlzLmd1bkRhdGEud2VhcG9uaWQgPT0gMTAwNSB8fCB0aGlzLmd1bkRhdGEud2VhcG9uaWQgPT0gMTEwNSkge1xyXG4gICAgICAgICAgICAgICAgICAgIEdhbWVBcHAuYXVkaW9NYW5hZ2VyLnBsYXlFZmZlY3QoJ21pc3NpbGVfc2hvb3QnLCAwLjYpXHJcbiAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKHRoaXMuZ3VuRGF0YS53ZWFwb25pZCA9PSAxMTAyKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgR2FtZUFwcC5hdWRpb01hbmFnZXIucGxheUVmZmVjdCgnc2hvdF9zaG9vdCcsIDAuNilcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIHZhciBidWxsZXQgPSBjYy5pbnN0YW50aWF0ZSh0aGlzLmJ1bGxldFByZWZhYilcclxuICAgICAgICAgICAgICAgIGxldCBidWxsZXRQb3MgPSB0aGlzLm5vZGUucGFyZW50LnBhcmVudC5jb252ZXJ0VG9Ob2RlU3BhY2VBUih0aGlzLmd1bk5vZGUuY2hpbGRyZW5bMF0uY29udmVydFRvV29ybGRTcGFjZUFSKGNjLnYyKDAsIDApKSlcclxuICAgICAgICAgICAgICAgIGJ1bGxldC5wYXJlbnQgPSB0aGlzLm5vZGUucGFyZW50LnBhcmVudFxyXG4gICAgICAgICAgICAgICAgYnVsbGV0LnNldFBvc2l0aW9uKGJ1bGxldFBvcylcclxuICAgICAgICAgICAgICAgIGJ1bGxldC5yb3RhdGlvbiA9IHRoaXMuZ3VuTm9kZS5yb3RhdGlvblxyXG4gICAgICAgICAgICAgICAgdmFyIGJ1bGxldEMgPSBidWxsZXQuZ2V0Q29tcG9uZW50KCdCdWxsZXQnKVxyXG4gICAgICAgICAgICAgICAgYnVsbGV0Qy5fYmVsb25nVGFnID0gdGhpcy5fcGJjLnRhZ1xyXG4gICAgICAgICAgICAgICAgYnVsbGV0Qy5fYmVsb25nTmFtZSA9IEdhbWVBcHAuZGF0YU1hbmFnZXIudXNlckRhdGEucGxheWVyTmFtZVxyXG4gICAgICAgICAgICAgICAgYnVsbGV0Qy5fZmx5RGlyID0gdGhpcy5fZ3VuRGlyXHJcbiAgICAgICAgICAgICAgICBidWxsZXRDLmluaXQodGhpcy5ndW5EYXRhLCBwb3dlciwgaXNDcml0KVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIHRoaXMudXBkYXRlUGxheWVyVG9wQmFyU2hvdygpXHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgR2FtZUFwcC51aU1hbmFnZXIuZ2V0VUkoR2FtZUFwcC51aU1hbmFnZXIudWlSb290LmNoaWxkcmVuWzBdLm5hbWUpLmdldENvbXBvbmVudChHYW1lQXBwLnVpTWFuYWdlci51aVJvb3QuY2hpbGRyZW5bMF0ubmFtZSkucmVsb2FkQnRuQ2xpY2soKVxyXG4gICAgICAgIH1cclxuICAgICAgICBpZiAoR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmN1ckFtb051bSA9PSAwKSB7XHJcbiAgICAgICAgICAgIEdhbWVBcHAudWlNYW5hZ2VyLmdldFVJKEdhbWVBcHAudWlNYW5hZ2VyLnVpUm9vdC5jaGlsZHJlblswXS5uYW1lKS5nZXRDb21wb25lbnQoR2FtZUFwcC51aU1hbmFnZXIudWlSb290LmNoaWxkcmVuWzBdLm5hbWUpLnJlbG9hZEJ0bkNsaWNrKClcclxuICAgICAgICB9XHJcbiAgICB9LFxyXG4gICAgcmVsb2FkKCkge1xyXG4gICAgICAgIGlmICh0aGlzLl9pc0RpZSkgcmV0dXJuO1xyXG4gICAgICAgIGlmICghdGhpcy5faGF2ZUd1bikgcmV0dXJuXHJcbiAgICAgICAgR2FtZUFwcC5hdWRpb01hbmFnZXIucGxheUVmZmVjdCgncmVsb2FkJywgMC42KVxyXG4gICAgICAgIHRoaXMuZ3VuQW5pbS5zZXRBbmltYXRpb24oMCwgJ3JlbG9hZF8nICsgdGhpcy5ndW5EYXRhLnNraW5uYW1lLCBmYWxzZSlcclxuICAgIH0sXHJcbiAgICBlcXVpcFdlYXBvbihfa2luZCkge1xyXG4gICAgICAgIEdhbWVBcHAuYXVkaW9NYW5hZ2VyLnBsYXlFZmZlY3QoJ3BpY2tfaXRlbScsIDAuNilcclxuICAgICAgICB0aGlzLmd1bkRhdGEgPSBHYW1lQXBwLmRhdGFNYW5hZ2VyLmpzb25EYXRhLldlYXBvbkRhdGFbX2tpbmRdXHJcbiAgICAgICAgdGhpcy5faGF2ZUd1biA9IHRydWVcclxuICAgICAgICB0aGlzLmFycm93Tm9kZS5hY3RpdmUgPSBmYWxzZVxyXG4gICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLmVtaXQoRXZlbnROYW1lcy5FVkVOVF9TSE9XX1JFTE9BRF9VSSwgdHJ1ZSlcclxuICAgICAgICBHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEuc2hvb3RJbnRlcnZhbCA9IHRoaXMuZ3VuRGF0YS5zaG9vdGRlbGF5XHJcbiAgICAgICAgR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLnJlbG9hZEludGVydmFsID0gdGhpcy5ndW5EYXRhLnJlbG9hZGRlbGF5XHJcbiAgICAgICAgR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLm1heEFtb051bSA9IHRoaXMuZ3VuRGF0YS5jbGlwbnVtXHJcbiAgICAgICAgR2FtZUFwcC5kYXRhTWFuYWdlci5yZWxvYWRBbW8oKVxyXG4gICAgICAgIHRoaXMuZ3VuTm9kZS5hY3RpdmUgPSB0cnVlXHJcbiAgICAgICAgaWYgKF9raW5kIDwgMykge1xyXG4gICAgICAgICAgICB0aGlzLmd1bkFuaW0uc2tlbGV0b25EYXRhID0gR2FtZUFwcC51aU1hbmFnZXIuZ3VuU2tpbkRhdGFHcm91cFswXVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIHRoaXMuZ3VuQW5pbS5za2VsZXRvbkRhdGEgPSBHYW1lQXBwLnVpTWFuYWdlci5ndW5Ta2luRGF0YUdyb3VwWzFdXHJcbiAgICAgICAgfVxyXG4gICAgICAgIHRoaXMuZ3VuQW5pbS5zZXRTa2luKHRoaXMuZ3VuRGF0YS5za2lubmFtZSlcclxuICAgICAgICB0aGlzLnNldEd1bkRpcih0aGlzLm1vdmVEaXIpXHJcblxyXG4gICAgICAgIC8vIHRoaXMuZ3VuQW5pbS5zZXRBbmltYXRpb24oMCwgJ2F0dGFja18nICsgdGhpcy5ndW5EYXRhLnNraW5uYW1lLCBmYWxzZSlcclxuICAgIH0sXHJcbiAgICBnZXRJdGVtKCkge1xyXG5cclxuICAgIH0sXHJcbiAgICBvbkJlZ2luQ29udGFjdChjb250YWN0LCBzZWxmLCBvdGhlcikge1xyXG4gICAgICAgIGlmIChzZWxmLnRhZyA9PSBUYWdzLmVtcHR5KSByZXR1cm47XHJcbiAgICAgICAgaWYgKG90aGVyLnRhZyA9PSBUYWdzLml0ZW0pIHtcclxuICAgICAgICAgICAgdmFyIGdyb3VuZEl0ZW0gPSBvdGhlci5ub2RlLmdldENvbXBvbmVudCgnR3JvdW5kSXRlbScpXHJcbiAgICAgICAgICAgIGlmIChncm91bmRJdGVtLml0ZW1UeXBlLl90eXBlID09IEl0ZW1UeXBlLndlYXBvbikge1xyXG4gICAgICAgICAgICAgICAgdGhpcy50ZW1wR3JvdW5kV2VhcG9uID0gZ3JvdW5kSXRlbVxyXG4gICAgICAgICAgICAgICAgaWYgKCF0aGlzLl9oYXZlR3VuKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgVG9vbHMucmVtb3ZlQXJyYXkoR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmFsbEd1bkFyciwgb3RoZXIubm9kZSlcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLnBpY2tVcFdlYXBvbigpXHJcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLmVtaXQoRXZlbnROYW1lcy5FVkVOVF9TSE9XX0dVTl9VSSwgdHJ1ZSwgR2FtZUFwcC5kYXRhTWFuYWdlci5qc29uRGF0YS5XZWFwb25EYXRhW2dyb3VuZEl0ZW0uaXRlbVR5cGUuX2tpbmRdKVxyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgLy8gdmFyIF9raW5kID0gZ3JvdW5kSXRlbS5pdGVtVHlwZS5fa2luZFxyXG4gICAgICAgICAgICAgICAgLy8gaWYgKCF0aGlzLl9oYXZlR3VuKSB7XHJcbiAgICAgICAgICAgICAgICAvLyAgICAgb3RoZXIubm9kZS5kZXN0cm95KClcclxuICAgICAgICAgICAgICAgIC8vIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAvLyAgICAgbGV0IF9wYXJhbSA9IHtcclxuICAgICAgICAgICAgICAgIC8vICAgICAgICAgX3R5cGU6IEl0ZW1UeXBlLndlYXBvbixcclxuICAgICAgICAgICAgICAgIC8vICAgICAgICAgX2tpbmQ6IEdhbWVBcHAuZGF0YU1hbmFnZXIuanNvbkRhdGEuV2VhcG9uRGF0YS5pbmRleE9mKHRoaXMuZ3VuRGF0YSlcclxuICAgICAgICAgICAgICAgIC8vICAgICB9XHJcbiAgICAgICAgICAgICAgICAvLyAgICAgZ3JvdW5kSXRlbS5pbml0KF9wYXJhbSlcclxuICAgICAgICAgICAgICAgIC8vIH1cclxuICAgICAgICAgICAgICAgIC8vIHRoaXMuZXF1aXBXZWFwb24oX2tpbmQpXHJcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoZ3JvdW5kSXRlbS5pdGVtVHlwZS5fdHlwZSA9PSBJdGVtVHlwZS5pdGVtKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmdldEl0ZW0oKVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfSBlbHNlIGlmIChvdGhlci50YWcgPT0gVGFncy5idWxsZXQpIHtcclxuICAgICAgICAgICAgaWYgKCFHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEuaXNJbkdhbWUpIHJldHVybjtcclxuICAgICAgICAgICAgaWYgKHRoaXMuX2lzRGllKSByZXR1cm5cclxuICAgICAgICAgICAgdmFyIGJDID0gb3RoZXIubm9kZS5nZXRDb21wb25lbnQoJ0J1bGxldCcpXHJcbiAgICAgICAgICAgIGlmIChiQy5fYmVsb25nVGFnID09IHNlbGYudGFnKSByZXR1cm5cclxuICAgICAgICAgICAgaWYgKG90aGVyLm5vZGUgPT0gdGhpcy5sYXN0SGl0QnVsbGV0KSByZXR1cm47XHJcbiAgICAgICAgICAgIHRoaXMubGFzdEhpdEJ1bGxldCA9IG90aGVyLm5vZGVcclxuICAgICAgICAgICAgdGhpcy5iZURhbWFnZShiQy5fcG93ZXIsIGJDLl9iZWxvbmdUYWcsIGJDLl9iZWxvbmdOYW1lLCBiQy5faXNDcml0KVxyXG4gICAgICAgIH0gZWxzZSBpZiAob3RoZXIudGFnID09IFRhZ3MuYm9vbSkge1xyXG4gICAgICAgICAgICBpZiAodGhpcy5faXNEaWUpIHJldHVyblxyXG4gICAgICAgICAgICB0aGlzLmJlRGFtYWdlKDk5OSwgLTIpXHJcbiAgICAgICAgfVxyXG4gICAgfSxcclxuICAgIG9uRW5kQ29udGFjdChjb250YWN0LCBzZWxmLCBvdGhlcikge1xyXG4gICAgICAgIGlmIChzZWxmLnRhZyA9PSBUYWdzLmVtcHR5KSByZXR1cm47XHJcbiAgICAgICAgaWYgKG90aGVyLnRhZyA9PSBUYWdzLml0ZW0pIHtcclxuICAgICAgICAgICAgdmFyIGdyb3VuZEl0ZW0gPSBvdGhlci5ub2RlLmdldENvbXBvbmVudCgnR3JvdW5kSXRlbScpXHJcbiAgICAgICAgICAgIGlmIChncm91bmRJdGVtLml0ZW1UeXBlLl90eXBlID09IEl0ZW1UeXBlLndlYXBvbikge1xyXG4gICAgICAgICAgICAgICAgLy8gY29uc29sZS5sb2coXCLliJ3lp4vljJZcIilcclxuICAgICAgICAgICAgICAgIHRoaXMudGVtcEdyb3VuZFdlYXBvbiA9IG51bGxcclxuICAgICAgICAgICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLmVtaXQoRXZlbnROYW1lcy5FVkVOVF9TSE9XX0dVTl9VSSwgZmFsc2UpXHJcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoZ3JvdW5kSXRlbS5pdGVtVHlwZS5fdHlwZSA9PSBJdGVtVHlwZS5pdGVtKSB7XHJcblxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgfSxcclxuXHJcbiAgICBwaWNrVXBXZWFwb24oKSB7XHJcbiAgICAgICAgdmFyIF9raW5kID0gdGhpcy50ZW1wR3JvdW5kV2VhcG9uLml0ZW1UeXBlLl9raW5kXHJcbiAgICAgICAgaWYgKCF0aGlzLl9oYXZlR3VuKSB7XHJcbiAgICAgICAgICAgIHRoaXMudGVtcEdyb3VuZFdlYXBvbi5ub2RlLmRlc3Ryb3koKVxyXG4gICAgICAgIH1cclxuICAgICAgICBlbHNlIHtcclxuICAgICAgICAgICAgbGV0IF9wYXJhbSA9IHtcclxuICAgICAgICAgICAgICAgIF90eXBlOiBJdGVtVHlwZS53ZWFwb24sXHJcbiAgICAgICAgICAgICAgICBfa2luZDogR2FtZUFwcC5kYXRhTWFuYWdlci5qc29uRGF0YS5XZWFwb25EYXRhLmluZGV4T2YodGhpcy5ndW5EYXRhKVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIHRoaXMudGVtcEdyb3VuZFdlYXBvbi5pbml0KF9wYXJhbSlcclxuICAgICAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIuZW1pdChFdmVudE5hbWVzLkVWRU5UX1NIT1dfR1VOX1VJLCB0cnVlLCB0aGlzLmd1bkRhdGEpXHJcbiAgICAgICAgfVxyXG4gICAgICAgIHRoaXMuZXF1aXBXZWFwb24oX2tpbmQpXHJcbiAgICB9LFxyXG4gICAgYmVEYW1hZ2UoX3Bvd2VyLCBfYmVsb25nSW5kZXgsIF9iZWxvbmdOYW1lLCBfaXNDcml0KSB7XHJcbiAgICAgICAgR2FtZUFwcC51aU1hbmFnZXIuc2hvd0dhbWVPYmplY3QoXCJJbmZvTGFiZWxcIiwgKG5vZGUpID0+IHtcclxuICAgICAgICAgICAgdmFyIG9yaWdpblBvcyA9IG5vZGUucGFyZW50LmNvbnZlcnRUb05vZGVTcGFjZUFSKHRoaXMubm9kZS5jb252ZXJ0VG9Xb3JsZFNwYWNlQVIoY2MudjIoMC41LCAwLjUpKSlcclxuICAgICAgICAgICAgbm9kZS5zZXRQb3NpdGlvbihvcmlnaW5Qb3MpXHJcbiAgICAgICAgICAgIC8v55qu6IKk5YeP5LykK+ijheWkh+WHj+S8pFxyXG4gICAgICAgICAgICB2YXIgX2lzRGVmID0gTWF0aC5jZWlsKF9wb3dlciAqIEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5jdXJEZWYpICsgTWF0aC5jZWlsKF9wb3dlciAqIEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2V0RXF1aXBJdGVtQXR0cihFcXVpcFR5cGUuZGVmKSlcclxuICAgICAgICAgICAgX3Bvd2VyIC09IF9pc0RlZlxyXG4gICAgICAgICAgICB2YXIgc3RyID0gXCI8Y29sb3I9cmVkPi1cIiArIF9wb3dlciArIFwiPC9jb2xvcj5cIlxyXG4gICAgICAgICAgICBpZiAoX2lzQ3JpdCkge1xyXG4gICAgICAgICAgICAgICAgc3RyID0gXCI8Y29sb3I9cmVkPkNSSVQgLVwiICsgX3Bvd2VyICsgXCI8L2NvbG9yPlwiXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgaWYgKF9pc0RlZikge1xyXG4gICAgICAgICAgICAgICAgc3RyICs9IFwiPGNvbG9yPSMwZmZmZmY+IERFRiAtXCIgKyBfaXNEZWYgKyBcIjwvY29sb3I+XCJcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBub2RlLmdldENvbXBvbmVudChjYy5SaWNoVGV4dCkuc3RyaW5nID0gXCI8Yj5cIiArIHN0ciArIFwiPC9iPlwiXHJcbiAgICAgICAgICAgIGxldCBkZXNQb3MgPSBjYy52MihUb29scy5yYW5kb21OdW0oNjAsIDEwMCksIFRvb2xzLnJhbmRvbU51bSg2MCwgMTAwKSlcclxuICAgICAgICAgICAgbGV0IGJlemllciA9IFtvcmlnaW5Qb3MsIGNjLnYyKG9yaWdpblBvcy54ICsgZGVzUG9zLnggLSAyMCwgb3JpZ2luUG9zLnkgKyBkZXNQb3MueSArIDIwKSwgb3JpZ2luUG9zLmFkZChkZXNQb3MpXTtcclxuICAgICAgICAgICAgbGV0IHNlcSA9IGNjLnNlcXVlbmNlKGNjLnNwYXduKGNjLmZhZGVJbigwLjIpLCBjYy5zY2FsZVRvKDAuMywgMS41KSwgY2MuYmV6aWVyVG8oMC4zLCBiZXppZXIpKSwgY2MuZGVsYXlUaW1lKDAuNSksIGNjLmZhZGVPdXQoMC4zKSwgY2MuY2FsbEZ1bmMoKCkgPT4ge1xyXG4gICAgICAgICAgICAgICAgbm9kZS5kZXN0cm95KClcclxuICAgICAgICAgICAgfSkpXHJcbiAgICAgICAgICAgIG5vZGUucnVuQWN0aW9uKHNlcSlcclxuICAgICAgICB9LCB0aGlzLm5vZGUucGFyZW50LnBhcmVudClcclxuICAgICAgICBpZiAoR2FtZUFwcC5kYXRhTWFuYWdlci5yZWR1Y2VIcChfcG93ZXIpKSB7XHJcbiAgICAgICAgICAgIC8vIGNvbnNvbGUubG9nKCfmlLbliLDlrZDlvLnmlLvlh7snKVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIC8vIGNvbnNvbGUubG9nKCfmrbvmjonkuoYhISEhISEnKVxyXG4gICAgICAgICAgICBHYW1lQXBwLmF1ZGlvTWFuYWdlci5wbGF5RWZmZWN0KCdtYWxlRGVhdGgnLCAwLjUpXHJcbiAgICAgICAgICAgIHRoaXMubm9kZS5wYXJlbnQgPSBHYW1lQXBwLnVpTWFuYWdlci5nZXRHYW1lKFwiR2FtZU1hcFwiKS5nZXRDaGlsZEJ5TmFtZShcIkRlYWRPYmplY3ROb2RlXCIpXHJcbiAgICAgICAgICAgIHRoaXMuX3BiYy5lbmFibGVkID0gZmFsc2VcclxuICAgICAgICAgICAgdGhpcy5faXNEaWUgPSB0cnVlXHJcbiAgICAgICAgICAgIGlmIChfYmVsb25nSW5kZXggPT0gLTEpIHtcclxuICAgICAgICAgICAgICAgIEdhbWVBcHAudWlNYW5hZ2VyLnNob3dUb2FzdChHYW1lQXBwLmRhdGFNYW5hZ2VyLnVzZXJEYXRhLnBsYXllck5hbWUgKyBcIiB3YXMgZWxpbWluYXRlZCBieSBwb2lzb24gZ2FzXCIpXHJcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoX2JlbG9uZ0luZGV4ID09IC0yKSB7XHJcbiAgICAgICAgICAgICAgICBHYW1lQXBwLnVpTWFuYWdlci5zaG93VG9hc3QoR2FtZUFwcC5kYXRhTWFuYWdlci51c2VyRGF0YS5wbGF5ZXJOYW1lICsgXCIgd2FzIGVsaW1pbmF0ZWQgYnkgYm9tYmluZ1wiKVxyXG4gICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgdmFyIGtpbGxOdW0gPSBHYW1lQXBwLmRhdGFNYW5hZ2VyLmFkZEtpbGxOdW0oX2JlbG9uZ0luZGV4LCBfYmVsb25nTmFtZSlcclxuICAgICAgICAgICAgICAgIGlmIChraWxsTnVtID4gMSkge1xyXG4gICAgICAgICAgICAgICAgICAgIHZhciBzb3VuZEluZGV4ID0ga2lsbE51bSA+IDUgPyA1IDoga2lsbE51bVxyXG4gICAgICAgICAgICAgICAgICAgIEdhbWVBcHAuYXVkaW9NYW5hZ2VyLnBsYXlFZmZlY3QoJ2tpbGwnICsgc291bmRJbmRleCwgMC41KVxyXG4gICAgICAgICAgICAgICAgICAgIEdhbWVBcHAudWlNYW5hZ2VyLnNob3dUb2FzdChfYmVsb25nTmFtZSwgbnVsbCwga2lsbE51bSlcclxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgR2FtZUFwcC51aU1hbmFnZXIuc2hvd1RvYXN0KF9iZWxvbmdOYW1lICsgXCIga2lsbGVkIFwiICsgR2FtZUFwcC5kYXRhTWFuYWdlci51c2VyRGF0YS5wbGF5ZXJOYW1lKVxyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAvLyBmb3IgKHZhciBpIGluIEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5hbGxSb2xlQXJyKSB7XHJcbiAgICAgICAgICAgIC8vICAgICBpZiAoR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmFsbFJvbGVBcnJbaV0uc2tpbkRhdGEuc2tpbmlkID09IHRoaXMuc2tpbkRhdGEuc2tpbmlkKSB7XHJcbiAgICAgICAgICAgIC8vICAgICAgICAgR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmFsbFJvbGVBcnIuc3BsaWNlKGksIDEpXHJcbiAgICAgICAgICAgIC8vICAgICAgICAgYnJlYWtcclxuICAgICAgICAgICAgLy8gICAgIH1cclxuICAgICAgICAgICAgLy8gfVxyXG4gICAgICAgICAgICBpZiAodGhpcy5faGF2ZUd1bikge1xyXG4gICAgICAgICAgICAgICAgdmFyIHRoZVBhcmVudEMgPSBHYW1lQXBwLnVpTWFuYWdlci5nYW1lUm9vdC5jaGlsZHJlblswXS5nZXRDb21wb25lbnQoXCJHYW1lTWFwXCIpXHJcbiAgICAgICAgICAgICAgICBHYW1lQXBwLnVpTWFuYWdlci5zaG93R2FtZU9iamVjdChcIkdyb3VuZEl0ZW1cIiwgKG5vZGUpID0+IHtcclxuICAgICAgICAgICAgICAgICAgICBsZXQgZGRkID0gdGhlUGFyZW50Qy5hbGxHdW5Ob2RlLmNvbnZlcnRUb05vZGVTcGFjZUFSKHRoaXMubm9kZS5jb252ZXJ0VG9Xb3JsZFNwYWNlQVIoY2MudjIoMCwgMCkpKVxyXG4gICAgICAgICAgICAgICAgICAgIG5vZGUucGFyZW50ID0gdGhlUGFyZW50Qy5hbGxHdW5Ob2RlXHJcbiAgICAgICAgICAgICAgICAgICAgbm9kZS5zZXRQb3NpdGlvbihkZGQpXHJcbiAgICAgICAgICAgICAgICAgICAgbGV0IF9wYXJhbSA9IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgX3R5cGU6IEl0ZW1UeXBlLndlYXBvbixcclxuICAgICAgICAgICAgICAgICAgICAgICAgX2tpbmQ6IFRvb2xzLmdldEluZGV4KEdhbWVBcHAuZGF0YU1hbmFnZXIuanNvbkRhdGEuV2VhcG9uRGF0YSwgdGhpcy5ndW5EYXRhKVxyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICAvLyBjb25zb2xlLmxvZyhfcGFyYW0uX2tpbmQpXHJcbiAgICAgICAgICAgICAgICAgICAgbm9kZS5nZXRDb21wb25lbnQoJ0dyb3VuZEl0ZW0nKS5pbml0KF9wYXJhbSlcclxuICAgICAgICAgICAgICAgICAgICBHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEuYWxsR3VuQXJyLnB1c2gobm9kZSlcclxuICAgICAgICAgICAgICAgIH0pXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgdmFyIGFyciA9IEdhbWVBcHAuZGF0YU1hbmFnZXIudXNlckRhdGEuY2hvb3NlZFNraW5JZCA8IDIxID8gWydkZWFkJ10gOiBbJ2RlYWQyJ11cclxuICAgICAgICAgICAgdGhpcy5yb2xlQW5pbS5zZXRBbmltYXRpb24oMCwgYXJyWzBdLCBmYWxzZSlcclxuICAgICAgICAgICAgdGhpcy5ndW5Ob2RlLmFjdGl2ZSA9IGZhbHNlXHJcbiAgICAgICAgICAgIFRvb2xzLnJlbW92ZUFycmF5KEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5hbGxSb2xlQXJyLCB0aGlzLm5vZGUuZ2V0Q29tcG9uZW50KCdQbGF5ZXInKSlcclxuICAgICAgICAgICAgdmFyIHRoZVJhbmsgPSBHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEuYWxsUm9sZUFyci5sZW5ndGhcclxuICAgICAgICAgICAgR2FtZUFwcC51aU1hbmFnZXIuZ2V0UG9wdXAoXCJPdmVyUG9wdXBcIikgPT0gbnVsbCAmJiBHYW1lQXBwLnVpTWFuYWdlci5zaG93UG9wdXAoXCJPdmVyUG9wdXBcIiwgKG5vZGUpID0+IHtcclxuICAgICAgICAgICAgICAgIG5vZGUuZ2V0Q29tcG9uZW50KFwiT3ZlclBvcHVwXCIpLmluaXQoZmFsc2UsIHRoZVJhbmsgKyAxKVxyXG4gICAgICAgICAgICB9KVxyXG4gICAgICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5lbWl0KEV2ZW50TmFtZXMuRVZFTlRfU0hPV19BTExST0xFTlVNX1VJKVxyXG5cclxuICAgICAgICB9XHJcbiAgICB9XHJcbn0pO1xyXG4iXX0=