
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/game/Enemy.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'db4d1xBOmVGm7LWfdofEM+7', 'Enemy');
// scripts/game/Enemy.js

"use strict";

var _JoystickCommon = require("JoystickCommon");
cc.Class({
  "extends": cc.Component,
  properties: {
    // from joystick
    moveDir: {
      "default": cc.v2(0, 0),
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
    normalSpeed: {
      "default": 200,
      type: cc.Integer,
      tooltip: '正常速度'
    },
    fastSpeed: {
      "default": 200,
      type: cc.Integer,
      tooltip: '最快速度'
    },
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
    _mapNoGun: false,
    _mapNoBox: true,
    thisName: "",
    gunData: {
      "default": {}
    },
    skinData: {
      "default": {}
    },
    _pbc: cc.PhysicsBoxCollider,
    nameUI: cc.Label,
    bulletPrefab: cc.Prefab,
    _choosedSkinId: 0,
    hpBar: cc.ProgressBar,
    amoBar: cc.ProgressBar,
    starNode: cc.Node,
    _maxHp: 100,
    _curHp: 100,
    _shootInterval: 0,
    _reloadInterval: 0,
    _maxAmoNum: 20,
    _curAmoNum: 20,
    _curDamage: 0,
    _curCrit: 0,
    _curSpeed: 200,
    _curCd: 0,
    _curDef: 0,
    _curRecovery: 0,
    getItemAttrArr: [],
    //伤害，防御，移速，暴击
    equipItemAttr: [],
    //(装备带来的属性)伤害，防御，移速，暴击

    _shootFlag: false,
    _shootTimer: 0.3,
    _reloadFlag: false,
    _reloadTimer: 0,
    lastHitBullet: null,
    _desTime: 0,
    //巡逻的变向频率
    _desTime2: 0,
    // 追踪或逃跑的变向频率
    _isAim: false,
    //瞄准状态，此状态下枪不可自主转向，避免鬼畜
    _aimDir: null,
    _aimTimer: 0,
    _aimInterval: 0.1,
    _isDie: false,
    _move: false,
    _isProtect: false,
    _isBlock: false,
    _isGas: false,
    _inGasTimer: 0,
    _inGasInterval: 0.5
  },
  onLoad: function onLoad() {
    this.getItemAttrArr = [{
      rank: 0,
      item: null
    }, {
      rank: 0,
      item: null
    }, {
      rank: 0,
      item: null
    }, {
      rank: 0,
      item: null
    }]; //伤害，防御，移速，暴击
    this.equipItemAttr = [0, 0, 0, 0]; //(装备带来的属性)伤害，防御，移速，暴击

    GameApp.eventManager.on(EventNames.EVENT_THEGAMESTART, this.theGameStart.bind(this));
    GameApp.eventManager.on(EventNames.EVENT_NOTIFY_ENEMY_MAPBOX, this.notifyMapBox.bind(this));
    // this._pbc = this.getComponent(cc.PhysicsBoxCollider)
    // this._pbc.tag = Tags.role
    this._pbc = this.getComponent(cc.PhysicsBoxCollider);
    // this._desTime = Tools.randomNum(1, 3)
  },
  onEnable: function onEnable() {},
  onDisable: function onDisable() {},
  onDestroy: function onDestroy() {
    GameApp.eventManager.removeListener(EventNames.EVENT_THEGAMESTART);
    GameApp.eventManager.removeListener(EventNames.EVENT_NOTIFY_ENEMY_MAPBOX);
  },
  init: function init(_index, _names) {
    // this.schedule(() => {
    //     console.log(GameApp.dataManager.userData.choosedSkinId)
    //     GameApp.dataManager.setSkinId(GameApp.dataManager.userData.choosedSkinId += 1)
    // }, 2);
    if (GameApp.dataManager.globalData.isInGame) {
      this.roleProtect();
    }
    this._choosedSkinId = _index;
    this.skinData = GameApp.dataManager.jsonData.SkinsData[_index - 1];
    this.addSkinAttr();
    this.initNameShow(_names);
    this.initSkinShow();
    this.setSpeedType(_JoystickCommon.SpeedType.FAST);
    // console.log(this._pbc.tag)
  },
  addSkinAttr: function addSkinAttr() {
    var curSkinData = this.skinData;
    this._maxHp = this._curHp = GameApp.dataManager.userData.baseHp + Math.floor(GameApp.dataManager.userData.baseHp * (curSkinData.att_hpmax / 100));
    this._curDamage = GameApp.dataManager.userData.baseDamage + curSkinData.att_damage / 100;
    this._curCrit = GameApp.dataManager.userData.baseCrit + curSkinData.att_crit / 10;
    this._curSpeed = GameApp.dataManager.userData.baseSpeed + Math.floor(GameApp.dataManager.userData.baseSpeed * (curSkinData.att_speed / 100));
    this._curCd = GameApp.dataManager.userData.baseCd + curSkinData.att_cd / 100;
    this._curDef = GameApp.dataManager.userData.baseDef + curSkinData.att_defense / 100;
    this._curRecovery = GameApp.dataManager.userData.baseRecovery + curSkinData.att_recovery / 100;
  },
  roleProtect: function roleProtect() {
    this._isProtect = true;
    this.node.opacity = 0;
  },
  theGameStart: function theGameStart() {
    this.node.opacity = 255;
    this._isProtect = false;
  },
  notifyMapBox: function notifyMapBox() {
    this._mapNoBox = false;
  },
  enemyEquipBoxItem: function enemyEquipBoxItem() {
    var arr = [0, 1, 2, 3];
    var _selectIndex = 0;
    while (this.getItemAttrArr[_selectIndex].rank == 3) {
      Tools.removeArray(arr, _selectIndex);
      if (arr.length == 0) {
        return;
      }
      _selectIndex = Tools.getRandomElement(arr);
    }

    // console.log("选择了" + _selectIndex)
    var _rank = this.getItemAttrArr[_selectIndex].rank + 1;
    this.getItemAttrArr[_selectIndex] = {
      rank: _rank,
      item: ItemAttr[_selectIndex][_rank - 1]
    };
    this.equipItemAttr[_selectIndex] = this.getItemAttrArr[_selectIndex].item.attr;
    this.updateStarShow();
  },
  updateStarShow: function updateStarShow() {
    var _sum = 0;
    for (var i = 0; i < 4; i++) {
      _sum += this.getItemAttrArr[i].rank;
    }
    if (_sum == 0) {
      this.starNode.active = false;
    } else {
      var level = parseInt((_sum - 1) / 3);
      var starNum = _sum - level * 3;
      this.starNode.children[0].getComponent(cc.Sprite).spriteFrame = GameApp.uiManager.commonAtlas.getSpriteFrame("level_bg_" + (level + 1));
      this.starNode.children[1].getComponent(cc.Sprite).spriteFrame = GameApp.uiManager.commonAtlas.getSpriteFrame("level_star_" + (level + 1) + "_" + starNum);
      this.starNode.active = true;
    }
  },
  initNameShow: function initNameShow(_names) {
    this.thisName = _names;
    this.nameUI.string = _names;
    if (!GameApp.dataManager.globalData.isInGame) {
      this.hpBar.node.active = false;
    }
    // var colorIndex = Math.floor((this.skinData.skinid - 1) / 5)
    // this.nameUI.node.color = new cc.Color().fromHEX(NameColor[colorIndex]);
  },
  initSkinShow: function initSkinShow() {
    if (this._choosedSkinId < 21) {
      this.roleAnim.skeletonData = GameApp.uiManager.normalSkinData;
      this.roleAnim.setSkin(this.skinData.skinname);
    } else {
      this.roleAnim.skeletonData = GameApp.uiManager.advanceSkinDataGroup[this._choosedSkinId - 21];
    }
    var arr = this._choosedSkinId < 21 ? ['await'] : ['await_fight_1'];
    this.roleAnim.setAnimation(0, arr[0], true);
  },
  // methods
  move: function move(dt) {
    // this.node.rotation = 90 - cc.misc.radiansToDegrees(
    //     Math.atan2(this.moveDir.y, this.moveDir.x)
    // );
    if (!this.moveDir) return;
    var theAngle = 90 - cc.misc.radiansToDegrees(Math.atan2(this.moveDir.y, this.moveDir.x));
    if (theAngle > 180 || theAngle < 0) {
      this.roleAnim.node.scaleX = -1;
    } else {
      this.roleAnim.node.scaleX = 1;
    }
    var newPos = this.node.position.add(this.moveDir.mul(this._moveSpeed * dt));
    this.node.setPosition(newPos);
    // this.roleAnim.node.setPosition(0, 0)
  },
  doParser: function doParser(dt) {
    this._desTime -= dt;
    this._desTime2 -= dt;
    if (this._isAim) {
      if (this._desTime2 < 0) {
        this._desTime2 = 1;
        if (this._haveGun) {
          // console.log("追踪")
          !this._isBlock && this.setDir(this._aimDir);
        } else {
          // console.log("逃跑")
          !this._isBlock && this.setDir(this._aimDir.rotate(180));
        }
      }
      return;
    }
    if (GameApp.dataManager.globalData.gasConfig != null) {
      var dir = cc.v2(GameApp.dataManager.globalData.gasConfig.safePosition).sub(cc.v2(this.node.position));
      var distance = dir.mag();
      if (GameApp.dataManager.globalData.gasConfig.gasCircle > 0 && distance > GameApp.dataManager.globalData.gasConfig.gasCircle / 2) {
        this._inGasTimer -= dt;
        if (this._inGasTimer < 0) {
          this._inGasTimer = this._inGasInterval;
          this.beDamage(5, -1);
        }
        this._isGas = true;
        !this._isBlock && this.setDir(dir.normalize());
        return;
      } else {
        this._isGas = false;
      }
    } else {
      this._isGas = false;
    }
    if (this._desTime < 0) {
      //1 1 不找  1 0 找  0 1 不找  0 0 不找
      if (!this._isGas && !this._mapNoGun && !this._haveGun) {
        this._desTime = 0.3;
        // console.log("找枪")
        !this._isBlock && this.searchGun();
      } else {
        if (!this._isGas && GameApp.dataManager.globalData.isInGame && !this._mapNoBox && this._haveGun) {
          this._desTime = 0.3;
          // console.log("找箱子")
          this.searchBox();
        } else {
          // console.log("巡逻")
          this._desTime = Tools.randomNum(1, 3);
          var desDir = cc.v2(0, 1).rotate(cc.misc.radiansToDegrees(Tools.randomNum(0, 360)));
          !this._isBlock && this.setDir(desDir);
        }
      }
    }
  },
  searchGun: function searchGun() {
    var allGunArr = GameApp.dataManager.globalData.allGunArr.concat();
    var minDis = 1000000;
    var index = -1;
    for (var i = 0; i < allGunArr.length; i++) {
      var distance = cc.v2(allGunArr[i].position).sub(cc.v2(this.node.position)).mag();
      if (distance < minDis) {
        if (GameApp.dataManager.globalData.gasConfig != null) {
          var dirDistance = cc.v2(GameApp.dataManager.globalData.gasConfig.safePosition).sub(cc.v2(allGunArr[i].position)).mag();
          if (dirDistance > GameApp.dataManager.globalData.gasConfig.gasCircle / 2) {
            continue;
          }
        }
        minDis = distance;
        index = i;
      }
    }
    var dir = null;
    if (index == -1) {
      this._mapNoGun = true;
    } else {
      var aimGun = allGunArr[index];
      dir = cc.v2(aimGun.position).sub(cc.v2(this.node.position)).normalize();
    }
    this.setDir(dir);
  },
  searchBox: function searchBox() {
    var allBoxArr = GameApp.dataManager.globalData.allBoxArr.concat();
    var minDis = 1000000;
    var index = -1;
    for (var i = 0; i < allBoxArr.length; i++) {
      var distance = cc.v2(allBoxArr[i].position).sub(cc.v2(this.node.position)).mag();
      if (distance < 10) {
        this.setDir(cc.v2(0, 0));
        return;
      }
      if (distance < minDis) {
        if (GameApp.dataManager.globalData.gasConfig != null) {
          var dirDistance = cc.v2(GameApp.dataManager.globalData.gasConfig.safePosition).sub(cc.v2(allBoxArr[i].position)).mag();
          if (dirDistance > GameApp.dataManager.globalData.gasConfig.gasCircle / 2) {
            continue;
          }
        }
        minDis = distance;
        index = i;
      }
    }
    var dir = cc.v2(0, 0);
    if (index == -1) {
      this._mapNoBox = true;
    } else {
      var aimBox = allBoxArr[index];
      dir = cc.v2(aimBox.position).sub(cc.v2(this.node.position)).normalize();
    }
    this.setDir(dir);
  },
  setSpeedType: function setSpeedType(_type) {
    if (this._isDie) return;
    if (this._speedType != _type) {
      this._speedType = _type;
      var arr = this._choosedSkinId < 21 ? ['await', 'run2', 'run2'] : ['await_fight_1', 'run', 'run'];
      this.roleAnim.setAnimation(0, arr[_type], true);
    }
  },
  setDir: function setDir(_dir) {
    if (this._isDie) return;
    if (_dir && _dir.mag() == 0) {
      this.setSpeedType(_JoystickCommon.SpeedType.STOP);
    } else {
      this.setSpeedType(_JoystickCommon.SpeedType.FAST);
    }
    this.moveDir = _dir;
    if (this._isAim) return;
    this.setGunDir(_dir);
  },
  setGunDir: function setGunDir(_dir) {
    if (_dir == null) {
      _dir = this.moveDir;
    }
    this._gunDir = _dir;
    this._aimDir = _dir;
    if (!this._haveGun) return;
    this.gunNode.rotation = -cc.misc.radiansToDegrees(Math.atan2(_dir.y, _dir.x));
    var theAngle = 90 - this.gunNode.rotation;
    if (theAngle > 180 || theAngle < 0) {
      this.gunNode.scaleY = -1;
    } else {
      this.gunNode.scaleY = 1;
    }
  },
  update: function update(dt) {
    if (this._isDie) return;
    this.doParser(dt);
    switch (this._speedType) {
      case _JoystickCommon.SpeedType.STOP:
        this._moveSpeed = this.stopSpeed;
        break;
      case _JoystickCommon.SpeedType.NORMAL:
        this._moveSpeed = this.normalSpeed;
        // this._moveSpeed = this.fastSpeed;
        break;
      case _JoystickCommon.SpeedType.FAST:
        this._moveSpeed = this._curSpeed + Math.floor(this._curSpeed * this.equipItemAttr[EquipType.speed]);
        break;
      default:
        break;
    }
    this.move(dt);
    if (this._isProtect) return;
    this._aimTimer -= dt;
    if (this._aimTimer < 0) {
      this._aimTimer = this._aimInterval;
      this.aimToNearest();
    }
    if (this._isAim) {
      this._shootTimer -= dt;
      if (this._shootTimer < 0 && !this._reloadFlag) {
        this._shootTimer = this._shootInterval;
        this.shoot();
      }
    }
    if (this._reloadFlag) {
      this._reloadTimer -= dt;
      if (this._reloadFlag && this._reloadTimer < 0) {
        this._reloadFlag = false;
        this.reloadAmo();
      }
    }
  },
  lateUpdate: function lateUpdate(dt) {
    // this.mainC.node.setPosition(this.player.position)
    // this.testC.node.setPosition(this.player.position)
    // GameApp.uiManager.mapCamera.node.setPosition(this.node.position)
    // this.mipmapCamera.node.setPosition(this.node.position)
  },
  aimToNearest: function aimToNearest() {
    // return
    if (!this._haveGun) {
      this.gunData.range = 400;
    }
    var allRoleArr = GameApp.dataManager.globalData.allRoleArr.concat();
    // for (let i = 0; i < allRoleArr.length; i++) {
    //     if (allRoleArr[i].skinData.skinid == this.skinData.skinid) {
    //         allRoleArr.splice(i, 1)
    //         break
    //     }
    // }
    Tools.removeArray(allRoleArr, this.getComponent("Enemy"));
    var minDis = 1000000;
    var index = -1;
    for (var i = 0; i < allRoleArr.length; i++) {
      var distance = cc.v2(allRoleArr[i].node.position).sub(cc.v2(this.node.position)).mag();
      if (distance < minDis && distance < this.gunData.range * 1.4) {
        minDis = distance;
        index = i;
      }
    }
    var dir = null;
    if (index == -1) {
      this._isAim = false;
    } else {
      var aimEnemy = allRoleArr[index].node;
      dir = cc.v2(aimEnemy.position).sub(cc.v2(this.node.position)).normalize();
      this._isAim = true;
    }
    this.setGunDir(dir);
  },
  shoot: function shoot() {
    if (!this._haveGun) return;
    if (this.reduceAmo()) {
      this.gunAnim.setAnimation(0, 'attack_' + this.gunData.skinname, false);
      var power = Math.ceil(this.gunData.power * (this._curDamage + this.equipItemAttr[EquipType.damage]));
      var isCrit = false;
      if (Tools.isCrit(this._curCrit + this.equipItemAttr[EquipType.crit])) {
        power *= 2;
        isCrit = true;
      }
      if (this.gunData.weaponid == 1002) {
        GameApp.uiManager.isInMapSight(this.node) && GameApp.audioManager.playEffect('shot_shoot', 0.3, false);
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
        bulletC1._belongName = this.thisName;
        bulletC1._flyDir = cloneGunDir;
        bulletC1.init(this.gunData, power, isCrit);
        var bulletC2 = bullet2.getComponent('Bullet');
        bulletC2._belongTag = this._pbc.tag;
        bulletC2._belongName = this.thisName;
        bulletC2._flyDir = cloneGunDir.rotate(-cc.misc.degreesToRadians(30));
        bulletC2.init(this.gunData, power, isCrit);
        var bulletC3 = bullet3.getComponent('Bullet');
        bulletC3._belongTag = this._pbc.tag;
        bulletC3._belongName = this.thisName;
        bulletC3._flyDir = cloneGunDir.rotate(-cc.misc.degreesToRadians(-30));
        bulletC3.init(this.gunData, power, isCrit);
      } else {
        if (this.gunData.weaponid == 1003) {
          GameApp.uiManager.isInMapSight(this.node) && GameApp.audioManager.playEffect('charge_shoot', 0.3, false);
        } else if (this.gunData.weaponid == 1005) {
          GameApp.uiManager.isInMapSight(this.node) && GameApp.audioManager.playEffect('missile_shoot', 0.3, false);
        }
        var bullet = cc.instantiate(this.bulletPrefab);
        var _bulletPos = this.node.parent.parent.convertToNodeSpaceAR(this.gunNode.children[0].convertToWorldSpaceAR(cc.v2(0, 0)));
        bullet.parent = this.node.parent.parent;
        bullet.setPosition(_bulletPos);
        bullet.rotation = this.gunNode.rotation;
        var bulletC = bullet.getComponent('Bullet');
        bulletC._belongTag = this._pbc.tag;
        bulletC._belongName = this.thisName;
        bulletC._flyDir = this._gunDir;
        bulletC.init(this.gunData, power, isCrit);
      }
      this.updateAmoShow();
    } else {
      this.reload();
    }
    if (this._curAmoNum == 0) {
      this.reload();
    }
  },
  reduceAmo: function reduceAmo() {
    var a = this._curAmoNum - 1;
    if (a < 0) {
      this._curAmoNum = 0;
      this.updateAmoShow();
      return false;
    } else {
      this._curAmoNum = a;
      this.updateAmoShow();
      return true;
    }
  },
  reload: function reload() {
    if (!this._haveGun) return;
    if (this._reloadFlag) return;
    GameApp.uiManager.isInMapSight(this.node) && GameApp.audioManager.playEffect('reload', 0.6);
    this.gunAnim.setAnimation(0, 'reload_' + this.gunData.skinname, false);
    this._reloadTimer = this._reloadInterval;
    this._reloadFlag = true;
  },
  reloadAmo: function reloadAmo() {
    this._curAmoNum = this._maxAmoNum;
    this.updateAmoShow();
  },
  updateAmoShow: function updateAmoShow() {
    this.amoBar.progress = this._curAmoNum / this._maxAmoNum;
  },
  updateHpShow: function updateHpShow() {
    this.hpBar.progress = this._curHp / this._maxHp;
  },
  equipWeapon: function equipWeapon(_kind) {
    GameApp.uiManager.isInMapSight(this.node) && GameApp.audioManager.playEffect('pick_item', 0.6);
    this.gunData = GameApp.dataManager.jsonData.WeaponData[_kind];
    this._shootInterval = this.gunData.shootdelay;
    this._reloadInterval = this.gunData.reloaddelay;
    this._maxAmoNum = this.gunData.clipnum;
    this.reloadAmo();
    this.gunNode.active = true;
    if (_kind < 3) {
      this.gunAnim.skeletonData = GameApp.uiManager.gunSkinDataGroup[0];
    } else {
      this.gunAnim.skeletonData = GameApp.uiManager.gunSkinDataGroup[1];
    }
    this.gunAnim.setSkin(this.gunData.skinname);
    this._haveGun = true;
    this.setGunDir(this.moveDir);
    // this.gunAnim.setAnimation(0, 'attack_' + this.gunData.skinname, false)
  },
  getItem: function getItem() {},
  onBeginContact: function onBeginContact(contact, self, other) {
    var _this = this;
    if (this._isDie) return;
    if (self.tag == Tags.empty) return;
    if (other.tag == Tags.item) {
      var groundItem = other.node.getComponent('GroundItem');
      if (groundItem.itemType._type == ItemType.weapon) {
        var _kind = groundItem.itemType._kind;
        if (!this._haveGun) {
          Tools.removeArray(GameApp.dataManager.globalData.allGunArr, other.node);
          this.equipWeapon(_kind);
          other.node.destroy();
        } else {
          // let _param = {
          //     _type: ItemType.weapon,
          //     _kind: GameApp.dataManager.jsonData.WeaponData.indexOf(this.gunData)
          // }
          // groundItem.init(_param)
        }
        // this.equipWeapon(_kind)
      } else if (groundItem.itemType._type == ItemType.item) {
        this.getItem();
      }
    } else if (other.tag == Tags.bullet) {
      if (!GameApp.dataManager.globalData.isInGame) return;
      var bC = other.node.getComponent('Bullet');
      if (bC._belongTag == self.tag) return;
      if (other.node == this.lastHitBullet) return;
      this.lastHitBullet = other.node;
      this.beDamage(bC._power, bC._belongTag, bC._belongName, bC._isCrit, bC.gunData.weaponid);
    } else if (other.tag == Tags.collider) {
      this._isBlock = true;
      this.moveDir && this.moveDir.rotateSelf(cc.misc.degreesToRadians(Tools.randomNum(90, 180)));
      this.scheduleOnce(function () {
        _this._isBlock = false;
      }, 0.5);
    } else if (other.tag == Tags.boom) {
      this.beDamage(999, -2);
    }
  },
  reduceHp: function reduceHp(_num) {
    var a = this._curHp - _num;
    if (a <= 0) {
      this._curHp = 0;
      this.updateHpShow();
      return false;
    } else {
      this._curHp = a;
      this.updateHpShow();
      return true;
    }
  },
  beDamage: function beDamage(_power, _belongIndex, _belongName, _isCrit, _weaponid) {
    var _this2 = this;
    GameApp.uiManager.isInMapSight(this.node) && GameApp.uiManager.showGameObject("InfoLabel", function (node) {
      var originPos = node.parent.convertToNodeSpaceAR(_this2.node.convertToWorldSpaceAR(cc.v2(0.5, 0.5)));
      node.setPosition(originPos);
      var _isDef = Math.ceil(_power * _this2._curDef) + Math.ceil(_power * _this2.equipItemAttr[EquipType.def]);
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
    // console.log(GameApp.dataManager.globalData.allRoleArr)
    if (this.reduceHp(_power)) {} else {
      GameApp.uiManager.isInMapSight(this.node) && GameApp.audioManager.playEffect('maleDeath', 0.5);
      this.node.parent = GameApp.uiManager.getGame("GameMap").getChildByName("DeadObjectNode");
      this._pbc.enabled = false;
      this._isDie = true;
      if (_belongIndex == -1) {
        GameApp.uiManager.showToast(this.thisName + " was eliminated by poison gas");
      } else if (_belongIndex == -2) {
        GameApp.uiManager.showToast(this.thisName + " was eliminated by bombing");
      } else {
        var killNum = GameApp.dataManager.addKillNum(_belongIndex, _belongName);
        if (_belongName == GameApp.dataManager.userData.playerName) {
          _belongName = "<color=#0fffff>" + _belongName + "</color>";
        }
        if (killNum > 1) {
          var soundIndex = killNum > 5 ? 5 : killNum;
          GameApp.audioManager.playEffect('kill' + soundIndex, 0.5);
          GameApp.uiManager.showToast(_belongName, null, killNum);
        } else {
          GameApp.uiManager.showToast(_belongName + " killed " + this.thisName);
        }
        //任务相关
        if (_belongIndex == 1) {
          cc.log("玩家杀人了");
          GameApp.dataManager.addActivityNum(1, 1);
          if (_weaponid == 1102) {
            GameApp.dataManager.addActivityNum(0, 1);
          }
        }
      }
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
      this.node.stopActionByTag(1);
      // for (var i in GameApp.dataManager.globalData.allRoleArr) {
      //     if (GameApp.dataManager.globalData.allRoleArr[i].skinData.skinid == this.skinData.skinid) {
      //         GameApp.dataManager.globalData.allRoleArr.splice(i, 1)
      //         break;
      //     }
      // }
      var arr = this._choosedSkinId < 21 ? ['dead'] : ['dead2'];
      this.roleAnim.setAnimation(0, arr[0], false);
      this.gunNode.active = false;
      Tools.removeArray(GameApp.dataManager.globalData.allRoleArr, this.node.getComponent('Enemy'));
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZ2FtZVxcRW5lbXkuanMiXSwibmFtZXMiOlsiX0pveXN0aWNrQ29tbW9uIiwicmVxdWlyZSIsImNjIiwiQ2xhc3MiLCJDb21wb25lbnQiLCJwcm9wZXJ0aWVzIiwibW92ZURpciIsInYyIiwiZGlzcGxheU5hbWUiLCJ0b29sdGlwIiwiX3NwZWVkVHlwZSIsIlNwZWVkVHlwZSIsIlNUT1AiLCJ0eXBlIiwiX21vdmVTcGVlZCIsInN0b3BTcGVlZCIsIkludGVnZXIiLCJub3JtYWxTcGVlZCIsImZhc3RTcGVlZCIsInJvbGVBbmltIiwic3AiLCJTa2VsZXRvbiIsIl9ndW5EaXIiLCJndW5BbmltIiwiZ3VuTm9kZSIsIk5vZGUiLCJfaGF2ZUd1biIsIl9tYXBOb0d1biIsIl9tYXBOb0JveCIsInRoaXNOYW1lIiwiZ3VuRGF0YSIsInNraW5EYXRhIiwiX3BiYyIsIlBoeXNpY3NCb3hDb2xsaWRlciIsIm5hbWVVSSIsIkxhYmVsIiwiYnVsbGV0UHJlZmFiIiwiUHJlZmFiIiwiX2Nob29zZWRTa2luSWQiLCJocEJhciIsIlByb2dyZXNzQmFyIiwiYW1vQmFyIiwic3Rhck5vZGUiLCJfbWF4SHAiLCJfY3VySHAiLCJfc2hvb3RJbnRlcnZhbCIsIl9yZWxvYWRJbnRlcnZhbCIsIl9tYXhBbW9OdW0iLCJfY3VyQW1vTnVtIiwiX2N1ckRhbWFnZSIsIl9jdXJDcml0IiwiX2N1clNwZWVkIiwiX2N1ckNkIiwiX2N1ckRlZiIsIl9jdXJSZWNvdmVyeSIsImdldEl0ZW1BdHRyQXJyIiwiZXF1aXBJdGVtQXR0ciIsIl9zaG9vdEZsYWciLCJfc2hvb3RUaW1lciIsIl9yZWxvYWRGbGFnIiwiX3JlbG9hZFRpbWVyIiwibGFzdEhpdEJ1bGxldCIsIl9kZXNUaW1lIiwiX2Rlc1RpbWUyIiwiX2lzQWltIiwiX2FpbURpciIsIl9haW1UaW1lciIsIl9haW1JbnRlcnZhbCIsIl9pc0RpZSIsIl9tb3ZlIiwiX2lzUHJvdGVjdCIsIl9pc0Jsb2NrIiwiX2lzR2FzIiwiX2luR2FzVGltZXIiLCJfaW5HYXNJbnRlcnZhbCIsIm9uTG9hZCIsInJhbmsiLCJpdGVtIiwiR2FtZUFwcCIsImV2ZW50TWFuYWdlciIsIm9uIiwiRXZlbnROYW1lcyIsIkVWRU5UX1RIRUdBTUVTVEFSVCIsInRoZUdhbWVTdGFydCIsImJpbmQiLCJFVkVOVF9OT1RJRllfRU5FTVlfTUFQQk9YIiwibm90aWZ5TWFwQm94IiwiZ2V0Q29tcG9uZW50Iiwib25FbmFibGUiLCJvbkRpc2FibGUiLCJvbkRlc3Ryb3kiLCJyZW1vdmVMaXN0ZW5lciIsImluaXQiLCJfaW5kZXgiLCJfbmFtZXMiLCJkYXRhTWFuYWdlciIsImdsb2JhbERhdGEiLCJpc0luR2FtZSIsInJvbGVQcm90ZWN0IiwianNvbkRhdGEiLCJTa2luc0RhdGEiLCJhZGRTa2luQXR0ciIsImluaXROYW1lU2hvdyIsImluaXRTa2luU2hvdyIsInNldFNwZWVkVHlwZSIsIkZBU1QiLCJjdXJTa2luRGF0YSIsInVzZXJEYXRhIiwiYmFzZUhwIiwiTWF0aCIsImZsb29yIiwiYXR0X2hwbWF4IiwiYmFzZURhbWFnZSIsImF0dF9kYW1hZ2UiLCJiYXNlQ3JpdCIsImF0dF9jcml0IiwiYmFzZVNwZWVkIiwiYXR0X3NwZWVkIiwiYmFzZUNkIiwiYXR0X2NkIiwiYmFzZURlZiIsImF0dF9kZWZlbnNlIiwiYmFzZVJlY292ZXJ5IiwiYXR0X3JlY292ZXJ5Iiwibm9kZSIsIm9wYWNpdHkiLCJlbmVteUVxdWlwQm94SXRlbSIsImFyciIsIl9zZWxlY3RJbmRleCIsIlRvb2xzIiwicmVtb3ZlQXJyYXkiLCJsZW5ndGgiLCJnZXRSYW5kb21FbGVtZW50IiwiX3JhbmsiLCJJdGVtQXR0ciIsImF0dHIiLCJ1cGRhdGVTdGFyU2hvdyIsIl9zdW0iLCJpIiwiYWN0aXZlIiwibGV2ZWwiLCJwYXJzZUludCIsInN0YXJOdW0iLCJjaGlsZHJlbiIsIlNwcml0ZSIsInNwcml0ZUZyYW1lIiwidWlNYW5hZ2VyIiwiY29tbW9uQXRsYXMiLCJnZXRTcHJpdGVGcmFtZSIsInN0cmluZyIsInNrZWxldG9uRGF0YSIsIm5vcm1hbFNraW5EYXRhIiwic2V0U2tpbiIsInNraW5uYW1lIiwiYWR2YW5jZVNraW5EYXRhR3JvdXAiLCJzZXRBbmltYXRpb24iLCJtb3ZlIiwiZHQiLCJ0aGVBbmdsZSIsIm1pc2MiLCJyYWRpYW5zVG9EZWdyZWVzIiwiYXRhbjIiLCJ5IiwieCIsInNjYWxlWCIsIm5ld1BvcyIsInBvc2l0aW9uIiwiYWRkIiwibXVsIiwic2V0UG9zaXRpb24iLCJkb1BhcnNlciIsInNldERpciIsInJvdGF0ZSIsImdhc0NvbmZpZyIsImRpciIsInNhZmVQb3NpdGlvbiIsInN1YiIsImRpc3RhbmNlIiwibWFnIiwiZ2FzQ2lyY2xlIiwiYmVEYW1hZ2UiLCJub3JtYWxpemUiLCJzZWFyY2hHdW4iLCJzZWFyY2hCb3giLCJyYW5kb21OdW0iLCJkZXNEaXIiLCJhbGxHdW5BcnIiLCJjb25jYXQiLCJtaW5EaXMiLCJpbmRleCIsImRpckRpc3RhbmNlIiwiYWltR3VuIiwiYWxsQm94QXJyIiwiYWltQm94IiwiX3R5cGUiLCJfZGlyIiwic2V0R3VuRGlyIiwicm90YXRpb24iLCJzY2FsZVkiLCJ1cGRhdGUiLCJOT1JNQUwiLCJFcXVpcFR5cGUiLCJzcGVlZCIsImFpbVRvTmVhcmVzdCIsInNob290IiwicmVsb2FkQW1vIiwibGF0ZVVwZGF0ZSIsInJhbmdlIiwiYWxsUm9sZUFyciIsImFpbUVuZW15IiwicmVkdWNlQW1vIiwicG93ZXIiLCJjZWlsIiwiZGFtYWdlIiwiaXNDcml0IiwiY3JpdCIsIndlYXBvbmlkIiwiaXNJbk1hcFNpZ2h0IiwiYXVkaW9NYW5hZ2VyIiwicGxheUVmZmVjdCIsImJ1bGxldDEiLCJpbnN0YW50aWF0ZSIsImJ1bGxldDIiLCJidWxsZXQzIiwiYnVsbGV0UG9zIiwicGFyZW50IiwiY29udmVydFRvTm9kZVNwYWNlQVIiLCJjb252ZXJ0VG9Xb3JsZFNwYWNlQVIiLCJjbG9uZUd1bkRpciIsImJ1bGxldEMxIiwiX2JlbG9uZ1RhZyIsInRhZyIsIl9iZWxvbmdOYW1lIiwiX2ZseURpciIsImJ1bGxldEMyIiwiZGVncmVlc1RvUmFkaWFucyIsImJ1bGxldEMzIiwiYnVsbGV0IiwiYnVsbGV0QyIsInVwZGF0ZUFtb1Nob3ciLCJyZWxvYWQiLCJhIiwicHJvZ3Jlc3MiLCJ1cGRhdGVIcFNob3ciLCJlcXVpcFdlYXBvbiIsIl9raW5kIiwiV2VhcG9uRGF0YSIsInNob290ZGVsYXkiLCJyZWxvYWRkZWxheSIsImNsaXBudW0iLCJndW5Ta2luRGF0YUdyb3VwIiwiZ2V0SXRlbSIsIm9uQmVnaW5Db250YWN0IiwiY29udGFjdCIsInNlbGYiLCJvdGhlciIsIl90aGlzIiwiVGFncyIsImVtcHR5IiwiZ3JvdW5kSXRlbSIsIml0ZW1UeXBlIiwiSXRlbVR5cGUiLCJ3ZWFwb24iLCJkZXN0cm95IiwiYkMiLCJfcG93ZXIiLCJfaXNDcml0IiwiY29sbGlkZXIiLCJyb3RhdGVTZWxmIiwic2NoZWR1bGVPbmNlIiwiYm9vbSIsInJlZHVjZUhwIiwiX251bSIsIl9iZWxvbmdJbmRleCIsIl93ZWFwb25pZCIsIl90aGlzMiIsInNob3dHYW1lT2JqZWN0Iiwib3JpZ2luUG9zIiwiX2lzRGVmIiwiZGVmIiwic3RyIiwiUmljaFRleHQiLCJkZXNQb3MiLCJiZXppZXIiLCJzZXEiLCJzZXF1ZW5jZSIsInNwYXduIiwiZmFkZUluIiwic2NhbGVUbyIsImJlemllclRvIiwiZGVsYXlUaW1lIiwiZmFkZU91dCIsImNhbGxGdW5jIiwicnVuQWN0aW9uIiwiZ2V0R2FtZSIsImdldENoaWxkQnlOYW1lIiwiZW5hYmxlZCIsInNob3dUb2FzdCIsImtpbGxOdW0iLCJhZGRLaWxsTnVtIiwicGxheWVyTmFtZSIsInNvdW5kSW5kZXgiLCJsb2ciLCJhZGRBY3Rpdml0eU51bSIsInRoZVBhcmVudEMiLCJnYW1lUm9vdCIsImRkZCIsImFsbEd1bk5vZGUiLCJfcGFyYW0iLCJnZXRJbmRleCIsInB1c2giLCJzdG9wQWN0aW9uQnlUYWciLCJlbWl0IiwiRVZFTlRfU0hPV19BTExST0xFTlVNX1VJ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LENBQUN5TyxJQUFJLENBQUN2TyxVQUFVLENBQUN3Tyx3QkFBd0IsQ0FBQztJQUNsRTtFQUNKO0FBRUosQ0FBQyxDQUFDIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBTcGVlZFR5cGUgfSBmcm9tICdKb3lzdGlja0NvbW1vbidcclxuXHJcbmNjLkNsYXNzKHtcclxuICAgIGV4dGVuZHM6IGNjLkNvbXBvbmVudCxcclxuICAgIHByb3BlcnRpZXM6IHtcclxuXHJcbiAgICAgICAgLy8gZnJvbSBqb3lzdGlja1xyXG4gICAgICAgIG1vdmVEaXI6IHtcclxuICAgICAgICAgICAgZGVmYXVsdDogY2MudjIoMCwgMCksXHJcbiAgICAgICAgICAgIGRpc3BsYXlOYW1lOiAnTW92ZSBEaXInLFxyXG4gICAgICAgICAgICB0b29sdGlwOiAn56e75Yqo5pa55ZCRJyxcclxuICAgICAgICB9LFxyXG4gICAgICAgIF9zcGVlZFR5cGU6IHtcclxuICAgICAgICAgICAgZGVmYXVsdDogU3BlZWRUeXBlLlNUT1AsXHJcbiAgICAgICAgICAgIGRpc3BsYXlOYW1lOiAnU3BlZWQgVHlwZScsXHJcbiAgICAgICAgICAgIHR5cGU6IFNwZWVkVHlwZSxcclxuICAgICAgICAgICAgdG9vbHRpcDogJ+mAn+W6pue6p+WIqydcclxuICAgICAgICB9LFxyXG5cclxuICAgICAgICAvLyBmcm9tIHNlbGZcclxuICAgICAgICBfbW92ZVNwZWVkOiB7XHJcbiAgICAgICAgICAgIGRlZmF1bHQ6IDAsXHJcbiAgICAgICAgICAgIGRpc3BsYXlOYW1lOiAnTW92ZSBTcGVlZCcsXHJcbiAgICAgICAgICAgIHRvb2x0aXA6ICfnp7vliqjpgJ/luqYnXHJcbiAgICAgICAgfSxcclxuXHJcbiAgICAgICAgc3RvcFNwZWVkOiB7XHJcbiAgICAgICAgICAgIGRlZmF1bHQ6IDAsXHJcbiAgICAgICAgICAgIHR5cGU6IGNjLkludGVnZXIsXHJcbiAgICAgICAgICAgIHRvb2x0aXA6ICflgZzmraLml7bpgJ/luqYnXHJcbiAgICAgICAgfSxcclxuICAgICAgICBub3JtYWxTcGVlZDoge1xyXG4gICAgICAgICAgICBkZWZhdWx0OiAyMDAsXHJcbiAgICAgICAgICAgIHR5cGU6IGNjLkludGVnZXIsXHJcbiAgICAgICAgICAgIHRvb2x0aXA6ICfmraPluLjpgJ/luqYnXHJcbiAgICAgICAgfSxcclxuICAgICAgICBmYXN0U3BlZWQ6IHtcclxuICAgICAgICAgICAgZGVmYXVsdDogMjAwLFxyXG4gICAgICAgICAgICB0eXBlOiBjYy5JbnRlZ2VyLFxyXG4gICAgICAgICAgICB0b29sdGlwOiAn5pyA5b+r6YCf5bqmJ1xyXG4gICAgICAgIH0sXHJcblxyXG4gICAgICAgIHJvbGVBbmltOiB7XHJcbiAgICAgICAgICAgIGRlZmF1bHQ6IG51bGwsXHJcbiAgICAgICAgICAgIHR5cGU6IHNwLlNrZWxldG9uLFxyXG4gICAgICAgICAgICB0b29sdGlwOiAn6KeS6Imy55qEU3BpbmXliqjnlLvnu4Tku7YnLFxyXG4gICAgICAgIH0sXHJcbiAgICAgICAgX2d1bkRpcjoge1xyXG4gICAgICAgICAgICBkZWZhdWx0OiBjYy52MigxLCAwKSxcclxuICAgICAgICB9LFxyXG4gICAgICAgIGd1bkFuaW06IHtcclxuICAgICAgICAgICAgZGVmYXVsdDogbnVsbCxcclxuICAgICAgICAgICAgdHlwZTogc3AuU2tlbGV0b24sXHJcbiAgICAgICAgICAgIHRvb2x0aXA6ICfmnqrnmoRTcGluZeWKqOeUu+e7hOS7ticsXHJcbiAgICAgICAgfSxcclxuICAgICAgICBndW5Ob2RlOiB7XHJcbiAgICAgICAgICAgIGRlZmF1bHQ6IG51bGwsXHJcbiAgICAgICAgICAgIHR5cGU6IGNjLk5vZGUsXHJcbiAgICAgICAgICAgIHRvb2x0aXA6ICfmnqroioLngrknLFxyXG4gICAgICAgIH0sXHJcbiAgICAgICAgX2hhdmVHdW46IGZhbHNlLFxyXG4gICAgICAgIF9tYXBOb0d1bjogZmFsc2UsXHJcbiAgICAgICAgX21hcE5vQm94OiB0cnVlLFxyXG4gICAgICAgIHRoaXNOYW1lOiBcIlwiLFxyXG4gICAgICAgIGd1bkRhdGE6IHtcclxuICAgICAgICAgICAgZGVmYXVsdDoge31cclxuICAgICAgICB9LFxyXG4gICAgICAgIHNraW5EYXRhOiB7XHJcbiAgICAgICAgICAgIGRlZmF1bHQ6IHt9XHJcbiAgICAgICAgfSxcclxuICAgICAgICBfcGJjOiBjYy5QaHlzaWNzQm94Q29sbGlkZXIsXHJcbiAgICAgICAgbmFtZVVJOiBjYy5MYWJlbCxcclxuICAgICAgICBidWxsZXRQcmVmYWI6IGNjLlByZWZhYixcclxuXHJcbiAgICAgICAgX2Nob29zZWRTa2luSWQ6IDAsXHJcblxyXG4gICAgICAgIGhwQmFyOiBjYy5Qcm9ncmVzc0JhcixcclxuICAgICAgICBhbW9CYXI6IGNjLlByb2dyZXNzQmFyLFxyXG5cclxuICAgICAgICBzdGFyTm9kZTogY2MuTm9kZSxcclxuICAgICAgICBfbWF4SHA6IDEwMCxcclxuICAgICAgICBfY3VySHA6IDEwMCxcclxuICAgICAgICBfc2hvb3RJbnRlcnZhbDogMCxcclxuICAgICAgICBfcmVsb2FkSW50ZXJ2YWw6IDAsXHJcbiAgICAgICAgX21heEFtb051bTogMjAsXHJcbiAgICAgICAgX2N1ckFtb051bTogMjAsXHJcblxyXG4gICAgICAgIF9jdXJEYW1hZ2U6IDAsXHJcbiAgICAgICAgX2N1ckNyaXQ6IDAsXHJcbiAgICAgICAgX2N1clNwZWVkOiAyMDAsXHJcbiAgICAgICAgX2N1ckNkOiAwLFxyXG4gICAgICAgIF9jdXJEZWY6IDAsXHJcbiAgICAgICAgX2N1clJlY292ZXJ5OiAwLFxyXG5cclxuICAgICAgICBnZXRJdGVtQXR0ckFycjogW10sLy/kvKTlrrPvvIzpmLLlvqHvvIznp7vpgJ/vvIzmmrTlh7tcclxuICAgICAgICBlcXVpcEl0ZW1BdHRyOiBbXSwvLyjoo4XlpIfluKbmnaXnmoTlsZ7mgKcp5Lyk5a6z77yM6Ziy5b6h77yM56e76YCf77yM5pq05Ye7XHJcblxyXG5cclxuICAgICAgICBfc2hvb3RGbGFnOiBmYWxzZSxcclxuICAgICAgICBfc2hvb3RUaW1lcjogMC4zLFxyXG4gICAgICAgIF9yZWxvYWRGbGFnOiBmYWxzZSxcclxuICAgICAgICBfcmVsb2FkVGltZXI6IDAsXHJcbiAgICAgICAgbGFzdEhpdEJ1bGxldDogbnVsbCxcclxuXHJcbiAgICAgICAgX2Rlc1RpbWU6IDAsLy/lt6HpgLvnmoTlj5jlkJHpopHnjodcclxuICAgICAgICBfZGVzVGltZTI6IDAsLy8g6L+96Liq5oiW6YCD6LeR55qE5Y+Y5ZCR6aKR546HXHJcbiAgICAgICAgX2lzQWltOiBmYWxzZSwvL+eehOWHhueKtuaAge+8jOatpOeKtuaAgeS4i+aequS4jeWPr+iHquS4u+i9rOWQke+8jOmBv+WFjemsvOeVnFxyXG4gICAgICAgIF9haW1EaXI6IG51bGwsXHJcbiAgICAgICAgX2FpbVRpbWVyOiAwLFxyXG4gICAgICAgIF9haW1JbnRlcnZhbDogMC4xLFxyXG4gICAgICAgIF9pc0RpZTogZmFsc2UsXHJcbiAgICAgICAgX21vdmU6IGZhbHNlLFxyXG4gICAgICAgIF9pc1Byb3RlY3Q6IGZhbHNlLFxyXG4gICAgICAgIF9pc0Jsb2NrOiBmYWxzZSxcclxuICAgICAgICBfaXNHYXM6IGZhbHNlLFxyXG4gICAgICAgIF9pbkdhc1RpbWVyOiAwLFxyXG4gICAgICAgIF9pbkdhc0ludGVydmFsOiAwLjUsXHJcbiAgICB9LFxyXG4gICAgb25Mb2FkKCkge1xyXG4gICAgICAgIHRoaXMuZ2V0SXRlbUF0dHJBcnIgPSBbe1xyXG4gICAgICAgICAgICByYW5rOiAwLFxyXG4gICAgICAgICAgICBpdGVtOiBudWxsXHJcbiAgICAgICAgfSwge1xyXG4gICAgICAgICAgICByYW5rOiAwLFxyXG4gICAgICAgICAgICBpdGVtOiBudWxsXHJcbiAgICAgICAgfSwge1xyXG4gICAgICAgICAgICByYW5rOiAwLFxyXG4gICAgICAgICAgICBpdGVtOiBudWxsXHJcbiAgICAgICAgfSwge1xyXG4gICAgICAgICAgICByYW5rOiAwLFxyXG4gICAgICAgICAgICBpdGVtOiBudWxsXHJcbiAgICAgICAgfV0vL+S8pOWus++8jOmYsuW+oe+8jOenu+mAn++8jOaatOWHu1xyXG4gICAgICAgIHRoaXMuZXF1aXBJdGVtQXR0ciA9IFswLCAwLCAwLCAwXS8vKOijheWkh+W4puadpeeahOWxnuaApynkvKTlrrPvvIzpmLLlvqHvvIznp7vpgJ/vvIzmmrTlh7tcclxuXHJcbiAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIub24oRXZlbnROYW1lcy5FVkVOVF9USEVHQU1FU1RBUlQsIHRoaXMudGhlR2FtZVN0YXJ0LmJpbmQodGhpcykpXHJcbiAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIub24oRXZlbnROYW1lcy5FVkVOVF9OT1RJRllfRU5FTVlfTUFQQk9YLCB0aGlzLm5vdGlmeU1hcEJveC5iaW5kKHRoaXMpKVxyXG4gICAgICAgIC8vIHRoaXMuX3BiYyA9IHRoaXMuZ2V0Q29tcG9uZW50KGNjLlBoeXNpY3NCb3hDb2xsaWRlcilcclxuICAgICAgICAvLyB0aGlzLl9wYmMudGFnID0gVGFncy5yb2xlXHJcbiAgICAgICAgdGhpcy5fcGJjID0gdGhpcy5nZXRDb21wb25lbnQoY2MuUGh5c2ljc0JveENvbGxpZGVyKVxyXG4gICAgICAgIC8vIHRoaXMuX2Rlc1RpbWUgPSBUb29scy5yYW5kb21OdW0oMSwgMylcclxuICAgIH0sXHJcbiAgICBvbkVuYWJsZSgpIHtcclxuXHJcbiAgICB9LFxyXG4gICAgb25EaXNhYmxlKCkge1xyXG4gICAgfSxcclxuICAgIG9uRGVzdHJveSgpIHtcclxuICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5yZW1vdmVMaXN0ZW5lcihFdmVudE5hbWVzLkVWRU5UX1RIRUdBTUVTVEFSVClcclxuICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5yZW1vdmVMaXN0ZW5lcihFdmVudE5hbWVzLkVWRU5UX05PVElGWV9FTkVNWV9NQVBCT1gpXHJcbiAgICB9LFxyXG4gICAgaW5pdChfaW5kZXgsIF9uYW1lcykge1xyXG4gICAgICAgIC8vIHRoaXMuc2NoZWR1bGUoKCkgPT4ge1xyXG4gICAgICAgIC8vICAgICBjb25zb2xlLmxvZyhHYW1lQXBwLmRhdGFNYW5hZ2VyLnVzZXJEYXRhLmNob29zZWRTa2luSWQpXHJcbiAgICAgICAgLy8gICAgIEdhbWVBcHAuZGF0YU1hbmFnZXIuc2V0U2tpbklkKEdhbWVBcHAuZGF0YU1hbmFnZXIudXNlckRhdGEuY2hvb3NlZFNraW5JZCArPSAxKVxyXG4gICAgICAgIC8vIH0sIDIpO1xyXG4gICAgICAgIGlmIChHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEuaXNJbkdhbWUpIHtcclxuICAgICAgICAgICAgdGhpcy5yb2xlUHJvdGVjdCgpXHJcbiAgICAgICAgfVxyXG4gICAgICAgIHRoaXMuX2Nob29zZWRTa2luSWQgPSBfaW5kZXhcclxuICAgICAgICB0aGlzLnNraW5EYXRhID0gR2FtZUFwcC5kYXRhTWFuYWdlci5qc29uRGF0YS5Ta2luc0RhdGFbX2luZGV4IC0gMV1cclxuICAgICAgICB0aGlzLmFkZFNraW5BdHRyKClcclxuICAgICAgICB0aGlzLmluaXROYW1lU2hvdyhfbmFtZXMpXHJcbiAgICAgICAgdGhpcy5pbml0U2tpblNob3coKVxyXG4gICAgICAgIHRoaXMuc2V0U3BlZWRUeXBlKFNwZWVkVHlwZS5GQVNUKVxyXG4gICAgICAgIC8vIGNvbnNvbGUubG9nKHRoaXMuX3BiYy50YWcpXHJcbiAgICB9LFxyXG4gICAgYWRkU2tpbkF0dHIoKSB7XHJcbiAgICAgICAgdmFyIGN1clNraW5EYXRhID0gdGhpcy5za2luRGF0YVxyXG4gICAgICAgIHRoaXMuX21heEhwID0gdGhpcy5fY3VySHAgPSBHYW1lQXBwLmRhdGFNYW5hZ2VyLnVzZXJEYXRhLmJhc2VIcCArIE1hdGguZmxvb3IoR2FtZUFwcC5kYXRhTWFuYWdlci51c2VyRGF0YS5iYXNlSHAgKiAoY3VyU2tpbkRhdGEuYXR0X2hwbWF4IC8gMTAwKSlcclxuICAgICAgICB0aGlzLl9jdXJEYW1hZ2UgPSBHYW1lQXBwLmRhdGFNYW5hZ2VyLnVzZXJEYXRhLmJhc2VEYW1hZ2UgKyBjdXJTa2luRGF0YS5hdHRfZGFtYWdlIC8gMTAwXHJcbiAgICAgICAgdGhpcy5fY3VyQ3JpdCA9IEdhbWVBcHAuZGF0YU1hbmFnZXIudXNlckRhdGEuYmFzZUNyaXQgKyBjdXJTa2luRGF0YS5hdHRfY3JpdCAvIDEwXHJcbiAgICAgICAgdGhpcy5fY3VyU3BlZWQgPSBHYW1lQXBwLmRhdGFNYW5hZ2VyLnVzZXJEYXRhLmJhc2VTcGVlZCArIE1hdGguZmxvb3IoR2FtZUFwcC5kYXRhTWFuYWdlci51c2VyRGF0YS5iYXNlU3BlZWQgKiAoY3VyU2tpbkRhdGEuYXR0X3NwZWVkIC8gMTAwKSlcclxuICAgICAgICB0aGlzLl9jdXJDZCA9IEdhbWVBcHAuZGF0YU1hbmFnZXIudXNlckRhdGEuYmFzZUNkICsgY3VyU2tpbkRhdGEuYXR0X2NkIC8gMTAwXHJcbiAgICAgICAgdGhpcy5fY3VyRGVmID0gR2FtZUFwcC5kYXRhTWFuYWdlci51c2VyRGF0YS5iYXNlRGVmICsgY3VyU2tpbkRhdGEuYXR0X2RlZmVuc2UgLyAxMDBcclxuICAgICAgICB0aGlzLl9jdXJSZWNvdmVyeSA9IEdhbWVBcHAuZGF0YU1hbmFnZXIudXNlckRhdGEuYmFzZVJlY292ZXJ5ICsgY3VyU2tpbkRhdGEuYXR0X3JlY292ZXJ5IC8gMTAwXHJcbiAgICB9LFxyXG4gICAgcm9sZVByb3RlY3QoKSB7XHJcbiAgICAgICAgdGhpcy5faXNQcm90ZWN0ID0gdHJ1ZVxyXG4gICAgICAgIHRoaXMubm9kZS5vcGFjaXR5ID0gMFxyXG4gICAgfSxcclxuICAgIHRoZUdhbWVTdGFydCgpIHtcclxuICAgICAgICB0aGlzLm5vZGUub3BhY2l0eSA9IDI1NVxyXG4gICAgICAgIHRoaXMuX2lzUHJvdGVjdCA9IGZhbHNlXHJcbiAgICB9LFxyXG4gICAgbm90aWZ5TWFwQm94KCkge1xyXG4gICAgICAgIHRoaXMuX21hcE5vQm94ID0gZmFsc2VcclxuICAgIH0sXHJcbiAgICBlbmVteUVxdWlwQm94SXRlbSgpIHtcclxuICAgICAgICB2YXIgYXJyID0gWzAsIDEsIDIsIDNdXHJcbiAgICAgICAgdmFyIF9zZWxlY3RJbmRleCA9IDBcclxuICAgICAgICB3aGlsZSAodGhpcy5nZXRJdGVtQXR0ckFycltfc2VsZWN0SW5kZXhdLnJhbmsgPT0gMykge1xyXG4gICAgICAgICAgICBUb29scy5yZW1vdmVBcnJheShhcnIsIF9zZWxlY3RJbmRleClcclxuICAgICAgICAgICAgaWYgKGFyci5sZW5ndGggPT0gMCkge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgX3NlbGVjdEluZGV4ID0gVG9vbHMuZ2V0UmFuZG9tRWxlbWVudChhcnIpXHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyBjb25zb2xlLmxvZyhcIumAieaLqeS6hlwiICsgX3NlbGVjdEluZGV4KVxyXG4gICAgICAgIHZhciBfcmFuayA9IHRoaXMuZ2V0SXRlbUF0dHJBcnJbX3NlbGVjdEluZGV4XS5yYW5rICsgMVxyXG4gICAgICAgIHRoaXMuZ2V0SXRlbUF0dHJBcnJbX3NlbGVjdEluZGV4XSA9IHtcclxuICAgICAgICAgICAgcmFuazogX3JhbmssXHJcbiAgICAgICAgICAgIGl0ZW06IEl0ZW1BdHRyW19zZWxlY3RJbmRleF1bX3JhbmsgLSAxXVxyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLmVxdWlwSXRlbUF0dHJbX3NlbGVjdEluZGV4XSA9IHRoaXMuZ2V0SXRlbUF0dHJBcnJbX3NlbGVjdEluZGV4XS5pdGVtLmF0dHJcclxuICAgICAgICB0aGlzLnVwZGF0ZVN0YXJTaG93KClcclxuICAgIH0sXHJcbiAgICB1cGRhdGVTdGFyU2hvdygpIHtcclxuICAgICAgICB2YXIgX3N1bSA9IDBcclxuICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IDQ7IGkrKykge1xyXG4gICAgICAgICAgICBfc3VtICs9IHRoaXMuZ2V0SXRlbUF0dHJBcnJbaV0ucmFua1xyXG4gICAgICAgIH1cclxuICAgICAgICBpZiAoX3N1bSA9PSAwKSB7XHJcbiAgICAgICAgICAgIHRoaXMuc3Rhck5vZGUuYWN0aXZlID0gZmFsc2VcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICB2YXIgbGV2ZWwgPSBwYXJzZUludCgoX3N1bSAtIDEpIC8gMylcclxuICAgICAgICAgICAgdmFyIHN0YXJOdW0gPSBfc3VtIC0gbGV2ZWwgKiAzXHJcbiAgICAgICAgICAgIHRoaXMuc3Rhck5vZGUuY2hpbGRyZW5bMF0uZ2V0Q29tcG9uZW50KGNjLlNwcml0ZSkuc3ByaXRlRnJhbWUgPSBHYW1lQXBwLnVpTWFuYWdlci5jb21tb25BdGxhcy5nZXRTcHJpdGVGcmFtZShcImxldmVsX2JnX1wiICsgKGxldmVsICsgMSkpXHJcbiAgICAgICAgICAgIHRoaXMuc3Rhck5vZGUuY2hpbGRyZW5bMV0uZ2V0Q29tcG9uZW50KGNjLlNwcml0ZSkuc3ByaXRlRnJhbWUgPSBHYW1lQXBwLnVpTWFuYWdlci5jb21tb25BdGxhcy5nZXRTcHJpdGVGcmFtZShcImxldmVsX3N0YXJfXCIgKyAobGV2ZWwgKyAxKSArIFwiX1wiICsgc3Rhck51bSlcclxuICAgICAgICAgICAgdGhpcy5zdGFyTm9kZS5hY3RpdmUgPSB0cnVlXHJcbiAgICAgICAgfVxyXG4gICAgfSxcclxuICAgIGluaXROYW1lU2hvdyhfbmFtZXMpIHtcclxuICAgICAgICB0aGlzLnRoaXNOYW1lID0gX25hbWVzXHJcbiAgICAgICAgdGhpcy5uYW1lVUkuc3RyaW5nID0gX25hbWVzXHJcbiAgICAgICAgaWYgKCFHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEuaXNJbkdhbWUpIHtcclxuICAgICAgICAgICAgdGhpcy5ocEJhci5ub2RlLmFjdGl2ZSA9IGZhbHNlXHJcbiAgICAgICAgfVxyXG4gICAgICAgIC8vIHZhciBjb2xvckluZGV4ID0gTWF0aC5mbG9vcigodGhpcy5za2luRGF0YS5za2luaWQgLSAxKSAvIDUpXHJcbiAgICAgICAgLy8gdGhpcy5uYW1lVUkubm9kZS5jb2xvciA9IG5ldyBjYy5Db2xvcigpLmZyb21IRVgoTmFtZUNvbG9yW2NvbG9ySW5kZXhdKTtcclxuICAgIH0sXHJcbiAgICBpbml0U2tpblNob3coKSB7XHJcbiAgICAgICAgaWYgKHRoaXMuX2Nob29zZWRTa2luSWQgPCAyMSkge1xyXG4gICAgICAgICAgICB0aGlzLnJvbGVBbmltLnNrZWxldG9uRGF0YSA9IEdhbWVBcHAudWlNYW5hZ2VyLm5vcm1hbFNraW5EYXRhXHJcbiAgICAgICAgICAgIHRoaXMucm9sZUFuaW0uc2V0U2tpbih0aGlzLnNraW5EYXRhLnNraW5uYW1lKVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIHRoaXMucm9sZUFuaW0uc2tlbGV0b25EYXRhID0gR2FtZUFwcC51aU1hbmFnZXIuYWR2YW5jZVNraW5EYXRhR3JvdXBbdGhpcy5fY2hvb3NlZFNraW5JZCAtIDIxXVxyXG4gICAgICAgIH1cclxuICAgICAgICB2YXIgYXJyID0gdGhpcy5fY2hvb3NlZFNraW5JZCA8IDIxID8gWydhd2FpdCddIDogWydhd2FpdF9maWdodF8xJ11cclxuICAgICAgICB0aGlzLnJvbGVBbmltLnNldEFuaW1hdGlvbigwLCBhcnJbMF0sIHRydWUpXHJcbiAgICB9LFxyXG4gICAgLy8gbWV0aG9kc1xyXG4gICAgbW92ZShkdCkge1xyXG4gICAgICAgIC8vIHRoaXMubm9kZS5yb3RhdGlvbiA9IDkwIC0gY2MubWlzYy5yYWRpYW5zVG9EZWdyZWVzKFxyXG4gICAgICAgIC8vICAgICBNYXRoLmF0YW4yKHRoaXMubW92ZURpci55LCB0aGlzLm1vdmVEaXIueClcclxuICAgICAgICAvLyApO1xyXG4gICAgICAgIGlmICghdGhpcy5tb3ZlRGlyKSByZXR1cm5cclxuICAgICAgICB2YXIgdGhlQW5nbGUgPSA5MCAtIGNjLm1pc2MucmFkaWFuc1RvRGVncmVlcyhNYXRoLmF0YW4yKHRoaXMubW92ZURpci55LCB0aGlzLm1vdmVEaXIueCkpXHJcbiAgICAgICAgaWYgKHRoZUFuZ2xlID4gMTgwIHx8IHRoZUFuZ2xlIDwgMCkge1xyXG4gICAgICAgICAgICB0aGlzLnJvbGVBbmltLm5vZGUuc2NhbGVYID0gLTFcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICB0aGlzLnJvbGVBbmltLm5vZGUuc2NhbGVYID0gMVxyXG4gICAgICAgIH1cclxuICAgICAgICBsZXQgbmV3UG9zID0gdGhpcy5ub2RlLnBvc2l0aW9uLmFkZCh0aGlzLm1vdmVEaXIubXVsKHRoaXMuX21vdmVTcGVlZCAqIGR0KSk7XHJcbiAgICAgICAgdGhpcy5ub2RlLnNldFBvc2l0aW9uKG5ld1Bvcyk7XHJcbiAgICAgICAgLy8gdGhpcy5yb2xlQW5pbS5ub2RlLnNldFBvc2l0aW9uKDAsIDApXHJcbiAgICB9LFxyXG4gICAgZG9QYXJzZXIoZHQpIHtcclxuICAgICAgICB0aGlzLl9kZXNUaW1lIC09IGR0XHJcbiAgICAgICAgdGhpcy5fZGVzVGltZTIgLT0gZHRcclxuICAgICAgICBpZiAodGhpcy5faXNBaW0pIHtcclxuICAgICAgICAgICAgaWYgKHRoaXMuX2Rlc1RpbWUyIDwgMCkge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5fZGVzVGltZTIgPSAxXHJcbiAgICAgICAgICAgICAgICBpZiAodGhpcy5faGF2ZUd1bikge1xyXG4gICAgICAgICAgICAgICAgICAgIC8vIGNvbnNvbGUubG9nKFwi6L+96LiqXCIpXHJcbiAgICAgICAgICAgICAgICAgICAgIXRoaXMuX2lzQmxvY2sgJiYgdGhpcy5zZXREaXIodGhpcy5fYWltRGlyKVxyXG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICAvLyBjb25zb2xlLmxvZyhcIumAg+i3kVwiKVxyXG4gICAgICAgICAgICAgICAgICAgICF0aGlzLl9pc0Jsb2NrICYmIHRoaXMuc2V0RGlyKHRoaXMuX2FpbURpci5yb3RhdGUoMTgwKSlcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICByZXR1cm5cclxuICAgICAgICB9XHJcbiAgICAgICAgaWYgKEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5nYXNDb25maWcgIT0gbnVsbCkge1xyXG4gICAgICAgICAgICBsZXQgZGlyID0gY2MudjIoR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmdhc0NvbmZpZy5zYWZlUG9zaXRpb24pLnN1YihjYy52Mih0aGlzLm5vZGUucG9zaXRpb24pKVxyXG4gICAgICAgICAgICBsZXQgZGlzdGFuY2UgPSBkaXIubWFnKClcclxuICAgICAgICAgICAgaWYgKEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5nYXNDb25maWcuZ2FzQ2lyY2xlID4gMCAmJiBkaXN0YW5jZSA+IEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5nYXNDb25maWcuZ2FzQ2lyY2xlIC8gMikge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5faW5HYXNUaW1lciAtPSBkdFxyXG4gICAgICAgICAgICAgICAgaWYgKHRoaXMuX2luR2FzVGltZXIgPCAwKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5faW5HYXNUaW1lciA9IHRoaXMuX2luR2FzSW50ZXJ2YWxcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLmJlRGFtYWdlKDUsIC0xKVxyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgdGhpcy5faXNHYXMgPSB0cnVlXHJcbiAgICAgICAgICAgICAgICAhdGhpcy5faXNCbG9jayAmJiB0aGlzLnNldERpcihkaXIubm9ybWFsaXplKCkpXHJcbiAgICAgICAgICAgICAgICByZXR1cm5cclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuX2lzR2FzID0gZmFsc2VcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIHRoaXMuX2lzR2FzID0gZmFsc2VcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0aGlzLl9kZXNUaW1lIDwgMCkge1xyXG4gICAgICAgICAgICAvLzEgMSDkuI3mib4gIDEgMCDmib4gIDAgMSDkuI3mib4gIDAgMCDkuI3mib5cclxuICAgICAgICAgICAgaWYgKCF0aGlzLl9pc0dhcyAmJiAhdGhpcy5fbWFwTm9HdW4gJiYgIXRoaXMuX2hhdmVHdW4pIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuX2Rlc1RpbWUgPSAwLjNcclxuICAgICAgICAgICAgICAgIC8vIGNvbnNvbGUubG9nKFwi5om+5p6qXCIpXHJcbiAgICAgICAgICAgICAgICAhdGhpcy5faXNCbG9jayAmJiB0aGlzLnNlYXJjaEd1bigpXHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICBpZiAoIXRoaXMuX2lzR2FzICYmIEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5pc0luR2FtZSAmJiAhdGhpcy5fbWFwTm9Cb3ggJiYgdGhpcy5faGF2ZUd1bikge1xyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuX2Rlc1RpbWUgPSAwLjNcclxuICAgICAgICAgICAgICAgICAgICAvLyBjb25zb2xlLmxvZyhcIuaJvueuseWtkFwiKVxyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuc2VhcmNoQm94KClcclxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgLy8gY29uc29sZS5sb2coXCLlt6HpgLtcIilcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLl9kZXNUaW1lID0gVG9vbHMucmFuZG9tTnVtKDEsIDMpXHJcbiAgICAgICAgICAgICAgICAgICAgdmFyIGRlc0RpciA9IGNjLnYyKDAsIDEpLnJvdGF0ZShjYy5taXNjLnJhZGlhbnNUb0RlZ3JlZXMoVG9vbHMucmFuZG9tTnVtKDAsIDM2MCkpKVxyXG4gICAgICAgICAgICAgICAgICAgICF0aGlzLl9pc0Jsb2NrICYmIHRoaXMuc2V0RGlyKGRlc0RpcilcclxuICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICB9LFxyXG4gICAgc2VhcmNoR3VuKCkge1xyXG4gICAgICAgIHZhciBhbGxHdW5BcnIgPSBHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEuYWxsR3VuQXJyLmNvbmNhdCgpXHJcbiAgICAgICAgdmFyIG1pbkRpcyA9IDEwMDAwMDA7XHJcbiAgICAgICAgdmFyIGluZGV4ID0gLTE7XHJcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBhbGxHdW5BcnIubGVuZ3RoOyBpKyspIHtcclxuICAgICAgICAgICAgdmFyIGRpc3RhbmNlID0gY2MudjIoYWxsR3VuQXJyW2ldLnBvc2l0aW9uKS5zdWIoY2MudjIodGhpcy5ub2RlLnBvc2l0aW9uKSkubWFnKClcclxuICAgICAgICAgICAgaWYgKGRpc3RhbmNlIDwgbWluRGlzKSB7XHJcbiAgICAgICAgICAgICAgICBpZiAoR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmdhc0NvbmZpZyAhPSBudWxsKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgbGV0IGRpckRpc3RhbmNlID0gY2MudjIoR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmdhc0NvbmZpZy5zYWZlUG9zaXRpb24pLnN1YihjYy52MihhbGxHdW5BcnJbaV0ucG9zaXRpb24pKS5tYWcoKVxyXG4gICAgICAgICAgICAgICAgICAgIGlmIChkaXJEaXN0YW5jZSA+IEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5nYXNDb25maWcuZ2FzQ2lyY2xlIC8gMikge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBjb250aW51ZVxyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIG1pbkRpcyA9IGRpc3RhbmNlXHJcbiAgICAgICAgICAgICAgICBpbmRleCA9IGlcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgICAgICB2YXIgZGlyID0gbnVsbFxyXG4gICAgICAgIGlmIChpbmRleCA9PSAtMSkge1xyXG4gICAgICAgICAgICB0aGlzLl9tYXBOb0d1biA9IHRydWVcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICB2YXIgYWltR3VuID0gYWxsR3VuQXJyW2luZGV4XVxyXG4gICAgICAgICAgICBkaXIgPSBjYy52MihhaW1HdW4ucG9zaXRpb24pLnN1YihjYy52Mih0aGlzLm5vZGUucG9zaXRpb24pKS5ub3JtYWxpemUoKVxyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLnNldERpcihkaXIpXHJcbiAgICB9LFxyXG4gICAgc2VhcmNoQm94KCkge1xyXG4gICAgICAgIHZhciBhbGxCb3hBcnIgPSBHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEuYWxsQm94QXJyLmNvbmNhdCgpXHJcbiAgICAgICAgdmFyIG1pbkRpcyA9IDEwMDAwMDA7XHJcbiAgICAgICAgdmFyIGluZGV4ID0gLTE7XHJcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBhbGxCb3hBcnIubGVuZ3RoOyBpKyspIHtcclxuICAgICAgICAgICAgdmFyIGRpc3RhbmNlID0gY2MudjIoYWxsQm94QXJyW2ldLnBvc2l0aW9uKS5zdWIoY2MudjIodGhpcy5ub2RlLnBvc2l0aW9uKSkubWFnKClcclxuICAgICAgICAgICAgaWYgKGRpc3RhbmNlIDwgMTApIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuc2V0RGlyKGNjLnYyKDAsIDApKVxyXG4gICAgICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIGlmIChkaXN0YW5jZSA8IG1pbkRpcykge1xyXG4gICAgICAgICAgICAgICAgaWYgKEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5nYXNDb25maWcgIT0gbnVsbCkge1xyXG4gICAgICAgICAgICAgICAgICAgIGxldCBkaXJEaXN0YW5jZSA9IGNjLnYyKEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5nYXNDb25maWcuc2FmZVBvc2l0aW9uKS5zdWIoY2MudjIoYWxsQm94QXJyW2ldLnBvc2l0aW9uKSkubWFnKClcclxuICAgICAgICAgICAgICAgICAgICBpZiAoZGlyRGlzdGFuY2UgPiBHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEuZ2FzQ29uZmlnLmdhc0NpcmNsZSAvIDIpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgY29udGludWVcclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICBtaW5EaXMgPSBkaXN0YW5jZVxyXG4gICAgICAgICAgICAgICAgaW5kZXggPSBpXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICAgICAgdmFyIGRpciA9IGNjLnYyKDAsIDApXHJcbiAgICAgICAgaWYgKGluZGV4ID09IC0xKSB7XHJcbiAgICAgICAgICAgIHRoaXMuX21hcE5vQm94ID0gdHJ1ZVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIHZhciBhaW1Cb3ggPSBhbGxCb3hBcnJbaW5kZXhdXHJcbiAgICAgICAgICAgIGRpciA9IGNjLnYyKGFpbUJveC5wb3NpdGlvbikuc3ViKGNjLnYyKHRoaXMubm9kZS5wb3NpdGlvbikpLm5vcm1hbGl6ZSgpXHJcbiAgICAgICAgfVxyXG4gICAgICAgIHRoaXMuc2V0RGlyKGRpcilcclxuICAgIH0sXHJcbiAgICBzZXRTcGVlZFR5cGUoX3R5cGUpIHtcclxuICAgICAgICBpZiAodGhpcy5faXNEaWUpIHJldHVybjtcclxuICAgICAgICBpZiAodGhpcy5fc3BlZWRUeXBlICE9IF90eXBlKSB7XHJcbiAgICAgICAgICAgIHRoaXMuX3NwZWVkVHlwZSA9IF90eXBlXHJcblxyXG4gICAgICAgICAgICB2YXIgYXJyID0gdGhpcy5fY2hvb3NlZFNraW5JZCA8IDIxID8gWydhd2FpdCcsICdydW4yJywgJ3J1bjInXSA6IFsnYXdhaXRfZmlnaHRfMScsICdydW4nLCAncnVuJ11cclxuICAgICAgICAgICAgdGhpcy5yb2xlQW5pbS5zZXRBbmltYXRpb24oMCwgYXJyW190eXBlXSwgdHJ1ZSlcclxuICAgICAgICB9XHJcbiAgICB9LFxyXG4gICAgc2V0RGlyKF9kaXIpIHtcclxuICAgICAgICBpZiAodGhpcy5faXNEaWUpIHJldHVybjtcclxuICAgICAgICBpZiAoX2RpciAmJiBfZGlyLm1hZygpID09IDApIHtcclxuICAgICAgICAgICAgdGhpcy5zZXRTcGVlZFR5cGUoU3BlZWRUeXBlLlNUT1ApXHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgdGhpcy5zZXRTcGVlZFR5cGUoU3BlZWRUeXBlLkZBU1QpXHJcbiAgICAgICAgfVxyXG4gICAgICAgIHRoaXMubW92ZURpciA9IF9kaXJcclxuICAgICAgICBpZiAodGhpcy5faXNBaW0pIHJldHVyblxyXG4gICAgICAgIHRoaXMuc2V0R3VuRGlyKF9kaXIpXHJcbiAgICB9LFxyXG4gICAgc2V0R3VuRGlyKF9kaXIpIHtcclxuICAgICAgICBpZiAoX2RpciA9PSBudWxsKSB7XHJcbiAgICAgICAgICAgIF9kaXIgPSB0aGlzLm1vdmVEaXJcclxuICAgICAgICB9XHJcbiAgICAgICAgdGhpcy5fZ3VuRGlyID0gX2RpclxyXG4gICAgICAgIHRoaXMuX2FpbURpciA9IF9kaXJcclxuICAgICAgICBpZiAoIXRoaXMuX2hhdmVHdW4pIHJldHVyblxyXG4gICAgICAgIHRoaXMuZ3VuTm9kZS5yb3RhdGlvbiA9IC1jYy5taXNjLnJhZGlhbnNUb0RlZ3JlZXMoXHJcbiAgICAgICAgICAgIE1hdGguYXRhbjIoX2Rpci55LCBfZGlyLngpXHJcbiAgICAgICAgKTtcclxuICAgICAgICBsZXQgdGhlQW5nbGUgPSA5MCAtIHRoaXMuZ3VuTm9kZS5yb3RhdGlvblxyXG5cclxuICAgICAgICBpZiAodGhlQW5nbGUgPiAxODAgfHwgdGhlQW5nbGUgPCAwKSB7XHJcbiAgICAgICAgICAgIHRoaXMuZ3VuTm9kZS5zY2FsZVkgPSAtMVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIHRoaXMuZ3VuTm9kZS5zY2FsZVkgPSAxXHJcbiAgICAgICAgfVxyXG4gICAgfSxcclxuICAgIHVwZGF0ZShkdCkge1xyXG4gICAgICAgIGlmICh0aGlzLl9pc0RpZSkgcmV0dXJuO1xyXG4gICAgICAgIHRoaXMuZG9QYXJzZXIoZHQpXHJcbiAgICAgICAgc3dpdGNoICh0aGlzLl9zcGVlZFR5cGUpIHtcclxuICAgICAgICAgICAgY2FzZSBTcGVlZFR5cGUuU1RPUDpcclxuICAgICAgICAgICAgICAgIHRoaXMuX21vdmVTcGVlZCA9IHRoaXMuc3RvcFNwZWVkO1xyXG4gICAgICAgICAgICAgICAgYnJlYWs7XHJcbiAgICAgICAgICAgIGNhc2UgU3BlZWRUeXBlLk5PUk1BTDpcclxuICAgICAgICAgICAgICAgIHRoaXMuX21vdmVTcGVlZCA9IHRoaXMubm9ybWFsU3BlZWQ7XHJcbiAgICAgICAgICAgICAgICAvLyB0aGlzLl9tb3ZlU3BlZWQgPSB0aGlzLmZhc3RTcGVlZDtcclxuICAgICAgICAgICAgICAgIGJyZWFrO1xyXG4gICAgICAgICAgICBjYXNlIFNwZWVkVHlwZS5GQVNUOlxyXG4gICAgICAgICAgICAgICAgdGhpcy5fbW92ZVNwZWVkID0gdGhpcy5fY3VyU3BlZWQgKyBNYXRoLmZsb29yKHRoaXMuX2N1clNwZWVkICogdGhpcy5lcXVpcEl0ZW1BdHRyW0VxdWlwVHlwZS5zcGVlZF0pO1xyXG4gICAgICAgICAgICAgICAgYnJlYWs7XHJcbiAgICAgICAgICAgIGRlZmF1bHQ6XHJcbiAgICAgICAgICAgICAgICBicmVhaztcclxuICAgICAgICB9XHJcbiAgICAgICAgdGhpcy5tb3ZlKGR0KTtcclxuXHJcbiAgICAgICAgaWYgKHRoaXMuX2lzUHJvdGVjdCkgcmV0dXJuO1xyXG5cclxuICAgICAgICB0aGlzLl9haW1UaW1lciAtPSBkdFxyXG4gICAgICAgIGlmICh0aGlzLl9haW1UaW1lciA8IDApIHtcclxuICAgICAgICAgICAgdGhpcy5fYWltVGltZXIgPSB0aGlzLl9haW1JbnRlcnZhbFxyXG4gICAgICAgICAgICB0aGlzLmFpbVRvTmVhcmVzdCgpXHJcbiAgICAgICAgfVxyXG4gICAgICAgIGlmICh0aGlzLl9pc0FpbSkge1xyXG4gICAgICAgICAgICB0aGlzLl9zaG9vdFRpbWVyIC09IGR0XHJcbiAgICAgICAgICAgIGlmICh0aGlzLl9zaG9vdFRpbWVyIDwgMCAmJiAhdGhpcy5fcmVsb2FkRmxhZykge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5fc2hvb3RUaW1lciA9IHRoaXMuX3Nob290SW50ZXJ2YWxcclxuICAgICAgICAgICAgICAgIHRoaXMuc2hvb3QoKVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAodGhpcy5fcmVsb2FkRmxhZykge1xyXG4gICAgICAgICAgICB0aGlzLl9yZWxvYWRUaW1lciAtPSBkdFxyXG4gICAgICAgICAgICBpZiAodGhpcy5fcmVsb2FkRmxhZyAmJiB0aGlzLl9yZWxvYWRUaW1lciA8IDApIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuX3JlbG9hZEZsYWcgPSBmYWxzZVxyXG4gICAgICAgICAgICAgICAgdGhpcy5yZWxvYWRBbW8oKVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgIH0sXHJcbiAgICBsYXRlVXBkYXRlKGR0KSB7XHJcbiAgICAgICAgLy8gdGhpcy5tYWluQy5ub2RlLnNldFBvc2l0aW9uKHRoaXMucGxheWVyLnBvc2l0aW9uKVxyXG4gICAgICAgIC8vIHRoaXMudGVzdEMubm9kZS5zZXRQb3NpdGlvbih0aGlzLnBsYXllci5wb3NpdGlvbilcclxuICAgICAgICAvLyBHYW1lQXBwLnVpTWFuYWdlci5tYXBDYW1lcmEubm9kZS5zZXRQb3NpdGlvbih0aGlzLm5vZGUucG9zaXRpb24pXHJcbiAgICAgICAgLy8gdGhpcy5taXBtYXBDYW1lcmEubm9kZS5zZXRQb3NpdGlvbih0aGlzLm5vZGUucG9zaXRpb24pXHJcbiAgICB9LFxyXG4gICAgYWltVG9OZWFyZXN0KCkge1xyXG4gICAgICAgIC8vIHJldHVyblxyXG4gICAgICAgIGlmICghdGhpcy5faGF2ZUd1bikge1xyXG4gICAgICAgICAgICB0aGlzLmd1bkRhdGEucmFuZ2UgPSA0MDBcclxuICAgICAgICB9XHJcbiAgICAgICAgdmFyIGFsbFJvbGVBcnIgPSBHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEuYWxsUm9sZUFyci5jb25jYXQoKVxyXG4gICAgICAgIC8vIGZvciAobGV0IGkgPSAwOyBpIDwgYWxsUm9sZUFyci5sZW5ndGg7IGkrKykge1xyXG4gICAgICAgIC8vICAgICBpZiAoYWxsUm9sZUFycltpXS5za2luRGF0YS5za2luaWQgPT0gdGhpcy5za2luRGF0YS5za2luaWQpIHtcclxuICAgICAgICAvLyAgICAgICAgIGFsbFJvbGVBcnIuc3BsaWNlKGksIDEpXHJcbiAgICAgICAgLy8gICAgICAgICBicmVha1xyXG4gICAgICAgIC8vICAgICB9XHJcbiAgICAgICAgLy8gfVxyXG4gICAgICAgIFRvb2xzLnJlbW92ZUFycmF5KGFsbFJvbGVBcnIsIHRoaXMuZ2V0Q29tcG9uZW50KFwiRW5lbXlcIikpXHJcbiAgICAgICAgdmFyIG1pbkRpcyA9IDEwMDAwMDA7XHJcbiAgICAgICAgdmFyIGluZGV4ID0gLTE7XHJcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBhbGxSb2xlQXJyLmxlbmd0aDsgaSsrKSB7XHJcbiAgICAgICAgICAgIHZhciBkaXN0YW5jZSA9IGNjLnYyKGFsbFJvbGVBcnJbaV0ubm9kZS5wb3NpdGlvbikuc3ViKGNjLnYyKHRoaXMubm9kZS5wb3NpdGlvbikpLm1hZygpXHJcbiAgICAgICAgICAgIGlmIChkaXN0YW5jZSA8IG1pbkRpcyAmJiBkaXN0YW5jZSA8IHRoaXMuZ3VuRGF0YS5yYW5nZSAqIDEuNCkge1xyXG4gICAgICAgICAgICAgICAgbWluRGlzID0gZGlzdGFuY2VcclxuICAgICAgICAgICAgICAgIGluZGV4ID0gaVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgICAgIHZhciBkaXIgPSBudWxsXHJcbiAgICAgICAgaWYgKGluZGV4ID09IC0xKSB7XHJcbiAgICAgICAgICAgIHRoaXMuX2lzQWltID0gZmFsc2VcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICB2YXIgYWltRW5lbXkgPSBhbGxSb2xlQXJyW2luZGV4XS5ub2RlXHJcbiAgICAgICAgICAgIGRpciA9IGNjLnYyKGFpbUVuZW15LnBvc2l0aW9uKS5zdWIoY2MudjIodGhpcy5ub2RlLnBvc2l0aW9uKSkubm9ybWFsaXplKClcclxuICAgICAgICAgICAgdGhpcy5faXNBaW0gPSB0cnVlXHJcbiAgICAgICAgfVxyXG4gICAgICAgIHRoaXMuc2V0R3VuRGlyKGRpcilcclxuICAgIH0sXHJcblxyXG4gICAgc2hvb3QoKSB7XHJcbiAgICAgICAgaWYgKCF0aGlzLl9oYXZlR3VuKSByZXR1cm5cclxuICAgICAgICBpZiAodGhpcy5yZWR1Y2VBbW8oKSkge1xyXG4gICAgICAgICAgICB0aGlzLmd1bkFuaW0uc2V0QW5pbWF0aW9uKDAsICdhdHRhY2tfJyArIHRoaXMuZ3VuRGF0YS5za2lubmFtZSwgZmFsc2UpXHJcbiAgICAgICAgICAgIHZhciBwb3dlciA9IE1hdGguY2VpbCh0aGlzLmd1bkRhdGEucG93ZXIgKiAodGhpcy5fY3VyRGFtYWdlICsgdGhpcy5lcXVpcEl0ZW1BdHRyW0VxdWlwVHlwZS5kYW1hZ2VdKSlcclxuICAgICAgICAgICAgdmFyIGlzQ3JpdCA9IGZhbHNlXHJcbiAgICAgICAgICAgIGlmIChUb29scy5pc0NyaXQodGhpcy5fY3VyQ3JpdCArIHRoaXMuZXF1aXBJdGVtQXR0cltFcXVpcFR5cGUuY3JpdF0pKSB7XHJcbiAgICAgICAgICAgICAgICBwb3dlciAqPSAyXHJcbiAgICAgICAgICAgICAgICBpc0NyaXQgPSB0cnVlXHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIGlmICh0aGlzLmd1bkRhdGEud2VhcG9uaWQgPT0gMTAwMikge1xyXG4gICAgICAgICAgICAgICAgR2FtZUFwcC51aU1hbmFnZXIuaXNJbk1hcFNpZ2h0KHRoaXMubm9kZSkgJiYgR2FtZUFwcC5hdWRpb01hbmFnZXIucGxheUVmZmVjdCgnc2hvdF9zaG9vdCcsIDAuMywgZmFsc2UpXHJcbiAgICAgICAgICAgICAgICB2YXIgYnVsbGV0MSA9IGNjLmluc3RhbnRpYXRlKHRoaXMuYnVsbGV0UHJlZmFiKVxyXG4gICAgICAgICAgICAgICAgdmFyIGJ1bGxldDIgPSBjYy5pbnN0YW50aWF0ZSh0aGlzLmJ1bGxldFByZWZhYilcclxuICAgICAgICAgICAgICAgIHZhciBidWxsZXQzID0gY2MuaW5zdGFudGlhdGUodGhpcy5idWxsZXRQcmVmYWIpXHJcbiAgICAgICAgICAgICAgICBsZXQgYnVsbGV0UG9zID0gdGhpcy5ub2RlLnBhcmVudC5wYXJlbnQuY29udmVydFRvTm9kZVNwYWNlQVIodGhpcy5ndW5Ob2RlLmNoaWxkcmVuWzBdLmNvbnZlcnRUb1dvcmxkU3BhY2VBUihjYy52MigwLCAwKSkpXHJcbiAgICAgICAgICAgICAgICBidWxsZXQxLnBhcmVudCA9IGJ1bGxldDIucGFyZW50ID0gYnVsbGV0My5wYXJlbnQgPSB0aGlzLm5vZGUucGFyZW50LnBhcmVudFxyXG4gICAgICAgICAgICAgICAgYnVsbGV0MS5zZXRQb3NpdGlvbihidWxsZXRQb3MpXHJcbiAgICAgICAgICAgICAgICBidWxsZXQyLnNldFBvc2l0aW9uKGJ1bGxldFBvcylcclxuICAgICAgICAgICAgICAgIGJ1bGxldDMuc2V0UG9zaXRpb24oYnVsbGV0UG9zKVxyXG4gICAgICAgICAgICAgICAgYnVsbGV0MS5yb3RhdGlvbiA9IHRoaXMuZ3VuTm9kZS5yb3RhdGlvblxyXG4gICAgICAgICAgICAgICAgYnVsbGV0Mi5yb3RhdGlvbiA9IHRoaXMuZ3VuTm9kZS5yb3RhdGlvbiArIDMwXHJcbiAgICAgICAgICAgICAgICBidWxsZXQzLnJvdGF0aW9uID0gdGhpcy5ndW5Ob2RlLnJvdGF0aW9uIC0gMzBcclxuICAgICAgICAgICAgICAgIHZhciBjbG9uZUd1bkRpciA9IGNjLnYyKHRoaXMuX2d1bkRpcilcclxuICAgICAgICAgICAgICAgIHZhciBidWxsZXRDMSA9IGJ1bGxldDEuZ2V0Q29tcG9uZW50KCdCdWxsZXQnKVxyXG4gICAgICAgICAgICAgICAgYnVsbGV0QzEuX2JlbG9uZ1RhZyA9IHRoaXMuX3BiYy50YWdcclxuICAgICAgICAgICAgICAgIGJ1bGxldEMxLl9iZWxvbmdOYW1lID0gdGhpcy50aGlzTmFtZVxyXG4gICAgICAgICAgICAgICAgYnVsbGV0QzEuX2ZseURpciA9IGNsb25lR3VuRGlyXHJcbiAgICAgICAgICAgICAgICBidWxsZXRDMS5pbml0KHRoaXMuZ3VuRGF0YSwgcG93ZXIsIGlzQ3JpdClcclxuICAgICAgICAgICAgICAgIHZhciBidWxsZXRDMiA9IGJ1bGxldDIuZ2V0Q29tcG9uZW50KCdCdWxsZXQnKVxyXG4gICAgICAgICAgICAgICAgYnVsbGV0QzIuX2JlbG9uZ1RhZyA9IHRoaXMuX3BiYy50YWdcclxuICAgICAgICAgICAgICAgIGJ1bGxldEMyLl9iZWxvbmdOYW1lID0gdGhpcy50aGlzTmFtZVxyXG4gICAgICAgICAgICAgICAgYnVsbGV0QzIuX2ZseURpciA9IGNsb25lR3VuRGlyLnJvdGF0ZSgtY2MubWlzYy5kZWdyZWVzVG9SYWRpYW5zKDMwKSlcclxuICAgICAgICAgICAgICAgIGJ1bGxldEMyLmluaXQodGhpcy5ndW5EYXRhLCBwb3dlciwgaXNDcml0KVxyXG4gICAgICAgICAgICAgICAgdmFyIGJ1bGxldEMzID0gYnVsbGV0My5nZXRDb21wb25lbnQoJ0J1bGxldCcpXHJcbiAgICAgICAgICAgICAgICBidWxsZXRDMy5fYmVsb25nVGFnID0gdGhpcy5fcGJjLnRhZ1xyXG4gICAgICAgICAgICAgICAgYnVsbGV0QzMuX2JlbG9uZ05hbWUgPSB0aGlzLnRoaXNOYW1lXHJcbiAgICAgICAgICAgICAgICBidWxsZXRDMy5fZmx5RGlyID0gY2xvbmVHdW5EaXIucm90YXRlKC1jYy5taXNjLmRlZ3JlZXNUb1JhZGlhbnMoLTMwKSlcclxuICAgICAgICAgICAgICAgIGJ1bGxldEMzLmluaXQodGhpcy5ndW5EYXRhLCBwb3dlciwgaXNDcml0KVxyXG4gICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgaWYgKHRoaXMuZ3VuRGF0YS53ZWFwb25pZCA9PSAxMDAzKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgR2FtZUFwcC51aU1hbmFnZXIuaXNJbk1hcFNpZ2h0KHRoaXMubm9kZSkgJiYgR2FtZUFwcC5hdWRpb01hbmFnZXIucGxheUVmZmVjdCgnY2hhcmdlX3Nob290JywgMC4zLCBmYWxzZSlcclxuICAgICAgICAgICAgICAgIH0gZWxzZSBpZiAodGhpcy5ndW5EYXRhLndlYXBvbmlkID09IDEwMDUpIHtcclxuICAgICAgICAgICAgICAgICAgICBHYW1lQXBwLnVpTWFuYWdlci5pc0luTWFwU2lnaHQodGhpcy5ub2RlKSAmJiBHYW1lQXBwLmF1ZGlvTWFuYWdlci5wbGF5RWZmZWN0KCdtaXNzaWxlX3Nob290JywgMC4zLCBmYWxzZSlcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIHZhciBidWxsZXQgPSBjYy5pbnN0YW50aWF0ZSh0aGlzLmJ1bGxldFByZWZhYilcclxuICAgICAgICAgICAgICAgIGxldCBidWxsZXRQb3MgPSB0aGlzLm5vZGUucGFyZW50LnBhcmVudC5jb252ZXJ0VG9Ob2RlU3BhY2VBUih0aGlzLmd1bk5vZGUuY2hpbGRyZW5bMF0uY29udmVydFRvV29ybGRTcGFjZUFSKGNjLnYyKDAsIDApKSlcclxuICAgICAgICAgICAgICAgIGJ1bGxldC5wYXJlbnQgPSB0aGlzLm5vZGUucGFyZW50LnBhcmVudFxyXG4gICAgICAgICAgICAgICAgYnVsbGV0LnNldFBvc2l0aW9uKGJ1bGxldFBvcylcclxuICAgICAgICAgICAgICAgIGJ1bGxldC5yb3RhdGlvbiA9IHRoaXMuZ3VuTm9kZS5yb3RhdGlvblxyXG4gICAgICAgICAgICAgICAgdmFyIGJ1bGxldEMgPSBidWxsZXQuZ2V0Q29tcG9uZW50KCdCdWxsZXQnKVxyXG4gICAgICAgICAgICAgICAgYnVsbGV0Qy5fYmVsb25nVGFnID0gdGhpcy5fcGJjLnRhZ1xyXG4gICAgICAgICAgICAgICAgYnVsbGV0Qy5fYmVsb25nTmFtZSA9IHRoaXMudGhpc05hbWVcclxuICAgICAgICAgICAgICAgIGJ1bGxldEMuX2ZseURpciA9IHRoaXMuX2d1bkRpclxyXG4gICAgICAgICAgICAgICAgYnVsbGV0Qy5pbml0KHRoaXMuZ3VuRGF0YSwgcG93ZXIsIGlzQ3JpdClcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB0aGlzLnVwZGF0ZUFtb1Nob3coKVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIHRoaXMucmVsb2FkKClcclxuICAgICAgICB9XHJcbiAgICAgICAgaWYgKHRoaXMuX2N1ckFtb051bSA9PSAwKSB7XHJcbiAgICAgICAgICAgIHRoaXMucmVsb2FkKClcclxuICAgICAgICB9XHJcbiAgICB9LFxyXG4gICAgcmVkdWNlQW1vKCkge1xyXG4gICAgICAgIHZhciBhID0gdGhpcy5fY3VyQW1vTnVtIC0gMVxyXG4gICAgICAgIGlmIChhIDwgMCkge1xyXG4gICAgICAgICAgICB0aGlzLl9jdXJBbW9OdW0gPSAwXHJcbiAgICAgICAgICAgIHRoaXMudXBkYXRlQW1vU2hvdygpXHJcbiAgICAgICAgICAgIHJldHVybiBmYWxzZVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIHRoaXMuX2N1ckFtb051bSA9IGFcclxuICAgICAgICAgICAgdGhpcy51cGRhdGVBbW9TaG93KClcclxuICAgICAgICAgICAgcmV0dXJuIHRydWVcclxuICAgICAgICB9XHJcbiAgICB9LFxyXG4gICAgcmVsb2FkKCkge1xyXG4gICAgICAgIGlmICghdGhpcy5faGF2ZUd1bikgcmV0dXJuXHJcbiAgICAgICAgaWYgKHRoaXMuX3JlbG9hZEZsYWcpIHJldHVybjtcclxuICAgICAgICBHYW1lQXBwLnVpTWFuYWdlci5pc0luTWFwU2lnaHQodGhpcy5ub2RlKSAmJiBHYW1lQXBwLmF1ZGlvTWFuYWdlci5wbGF5RWZmZWN0KCdyZWxvYWQnLCAwLjYpXHJcbiAgICAgICAgdGhpcy5ndW5BbmltLnNldEFuaW1hdGlvbigwLCAncmVsb2FkXycgKyB0aGlzLmd1bkRhdGEuc2tpbm5hbWUsIGZhbHNlKVxyXG4gICAgICAgIHRoaXMuX3JlbG9hZFRpbWVyID0gdGhpcy5fcmVsb2FkSW50ZXJ2YWxcclxuICAgICAgICB0aGlzLl9yZWxvYWRGbGFnID0gdHJ1ZVxyXG4gICAgfSxcclxuICAgIHJlbG9hZEFtbygpIHtcclxuICAgICAgICB0aGlzLl9jdXJBbW9OdW0gPSB0aGlzLl9tYXhBbW9OdW1cclxuICAgICAgICB0aGlzLnVwZGF0ZUFtb1Nob3coKVxyXG4gICAgfSxcclxuICAgIHVwZGF0ZUFtb1Nob3coKSB7XHJcbiAgICAgICAgdGhpcy5hbW9CYXIucHJvZ3Jlc3MgPSB0aGlzLl9jdXJBbW9OdW0gLyB0aGlzLl9tYXhBbW9OdW1cclxuICAgIH0sXHJcbiAgICB1cGRhdGVIcFNob3coKSB7XHJcbiAgICAgICAgdGhpcy5ocEJhci5wcm9ncmVzcyA9IHRoaXMuX2N1ckhwIC8gdGhpcy5fbWF4SHBcclxuICAgIH0sXHJcbiAgICBlcXVpcFdlYXBvbihfa2luZCkge1xyXG4gICAgICAgIEdhbWVBcHAudWlNYW5hZ2VyLmlzSW5NYXBTaWdodCh0aGlzLm5vZGUpICYmIEdhbWVBcHAuYXVkaW9NYW5hZ2VyLnBsYXlFZmZlY3QoJ3BpY2tfaXRlbScsIDAuNilcclxuICAgICAgICB0aGlzLmd1bkRhdGEgPSBHYW1lQXBwLmRhdGFNYW5hZ2VyLmpzb25EYXRhLldlYXBvbkRhdGFbX2tpbmRdXHJcbiAgICAgICAgdGhpcy5fc2hvb3RJbnRlcnZhbCA9IHRoaXMuZ3VuRGF0YS5zaG9vdGRlbGF5XHJcbiAgICAgICAgdGhpcy5fcmVsb2FkSW50ZXJ2YWwgPSB0aGlzLmd1bkRhdGEucmVsb2FkZGVsYXlcclxuICAgICAgICB0aGlzLl9tYXhBbW9OdW0gPSB0aGlzLmd1bkRhdGEuY2xpcG51bVxyXG4gICAgICAgIHRoaXMucmVsb2FkQW1vKClcclxuICAgICAgICB0aGlzLmd1bk5vZGUuYWN0aXZlID0gdHJ1ZVxyXG4gICAgICAgIGlmIChfa2luZCA8IDMpIHtcclxuICAgICAgICAgICAgdGhpcy5ndW5BbmltLnNrZWxldG9uRGF0YSA9IEdhbWVBcHAudWlNYW5hZ2VyLmd1blNraW5EYXRhR3JvdXBbMF1cclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICB0aGlzLmd1bkFuaW0uc2tlbGV0b25EYXRhID0gR2FtZUFwcC51aU1hbmFnZXIuZ3VuU2tpbkRhdGFHcm91cFsxXVxyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLmd1bkFuaW0uc2V0U2tpbih0aGlzLmd1bkRhdGEuc2tpbm5hbWUpXHJcbiAgICAgICAgdGhpcy5faGF2ZUd1biA9IHRydWVcclxuICAgICAgICB0aGlzLnNldEd1bkRpcih0aGlzLm1vdmVEaXIpXHJcbiAgICAgICAgLy8gdGhpcy5ndW5BbmltLnNldEFuaW1hdGlvbigwLCAnYXR0YWNrXycgKyB0aGlzLmd1bkRhdGEuc2tpbm5hbWUsIGZhbHNlKVxyXG4gICAgfSxcclxuICAgIGdldEl0ZW0oKSB7XHJcblxyXG4gICAgfSxcclxuICAgIG9uQmVnaW5Db250YWN0KGNvbnRhY3QsIHNlbGYsIG90aGVyKSB7XHJcbiAgICAgICAgaWYgKHRoaXMuX2lzRGllKSByZXR1cm5cclxuICAgICAgICBpZiAoc2VsZi50YWcgPT0gVGFncy5lbXB0eSkgcmV0dXJuO1xyXG4gICAgICAgIGlmIChvdGhlci50YWcgPT0gVGFncy5pdGVtKSB7XHJcbiAgICAgICAgICAgIHZhciBncm91bmRJdGVtID0gb3RoZXIubm9kZS5nZXRDb21wb25lbnQoJ0dyb3VuZEl0ZW0nKVxyXG4gICAgICAgICAgICBpZiAoZ3JvdW5kSXRlbS5pdGVtVHlwZS5fdHlwZSA9PSBJdGVtVHlwZS53ZWFwb24pIHtcclxuICAgICAgICAgICAgICAgIHZhciBfa2luZCA9IGdyb3VuZEl0ZW0uaXRlbVR5cGUuX2tpbmRcclxuICAgICAgICAgICAgICAgIGlmICghdGhpcy5faGF2ZUd1bikge1xyXG4gICAgICAgICAgICAgICAgICAgIFRvb2xzLnJlbW92ZUFycmF5KEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5hbGxHdW5BcnIsIG90aGVyLm5vZGUpXHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5lcXVpcFdlYXBvbihfa2luZClcclxuICAgICAgICAgICAgICAgICAgICBvdGhlci5ub2RlLmRlc3Ryb3koKVxyXG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICAvLyBsZXQgX3BhcmFtID0ge1xyXG4gICAgICAgICAgICAgICAgICAgIC8vICAgICBfdHlwZTogSXRlbVR5cGUud2VhcG9uLFxyXG4gICAgICAgICAgICAgICAgICAgIC8vICAgICBfa2luZDogR2FtZUFwcC5kYXRhTWFuYWdlci5qc29uRGF0YS5XZWFwb25EYXRhLmluZGV4T2YodGhpcy5ndW5EYXRhKVxyXG4gICAgICAgICAgICAgICAgICAgIC8vIH1cclxuICAgICAgICAgICAgICAgICAgICAvLyBncm91bmRJdGVtLmluaXQoX3BhcmFtKVxyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgLy8gdGhpcy5lcXVpcFdlYXBvbihfa2luZClcclxuICAgICAgICAgICAgfSBlbHNlIGlmIChncm91bmRJdGVtLml0ZW1UeXBlLl90eXBlID09IEl0ZW1UeXBlLml0ZW0pIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuZ2V0SXRlbSgpXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9IGVsc2UgaWYgKG90aGVyLnRhZyA9PSBUYWdzLmJ1bGxldCkge1xyXG4gICAgICAgICAgICBpZiAoIUdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5pc0luR2FtZSkgcmV0dXJuO1xyXG4gICAgICAgICAgICB2YXIgYkMgPSBvdGhlci5ub2RlLmdldENvbXBvbmVudCgnQnVsbGV0JylcclxuICAgICAgICAgICAgaWYgKGJDLl9iZWxvbmdUYWcgPT0gc2VsZi50YWcpIHJldHVyblxyXG4gICAgICAgICAgICBpZiAob3RoZXIubm9kZSA9PSB0aGlzLmxhc3RIaXRCdWxsZXQpIHJldHVybjtcclxuICAgICAgICAgICAgdGhpcy5sYXN0SGl0QnVsbGV0ID0gb3RoZXIubm9kZVxyXG4gICAgICAgICAgICB0aGlzLmJlRGFtYWdlKGJDLl9wb3dlciwgYkMuX2JlbG9uZ1RhZywgYkMuX2JlbG9uZ05hbWUsIGJDLl9pc0NyaXQsIGJDLmd1bkRhdGEud2VhcG9uaWQpXHJcbiAgICAgICAgfSBlbHNlIGlmIChvdGhlci50YWcgPT0gVGFncy5jb2xsaWRlcikge1xyXG4gICAgICAgICAgICB0aGlzLl9pc0Jsb2NrID0gdHJ1ZVxyXG4gICAgICAgICAgICB0aGlzLm1vdmVEaXIgJiYgdGhpcy5tb3ZlRGlyLnJvdGF0ZVNlbGYoY2MubWlzYy5kZWdyZWVzVG9SYWRpYW5zKFRvb2xzLnJhbmRvbU51bSg5MCwgMTgwKSkpXHJcbiAgICAgICAgICAgIHRoaXMuc2NoZWR1bGVPbmNlKCgpID0+IHtcclxuICAgICAgICAgICAgICAgIHRoaXMuX2lzQmxvY2sgPSBmYWxzZVxyXG4gICAgICAgICAgICB9LCAwLjUpXHJcbiAgICAgICAgfSBlbHNlIGlmIChvdGhlci50YWcgPT0gVGFncy5ib29tKSB7XHJcbiAgICAgICAgICAgIHRoaXMuYmVEYW1hZ2UoOTk5LCAtMilcclxuICAgICAgICB9XHJcbiAgICB9LFxyXG4gICAgcmVkdWNlSHAoX251bSkge1xyXG4gICAgICAgIHZhciBhID0gdGhpcy5fY3VySHAgLSBfbnVtXHJcbiAgICAgICAgaWYgKGEgPD0gMCkge1xyXG4gICAgICAgICAgICB0aGlzLl9jdXJIcCA9IDBcclxuICAgICAgICAgICAgdGhpcy51cGRhdGVIcFNob3coKVxyXG4gICAgICAgICAgICByZXR1cm4gZmFsc2VcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICB0aGlzLl9jdXJIcCA9IGFcclxuICAgICAgICAgICAgdGhpcy51cGRhdGVIcFNob3coKVxyXG4gICAgICAgICAgICByZXR1cm4gdHJ1ZVxyXG4gICAgICAgIH1cclxuICAgIH0sXHJcbiAgICBiZURhbWFnZShfcG93ZXIsIF9iZWxvbmdJbmRleCwgX2JlbG9uZ05hbWUsIF9pc0NyaXQsIF93ZWFwb25pZCkge1xyXG4gICAgICAgIEdhbWVBcHAudWlNYW5hZ2VyLmlzSW5NYXBTaWdodCh0aGlzLm5vZGUpICYmIEdhbWVBcHAudWlNYW5hZ2VyLnNob3dHYW1lT2JqZWN0KFwiSW5mb0xhYmVsXCIsIChub2RlKSA9PiB7XHJcbiAgICAgICAgICAgIHZhciBvcmlnaW5Qb3MgPSBub2RlLnBhcmVudC5jb252ZXJ0VG9Ob2RlU3BhY2VBUih0aGlzLm5vZGUuY29udmVydFRvV29ybGRTcGFjZUFSKGNjLnYyKDAuNSwgMC41KSkpXHJcbiAgICAgICAgICAgIG5vZGUuc2V0UG9zaXRpb24ob3JpZ2luUG9zKVxyXG4gICAgICAgICAgICB2YXIgX2lzRGVmID0gTWF0aC5jZWlsKF9wb3dlciAqIHRoaXMuX2N1ckRlZikgKyBNYXRoLmNlaWwoX3Bvd2VyICogdGhpcy5lcXVpcEl0ZW1BdHRyW0VxdWlwVHlwZS5kZWZdKVxyXG4gICAgICAgICAgICBfcG93ZXIgLT0gX2lzRGVmXHJcbiAgICAgICAgICAgIHZhciBzdHIgPSBcIjxjb2xvcj1yZWQ+LVwiICsgX3Bvd2VyICsgXCI8L2NvbG9yPlwiXHJcbiAgICAgICAgICAgIGlmIChfaXNDcml0KSB7XHJcbiAgICAgICAgICAgICAgICBzdHIgPSBcIjxjb2xvcj1yZWQ+Q1JJVCAtXCIgKyBfcG93ZXIgKyBcIjwvY29sb3I+XCJcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBpZiAoX2lzRGVmKSB7XHJcbiAgICAgICAgICAgICAgICBzdHIgKz0gXCI8Y29sb3I9IzBmZmZmZj4gREVGIC1cIiArIF9pc0RlZiArIFwiPC9jb2xvcj5cIlxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIG5vZGUuZ2V0Q29tcG9uZW50KGNjLlJpY2hUZXh0KS5zdHJpbmcgPSBcIjxiPlwiICsgc3RyICsgXCI8L2I+XCJcclxuXHJcbiAgICAgICAgICAgIGxldCBkZXNQb3MgPSBjYy52MihUb29scy5yYW5kb21OdW0oNjAsIDEwMCksIFRvb2xzLnJhbmRvbU51bSg2MCwgMTAwKSlcclxuICAgICAgICAgICAgbGV0IGJlemllciA9IFtvcmlnaW5Qb3MsIGNjLnYyKG9yaWdpblBvcy54ICsgZGVzUG9zLnggLSAyMCwgb3JpZ2luUG9zLnkgKyBkZXNQb3MueSArIDIwKSwgb3JpZ2luUG9zLmFkZChkZXNQb3MpXTtcclxuICAgICAgICAgICAgbGV0IHNlcSA9IGNjLnNlcXVlbmNlKGNjLnNwYXduKGNjLmZhZGVJbigwLjIpLCBjYy5zY2FsZVRvKDAuMywgMS41KSwgY2MuYmV6aWVyVG8oMC4zLCBiZXppZXIpKSwgY2MuZGVsYXlUaW1lKDAuNSksIGNjLmZhZGVPdXQoMC4zKSwgY2MuY2FsbEZ1bmMoKCkgPT4ge1xyXG4gICAgICAgICAgICAgICAgbm9kZS5kZXN0cm95KClcclxuICAgICAgICAgICAgfSkpXHJcbiAgICAgICAgICAgIG5vZGUucnVuQWN0aW9uKHNlcSlcclxuICAgICAgICB9LCB0aGlzLm5vZGUucGFyZW50LnBhcmVudClcclxuICAgICAgICAvLyBjb25zb2xlLmxvZyhHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEuYWxsUm9sZUFycilcclxuICAgICAgICBpZiAodGhpcy5yZWR1Y2VIcChfcG93ZXIpKSB7XHJcblxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIEdhbWVBcHAudWlNYW5hZ2VyLmlzSW5NYXBTaWdodCh0aGlzLm5vZGUpICYmIEdhbWVBcHAuYXVkaW9NYW5hZ2VyLnBsYXlFZmZlY3QoJ21hbGVEZWF0aCcsIDAuNSlcclxuICAgICAgICAgICAgdGhpcy5ub2RlLnBhcmVudCA9IEdhbWVBcHAudWlNYW5hZ2VyLmdldEdhbWUoXCJHYW1lTWFwXCIpLmdldENoaWxkQnlOYW1lKFwiRGVhZE9iamVjdE5vZGVcIilcclxuICAgICAgICAgICAgdGhpcy5fcGJjLmVuYWJsZWQgPSBmYWxzZVxyXG4gICAgICAgICAgICB0aGlzLl9pc0RpZSA9IHRydWVcclxuICAgICAgICAgICAgaWYgKF9iZWxvbmdJbmRleCA9PSAtMSkge1xyXG4gICAgICAgICAgICAgICAgR2FtZUFwcC51aU1hbmFnZXIuc2hvd1RvYXN0KHRoaXMudGhpc05hbWUgKyBcIiB3YXMgZWxpbWluYXRlZCBieSBwb2lzb24gZ2FzXCIpXHJcbiAgICAgICAgICAgIH0gZWxzZSBpZiAoX2JlbG9uZ0luZGV4ID09IC0yKSB7XHJcbiAgICAgICAgICAgICAgICBHYW1lQXBwLnVpTWFuYWdlci5zaG93VG9hc3QodGhpcy50aGlzTmFtZSArIFwiIHdhcyBlbGltaW5hdGVkIGJ5IGJvbWJpbmdcIilcclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIHZhciBraWxsTnVtID0gR2FtZUFwcC5kYXRhTWFuYWdlci5hZGRLaWxsTnVtKF9iZWxvbmdJbmRleCwgX2JlbG9uZ05hbWUpXHJcbiAgICAgICAgICAgICAgICBpZiAoX2JlbG9uZ05hbWUgPT0gR2FtZUFwcC5kYXRhTWFuYWdlci51c2VyRGF0YS5wbGF5ZXJOYW1lKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgX2JlbG9uZ05hbWUgPSBcIjxjb2xvcj0jMGZmZmZmPlwiICsgX2JlbG9uZ05hbWUgKyBcIjwvY29sb3I+XCJcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIGlmIChraWxsTnVtID4gMSkge1xyXG4gICAgICAgICAgICAgICAgICAgIHZhciBzb3VuZEluZGV4ID0ga2lsbE51bSA+IDUgPyA1IDoga2lsbE51bVxyXG4gICAgICAgICAgICAgICAgICAgIEdhbWVBcHAuYXVkaW9NYW5hZ2VyLnBsYXlFZmZlY3QoJ2tpbGwnICsgc291bmRJbmRleCwgMC41KVxyXG4gICAgICAgICAgICAgICAgICAgIEdhbWVBcHAudWlNYW5hZ2VyLnNob3dUb2FzdChfYmVsb25nTmFtZSwgbnVsbCwga2lsbE51bSlcclxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgR2FtZUFwcC51aU1hbmFnZXIuc2hvd1RvYXN0KF9iZWxvbmdOYW1lICsgXCIga2lsbGVkIFwiICsgdGhpcy50aGlzTmFtZSlcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIC8v5Lu75Yqh55u45YWzXHJcbiAgICAgICAgICAgICAgICBpZiAoX2JlbG9uZ0luZGV4ID09IDEpIHtcclxuICAgICAgICAgICAgICAgICAgICBjYy5sb2coXCLnjqnlrrbmnYDkurrkuoZcIilcclxuICAgICAgICAgICAgICAgICAgICBHYW1lQXBwLmRhdGFNYW5hZ2VyLmFkZEFjdGl2aXR5TnVtKDEsIDEpXHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKF93ZWFwb25pZCA9PSAxMTAyKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIEdhbWVBcHAuZGF0YU1hbmFnZXIuYWRkQWN0aXZpdHlOdW0oMCwgMSlcclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIGlmICh0aGlzLl9oYXZlR3VuKSB7XHJcbiAgICAgICAgICAgICAgICB2YXIgdGhlUGFyZW50QyA9IEdhbWVBcHAudWlNYW5hZ2VyLmdhbWVSb290LmNoaWxkcmVuWzBdLmdldENvbXBvbmVudChcIkdhbWVNYXBcIilcclxuICAgICAgICAgICAgICAgIEdhbWVBcHAudWlNYW5hZ2VyLnNob3dHYW1lT2JqZWN0KFwiR3JvdW5kSXRlbVwiLCAobm9kZSkgPT4ge1xyXG4gICAgICAgICAgICAgICAgICAgIGxldCBkZGQgPSB0aGVQYXJlbnRDLmFsbEd1bk5vZGUuY29udmVydFRvTm9kZVNwYWNlQVIodGhpcy5ub2RlLmNvbnZlcnRUb1dvcmxkU3BhY2VBUihjYy52MigwLCAwKSkpXHJcbiAgICAgICAgICAgICAgICAgICAgbm9kZS5wYXJlbnQgPSB0aGVQYXJlbnRDLmFsbEd1bk5vZGVcclxuICAgICAgICAgICAgICAgICAgICBub2RlLnNldFBvc2l0aW9uKGRkZClcclxuICAgICAgICAgICAgICAgICAgICBsZXQgX3BhcmFtID0ge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBfdHlwZTogSXRlbVR5cGUud2VhcG9uLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBfa2luZDogVG9vbHMuZ2V0SW5kZXgoR2FtZUFwcC5kYXRhTWFuYWdlci5qc29uRGF0YS5XZWFwb25EYXRhLCB0aGlzLmd1bkRhdGEpXHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgIC8vIGNvbnNvbGUubG9nKF9wYXJhbS5fa2luZClcclxuICAgICAgICAgICAgICAgICAgICBub2RlLmdldENvbXBvbmVudCgnR3JvdW5kSXRlbScpLmluaXQoX3BhcmFtKVxyXG4gICAgICAgICAgICAgICAgICAgIEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5hbGxHdW5BcnIucHVzaChub2RlKVxyXG4gICAgICAgICAgICAgICAgfSlcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB0aGlzLm5vZGUuc3RvcEFjdGlvbkJ5VGFnKDEpXHJcbiAgICAgICAgICAgIC8vIGZvciAodmFyIGkgaW4gR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmFsbFJvbGVBcnIpIHtcclxuICAgICAgICAgICAgLy8gICAgIGlmIChHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEuYWxsUm9sZUFycltpXS5za2luRGF0YS5za2luaWQgPT0gdGhpcy5za2luRGF0YS5za2luaWQpIHtcclxuICAgICAgICAgICAgLy8gICAgICAgICBHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEuYWxsUm9sZUFyci5zcGxpY2UoaSwgMSlcclxuICAgICAgICAgICAgLy8gICAgICAgICBicmVhaztcclxuICAgICAgICAgICAgLy8gICAgIH1cclxuICAgICAgICAgICAgLy8gfVxyXG4gICAgICAgICAgICB2YXIgYXJyID0gdGhpcy5fY2hvb3NlZFNraW5JZCA8IDIxID8gWydkZWFkJ10gOiBbJ2RlYWQyJ11cclxuICAgICAgICAgICAgdGhpcy5yb2xlQW5pbS5zZXRBbmltYXRpb24oMCwgYXJyWzBdLCBmYWxzZSlcclxuICAgICAgICAgICAgdGhpcy5ndW5Ob2RlLmFjdGl2ZSA9IGZhbHNlXHJcbiAgICAgICAgICAgIFRvb2xzLnJlbW92ZUFycmF5KEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5hbGxSb2xlQXJyLCB0aGlzLm5vZGUuZ2V0Q29tcG9uZW50KCdFbmVteScpKVxyXG4gICAgICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5lbWl0KEV2ZW50TmFtZXMuRVZFTlRfU0hPV19BTExST0xFTlVNX1VJKVxyXG4gICAgICAgIH1cclxuICAgIH0sXHJcblxyXG59KTtcclxuIl19