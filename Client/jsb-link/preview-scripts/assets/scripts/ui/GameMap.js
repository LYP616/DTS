
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/ui/GameMap.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'fc94bOW2txGwZfe6BFh7ITa', 'GameMap');
// scripts/ui/GameMap.js

"use strict";

var _properties;
cc.Class({
  "extends": cc.Component,
  properties: (_properties = {
    tiledMap: cc.TiledMap,
    objectPrefab: cc.Prefab,
    colliderPrefab: cc.Prefab,
    groundItemPrefab: cc.Prefab,
    allObjectNode: cc.Node,
    allColliderNode: cc.Node,
    allGunNode: cc.Node,
    otherGunPos: cc.Node,
    enemySpawnPosGroupNode: cc.Node,
    paratrooperNode: cc.Node,
    cloudNode: cc.Node,
    mapAtlas: cc.SpriteAtlas,
    _timer0: 0.1,
    _timer: 0.1,
    readyToSort: false,
    gasPanel: cc.Node,
    dropPanel: cc.Node,
    boomPanel: cc.Node,
    safeCircle: 10240,
    safePosition: cc.v2(0, 0),
    _gasState: 0
  }, _properties["safeCircle"] = 0, _properties._dropTime = 0, _properties._mipBoxGroup = [], _properties),
  onLoad: function onLoad() {
    GameApp.eventManager.on(EventNames.EVENT_UPDATE_GAS_SHOW, this.updateGasShow.bind(this));
    GameApp.eventManager.on(EventNames.EVENT_DROP_BOX, this.dropBox.bind(this));
    GameApp.eventManager.on(EventNames.EVENT_NOTYFY_BOX_DISMISS, this.notifyBoxDismiss.bind(this));
    GameApp.eventManager.on(EventNames.EVENT_DROP_BOOM, this.dropBoom.bind(this));
    this.initMapShow();
    // this.showCloud()
    // this.showPlayer()
    // this.showEnemy()
  },
  onDestroy: function onDestroy() {
    GameApp.eventManager.removeListener(EventNames.EVENT_UPDATE_GAS_SHOW);
    GameApp.eventManager.removeListener(EventNames.EVENT_DROP_BOX);
    GameApp.eventManager.removeListener(EventNames.EVENT_NOTYFY_BOX_DISMISS);
    GameApp.eventManager.removeListener(EventNames.EVENT_DROP_BOOM);
  },
  init: function init(_chooseType, _bili, _speedUpJump) {
    var _this = this;
    this.showCloud(_speedUpJump);
    this.showParatrooperPlayer(_chooseType, _bili);
    this.schedule(function () {
      _this.showParatrooperEnemy(_chooseType, Tools.randomNum(0, 100) / 100);
    }, 0.1, 29, 0.5);
    this.initGas();
  },
  update: function update(dt) {
    this.gasCountDown(dt);
    if (!this.readyToSort) return;
    this._timer -= dt;
    if (this._timer < 0) {
      this._timer = this._timer0;
      this.sortAll();
    }
  },
  initGas: function initGas() {
    this.gasPanel.children[1].width = this.gasPanel.children[1].height = 10240 * (300 / 204);
    // this.gasPanel.children[0].width = this.gasPanel.children[0].height = this.gasPanel.children[1].width / 0.98
    this.gasPanel.children[1].runAction(cc.sequence(cc.fadeTo(1, 200), cc.fadeTo(0.8, 255)).repeatForever());
  },
  updateGasShow: function updateGasShow(_state, event) {
    this._gasState = _state;
    this.safeCircle = 10240 * (event.safeCircle / 204);
    this.safePosition.x = 10240 * (event.safePosition.x / 204);
    this.safePosition.y = 10240 * (event.safePosition.y / 204);
    GameApp.dataManager.globalData.gasConfig = {
      safePosition: this.gasPanel.children[1].position,
      gasCircle: this.gasPanel.children[1].width
    };
  },
  gasCountDown: function gasCountDown(dt) {
    if (this.safeCircle < 0) {
      return;
    }
    if (this._gasState == 2) {
      // console.log(this.gasPanel.children[1].width)
      if (this.gasPanel.children[1].width <= this.safeCircle) {
        this.gasPanel.children[1].width = this.gasPanel.children[1].height = this.safeCircle;
        // this.gasPanel.children[0].width = this.gasPanel.children[0].height = this.safeCircle / 0.98
        if (this.safeCircle <= 0) {
          this.safeCircle -= 50; //为了变成负数
          return;
        }
        return;
      }
      var delt = dt * (10 / 204 * 10240);
      this.gasPanel.children[1].width -= delt;
      this.gasPanel.children[1].height -= delt;
      // this.gasPanel.children[0].width -= delt
      // this.gasPanel.children[0].height -= delt
      GameApp.dataManager.globalData.gasConfig = {
        safePosition: this.gasPanel.children[1].position,
        gasCircle: this.gasPanel.children[1].width
      };
      if (this.safeCircle == 50) return;
      if (!Tools.isIntersect(this.gasPanel.children[1].position, this.gasPanel.children[1].width / 2, this.safePosition, this.safeCircle / 2)) {} else {
        if (Math.abs(this.gasPanel.children[1].width - this.safeCircle) > 0.01)
          //外圈和内圈圆心重合,半径相同
          {
            // k = y/x
            // y = kx
            // x^2+y^2 = 1
            // x^2 = 1/(k^2+1)
            var k = (this.gasPanel.children[1].y - this.safePosition.y) / (this.gasPanel.children[1].x - this.safePosition.x);
            var x_off = delt * parseFloat(Math.sqrt(1 / (k * k + 1)));

            // 通过mPoint_outer和mPoint_inner的x坐标来判断此时外圆圆心要移动的是该 + x_off（x轴偏移量）还是 -x_off
            this.gasPanel.children[1].x += 1 * (this.gasPanel.children[1].x < this.safePosition.x ? 1 : -1) * x_off;
            // 知道变化后的外圈圆心的x坐标，和直线方程来求对应的y坐标
            this.gasPanel.children[1].y = k * (this.gasPanel.children[1].x - this.safePosition.x) + this.safePosition.y;
            // // 通过mPoint_outer和mPoint_inner的x坐标来判断此时外圆圆心要移动的是该 + x_off（x轴偏移量）还是 -x_off
            // this.gasPanel.children[0].x += 1 * (this.gasPanel.children[1].x < this.safePosition.x ? 1 : -1) * x_off;
            // // 知道变化后的外圈圆心的x坐标，和直线方程来求对应的y坐标
            // this.gasPanel.children[0].y = k * (this.gasPanel.children[1].x - this.safePosition.x) + this.safePosition.y;

            GameApp.dataManager.globalData.gasConfig = {
              safePosition: this.gasPanel.children[1].position,
              gasCircle: this.gasPanel.children[1].width
            };
          }
      }
    }
  },
  dropBox: function dropBox(_thePos, _index) {
    var _this2 = this;
    _thePos = _thePos.div(204).mul(10240);
    GameApp.uiManager.showGameObject("DropBox", function (node) {
      _this2._mipBoxGroup.push(node);
      GameApp.dataManager.globalData.allBoxArr.push(node);
      node.setPosition(_thePos);
      node.getComponent("DropBox").init(Tools.getIndex(_this2._mipBoxGroup, node));
      GameApp.eventManager.emit(EventNames.EVENT_NOTIFY_ENEMY_MAPBOX);
    }, this.dropPanel);
  },
  notifyBoxDismiss: function notifyBoxDismiss(_index) {
    Tools.removeArray(GameApp.dataManager.globalData.allBoxArr, this._mipBoxGroup[parseInt(_index)]);
    this._mipBoxGroup[parseInt(_index)].destroy();
  },
  dropBoom: function dropBoom(_thePos, _theWidth) {
    _thePos = _thePos.div(204).mul(10240);
    _theWidth = 10240 * _theWidth / 204;
    var boomArr = [];
    for (var i = 0; i < 10; i++) {
      boomArr.push(Tools.pointOfRandom(_thePos, _theWidth / 2, 0));
    }
    this.dropItBoom(boomArr, 0);
  },
  dropItBoom: function dropItBoom(boomArr, _index) {
    var _this3 = this;
    if (_index >= boomArr.length) {
      GameApp.eventManager.emit(EventNames.EVENT_NOTYFY_BOOM_DISMISS);
      return;
    }
    var _delay = Tools.randomNum(0, 2, true);
    this.node.runAction(cc.sequence(cc.delayTime(_delay), cc.callFunc(function () {
      GameApp.uiManager.showGameObject("Boom", function (node) {
        // console.log(boomArr[_index])
        node.setPosition(boomArr[_index]);
        node.children[0].getComponent(sp.Skeleton).setAnimation(0, "animation", true);
        node.children[0].runAction(cc.sequence(cc.moveBy(1, cc.v2(0, -220)), cc.fadeOut(0)));
        node.children[1].runAction(cc.sequence(cc.delayTime(1), cc.callFunc(function () {
          GameApp.audioManager.playEffect('boom');
          var coli = node.getComponent(cc.PhysicsBoxCollider);
          coli.enabled = true;
          var theAnim = node.children[1].getComponent(sp.Skeleton);
          theAnim.setAnimation(0, "boom1", false);
          theAnim.setCompleteListener(function () {
            coli.enabled = false;
            node.destroy();
          });
        })));
      }, _this3.boomPanel);
      _this3.dropItBoom(boomArr, ++_index);
    })));
  },
  initMapShow: function initMapShow() {
    var _this4 = this;
    GameApp.dataManager.globalData.allRoleArr = [];
    GameApp.dataManager.globalData.allGunArr = [];
    // this.node.children[2].active = true
    var wallLayer = this.tiledMap.getLayer("wall");
    this.tiledMap.getObjectGroup("dynamic")._objects.forEach(function (element) {
      var obj = cc.instantiate(_this4.objectPrefab);
      obj.getComponent(cc.Sprite).spriteFrame = _this4.mapAtlas.getSpriteFrame(element.name.split('.')[0]);
      obj.parent = _this4.allColliderNode;
      var desPos = wallLayer.getPositionAt(_this4.getTilePos(cc.v2(element.x, element.y)));
      obj.setPosition(desPos);
      var ddd = _this4.allObjectNode.convertToNodeSpaceAR(obj.convertToWorldSpaceAR(cc.v2(0, 0)));
      obj.parent = _this4.allObjectNode;
      obj.setPosition(ddd);
    });
    this.tiledMap.getObjectGroup("collision")._objects.forEach(function (element) {
      var obj = cc.instantiate(_this4.colliderPrefab);
      var coli = obj.getComponent(cc.PhysicsBoxCollider);
      coli.size = cc.size(element.width, element.height);
      coli.offset = cc.v2(element.width / 2, -element.height / 2);
      coli.apply();
      _this4.allColliderNode.addChild(obj);
      obj.setPosition(cc.v2(element.x, element.y));
      coli.tag = Tags.collider;
    });
  },
  showParatrooperPlayer: function showParatrooperPlayer(_chooseType, _bili) {
    var _this5 = this;
    GameApp.uiManager.showGameObject('ParatrooperPlayer', function (node) {
      var pC = node.getComponent('ParatrooperPlayer');
      pC.init(_this5.enemySpawnPosGroupNode.children);
      GameApp.uiManager.getUI("GameUI").getComponent("GameUI").joystick.getComponent("Joystick").player = pC;
      var theX = 0;
      var theY = 0;
      if (_chooseType == 0) {
        theX = (_this5.enemySpawnPosGroupNode.children[3].x - _this5.enemySpawnPosGroupNode.children[0].x) * _bili - _this5.enemySpawnPosGroupNode.children[3].x;
        theY = (_this5.enemySpawnPosGroupNode.children[3].y - _this5.enemySpawnPosGroupNode.children[0].y) * _bili - _this5.enemySpawnPosGroupNode.children[3].y;
      } else {
        theX = (_this5.enemySpawnPosGroupNode.children[1].x - _this5.enemySpawnPosGroupNode.children[2].x) * _bili - _this5.enemySpawnPosGroupNode.children[1].x;
        theY = (_this5.enemySpawnPosGroupNode.children[1].y - _this5.enemySpawnPosGroupNode.children[2].y) * _bili - _this5.enemySpawnPosGroupNode.children[1].y;
      }
      node.setPosition(theX, theY);
    }, this.paratrooperNode);
  },
  showParatrooperEnemy: function showParatrooperEnemy(_chooseType, _bili) {
    var _this6 = this;
    GameApp.uiManager.showGameObject('ParatrooperEnemy', function (node) {
      node.getComponent('ParatrooperEnemy').init(_this6.enemySpawnPosGroupNode.children);
      var theX = 0;
      var theY = 0;
      if (_chooseType == 0) {
        theX = (_this6.enemySpawnPosGroupNode.children[3].x - _this6.enemySpawnPosGroupNode.children[0].x) * _bili - _this6.enemySpawnPosGroupNode.children[3].x;
        theY = (_this6.enemySpawnPosGroupNode.children[0].y - _this6.enemySpawnPosGroupNode.children[3].y) * _bili - _this6.enemySpawnPosGroupNode.children[0].y;
      } else {
        theX = (_this6.enemySpawnPosGroupNode.children[1].x - _this6.enemySpawnPosGroupNode.children[2].x) * _bili - _this6.enemySpawnPosGroupNode.children[1].x;
        theY = (_this6.enemySpawnPosGroupNode.children[1].y - _this6.enemySpawnPosGroupNode.children[2].y) * _bili - _this6.enemySpawnPosGroupNode.children[1].y;
      }
      node.setPosition(theX, theY);
      var desDir = cc.v2(0, 10).rotate(cc.misc.radiansToDegrees(Tools.randomNum(0, 360)));
      // var randTime = Tools.randomNum(2, 4)
      node.runAction(cc.repeatForever(cc.moveBy(0.1, desDir)));
    }, this.paratrooperNode);
  },
  showCloud: function showCloud(_speedUpJump) {
    var _this7 = this;
    var _jumpTime = 2;
    if (_speedUpJump) {
      _jumpTime = 1;
    }
    GameApp.uiManager.mapCamera.zoomRatio = 0.3;
    var each0_05 = 0.3 / (3.6 + _jumpTime * 3) / 100 * 5;
    var act = cc.sequence(cc.callFunc(function () {
      if (GameApp.uiManager.mapCamera.zoomRatio >= 0.8) {
        GameApp.uiManager.mapCamera.zoomRatio = 0.8;
        return;
      }
      GameApp.uiManager.mapCamera.zoomRatio += each0_05; //0.0015625
    }), cc.delayTime(0.05)).repeatForever();
    this.cloudNode.runAction(act);
    _jumpTime = _jumpTime ? _jumpTime : 2;
    this.cloudNode.runAction(cc.sequence(cc.callFunc(function () {
      _this7.cloudNode.children[0].active = true;
    }), cc.delayTime(0.3), cc.callFunc(function () {
      GameApp.audioManager.playEffect('skydivingBegin', null, 1);
      _this7.cloudNode.children[1].active = true;
    }), cc.delayTime(0.3), cc.callFunc(function () {
      _this7.cloudNode.children[2].active = true;
    }), cc.delayTime(0.3), cc.callFunc(function () {
      _this7.cloudNode.children[3].active = true;
    }), cc.delayTime(_jumpTime), cc.callFunc(function () {
      GameApp.audioManager.playEffect('skydivingWind', null, 2);
      _this7.cloudNode.children[0].active = false;
    }), cc.delayTime(0.3), cc.callFunc(function () {
      _this7.cloudNode.children[1].active = true;
    }), cc.delayTime(0.3), cc.callFunc(function () {
      _this7.cloudNode.children[2].active = true;
    }), cc.delayTime(0.3), cc.callFunc(function () {
      _this7.cloudNode.children[3].active = true;
    }), cc.delayTime(_jumpTime), cc.callFunc(function () {
      _this7.cloudNode.children[0].active = false;
    }), cc.delayTime(0.3), cc.callFunc(function () {
      _this7.cloudNode.children[1].active = false;
    }), cc.delayTime(0.3), cc.callFunc(function () {
      _this7.cloudNode.children[2].active = true;
    }), cc.delayTime(0.3), cc.callFunc(function () {
      _this7.cloudNode.children[3].active = true;
    }), cc.delayTime(_jumpTime), cc.callFunc(function () {
      _this7.cloudNode.children[0].active = false;
    }), cc.delayTime(0.3), cc.callFunc(function () {
      _this7.cloudNode.children[1].active = false;
    }), cc.delayTime(0.3), cc.callFunc(function () {
      _this7.cloudNode.children[2].active = false;
    }), cc.delayTime(0.3), cc.callFunc(function () {
      _this7.cloudNode.children[3].active = true;
    }), cc.delayTime(_jumpTime), cc.callFunc(function () {
      // console.log(GameApp.uiManager.mapCamera.zoomRatio)
      _this7.gameBegin(_speedUpJump);
    })));
  },
  gameBegin: function gameBegin(_speedUpJump) {
    var _this8 = this;
    GameApp.dataManager.globalData.isInGame = true;
    this.cloudNode.destroy();
    GameApp.uiManager.mapCamera.zoomRatio = 0.8;
    GameApp.audioManager.playEffect('skydivingToGround', null, 1);
    GameApp.eventManager.emit(EventNames.EVENT_GAME_BEGIN);
    var landUpPos = this.paratrooperNode.children[0].position;
    this.paratrooperNode.destroyAllChildren();
    this.showGun();
    this.showPlayer(landUpPos);
    if (_speedUpJump) {
      this.node.runAction(cc.sequence(cc.delayTime(5), cc.callFunc(function () {
        _this8.showEnemy();
      })));
    } else {
      this.showEnemy();
    }
  },
  showGun: function showGun() {
    var _this9 = this;
    var wallLayer = this.tiledMap.getLayer("wall");
    this.tiledMap.getObjectGroup("grass")._objects.forEach(function (element) {
      // var element = this.tiledMap.getObjectGroup("gun")._objects[0]
      var obj = cc.instantiate(_this9.groundItemPrefab);
      obj.parent = _this9.allColliderNode;
      var desPos = wallLayer.getPositionAt(_this9.getTilePos(cc.v2(element.x, element.y)));
      obj.setPosition(desPos);
      var ddd = _this9.allGunNode.convertToNodeSpaceAR(obj.convertToWorldSpaceAR(cc.v2(0, 0)));
      obj.parent = _this9.allGunNode;
      obj.setPosition(ddd);
      var _param = {
        _type: ItemType.weapon,
        _kind: Tools.randomNum(0, 5)
      };
      obj.getComponent('GroundItem').init(_param);
      GameApp.dataManager.globalData.allGunArr.push(obj);
    });
    this.otherGunPos.children.forEach(function (posNode) {
      var obj = cc.instantiate(_this9.groundItemPrefab);
      var ddd = _this9.allGunNode.convertToNodeSpaceAR(posNode.convertToWorldSpaceAR(cc.v2(0, 0)));
      obj.parent = _this9.allGunNode;
      obj.setPosition(ddd);
      var _param = {
        _type: ItemType.weapon,
        _kind: Tools.randomNum(0, 5)
      };
      obj.getComponent('GroundItem').init(_param);
      GameApp.dataManager.globalData.allGunArr.push(obj);
    });
  },
  //将像素坐标转化为瓦片坐标，posInPixel：目标节点的position
  getTilePos: function getTilePos(posInPixel) {
    var mapSize = this.tiledMap.node.getContentSize();
    var tileSize = this.tiledMap.getTileSize();
    var x = Math.floor(posInPixel.x / tileSize.width);
    var y = Math.floor((mapSize.height - posInPixel.y) / tileSize.height);
    return cc.v2(x, y);
  },
  showPlayer: function showPlayer(landUpPos) {
    GameApp.uiManager.showGameObject('Player', function (node) {
      // GameApp.dataManager.globalData.allRoleArr.push(node)
      node.setPosition(landUpPos);
      var c = node.getComponent("Player");
      GameApp.uiManager.getUI("GameUI").getComponent("GameUI").joystick.getComponent("Joystick").player = c;
      c.init();
      GameApp.dataManager.globalData.allRoleArr.push(c);
      // this.readyToSort = true
    }, this.allObjectNode);
  },
  showEnemy: function showEnemy() {
    var _this10 = this;
    var tempPosArr = [];
    var standardArr = this.enemySpawnPosGroupNode.children;
    // var xRangeArr = []
    // var eachSpaceX = (standardArr[1].x - standardArr[0].x) / 6
    // for (let i = 0; i < 7; i++) {
    //     xRangeArr.push(standardArr[0].x + eachSpaceX * i)
    // }
    // var yRangeArr = []
    // var eachSpaceY = (standardArr[2].y - standardArr[0].y) / 5
    // for (let i = 0; i < 6; i++) {
    //     yRangeArr.push(standardArr[0].y + eachSpaceY * i)
    // }
    // for (let i = 0; i < xRangeArr.length; i++) {
    //     for (let j = 0; j < yRangeArr.length; j++) {
    //         tempPosArr.push(cc.v2(xRangeArr[i], yRangeArr[j]))
    //     }
    // }
    for (var _i = 0; _i < 30; _i++) {
      tempPosArr.push(cc.v2(Tools.randomNum(standardArr[0].x, standardArr[1].x), Tools.randomNum(standardArr[2].y, standardArr[0].y)));
    }
    // tempPosArr = Tools.getRandomAmountElementUnRepeat(tempPosArr, 30)
    var tagNum = Tags.enemy;
    for (var i = 0; i < tempPosArr.length; i++) {
      if (i + 1 == GameApp.dataManager.userData.choosedSkinId) {
        continue;
      }
      GameApp.uiManager.showGameObject('Enemy', function (node) {
        // GameApp.dataManager.globalData.allRoleArr.push(node)
        node.getComponent(cc.PhysicsBoxCollider).tag = tagNum++;
        node.setPosition(tempPosArr[i]);
        var c = node.getComponent("Enemy");
        c.init(i + 1, GameApp.dataManager.jsonData.RobotName[i]);
        GameApp.dataManager.globalData.inGameKillNum.push({
          _killNum: 0,
          _belongName: GameApp.dataManager.jsonData.RobotName[i]
        });
        GameApp.dataManager.globalData.allRoleArr.push(c);
        _this10.readyToSort = true;
      }, this.allObjectNode);
    }
    GameApp.eventManager.emit(EventNames.EVENT_SHOW_ALLROLENUM_UI);
    GameApp.eventManager.emit(EventNames.EVENT_UPDATE_RANK_SHOW);
  },
  sortAll: function sortAll() {
    var cloneObjArr = this.allObjectNode.children.concat();
    var tempDict = [];
    var tempIndex = [];
    for (var i in cloneObjArr) {
      if (GameApp.uiManager.isInMapSight(cloneObjArr[i])) {
        tempDict.push({
          y: cloneObjArr[i].y,
          index: i
        });
        tempIndex.push(i);
      }
    }
    tempDict.sort(function (a, b) {
      return b.y - a.y;
    });
    for (var _i2 in tempDict) {
      cloneObjArr[tempDict[_i2].index].setSiblingIndex(tempDict[_i2]);
    }
    // console.log(tempDict)
    // console.log(this.allObjectNode.children)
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcdWlcXEdhbWVNYXAuanMiXSwibmFtZXMiOlsiY2MiLCJDbGFzcyIsIkNvbXBvbmVudCIsInByb3BlcnRpZXMiLCJfcHJvcGVydGllcyIsInRpbGVkTWFwIiwiVGlsZWRNYXAiLCJvYmplY3RQcmVmYWIiLCJQcmVmYWIiLCJjb2xsaWRlclByZWZhYiIsImdyb3VuZEl0ZW1QcmVmYWIiLCJhbGxPYmplY3ROb2RlIiwiTm9kZSIsImFsbENvbGxpZGVyTm9kZSIsImFsbEd1bk5vZGUiLCJvdGhlckd1blBvcyIsImVuZW15U3Bhd25Qb3NHcm91cE5vZGUiLCJwYXJhdHJvb3Blck5vZGUiLCJjbG91ZE5vZGUiLCJtYXBBdGxhcyIsIlNwcml0ZUF0bGFzIiwiX3RpbWVyMCIsIl90aW1lciIsInJlYWR5VG9Tb3J0IiwiZ2FzUGFuZWwiLCJkcm9wUGFuZWwiLCJib29tUGFuZWwiLCJzYWZlQ2lyY2xlIiwic2FmZVBvc2l0aW9uIiwidjIiLCJfZ2FzU3RhdGUiLCJfZHJvcFRpbWUiLCJfbWlwQm94R3JvdXAiLCJvbkxvYWQiLCJHYW1lQXBwIiwiZXZlbnRNYW5hZ2VyIiwib24iLCJFdmVudE5hbWVzIiwiRVZFTlRfVVBEQVRFX0dBU19TSE9XIiwidXBkYXRlR2FzU2hvdyIsImJpbmQiLCJFVkVOVF9EUk9QX0JPWCIsImRyb3BCb3giLCJFVkVOVF9OT1RZRllfQk9YX0RJU01JU1MiLCJub3RpZnlCb3hEaXNtaXNzIiwiRVZFTlRfRFJPUF9CT09NIiwiZHJvcEJvb20iLCJpbml0TWFwU2hvdyIsIm9uRGVzdHJveSIsInJlbW92ZUxpc3RlbmVyIiwiaW5pdCIsIl9jaG9vc2VUeXBlIiwiX2JpbGkiLCJfc3BlZWRVcEp1bXAiLCJfdGhpcyIsInNob3dDbG91ZCIsInNob3dQYXJhdHJvb3BlclBsYXllciIsInNjaGVkdWxlIiwic2hvd1BhcmF0cm9vcGVyRW5lbXkiLCJUb29scyIsInJhbmRvbU51bSIsImluaXRHYXMiLCJ1cGRhdGUiLCJkdCIsImdhc0NvdW50RG93biIsInNvcnRBbGwiLCJjaGlsZHJlbiIsIndpZHRoIiwiaGVpZ2h0IiwicnVuQWN0aW9uIiwic2VxdWVuY2UiLCJmYWRlVG8iLCJyZXBlYXRGb3JldmVyIiwiX3N0YXRlIiwiZXZlbnQiLCJ4IiwieSIsImRhdGFNYW5hZ2VyIiwiZ2xvYmFsRGF0YSIsImdhc0NvbmZpZyIsInBvc2l0aW9uIiwiZ2FzQ2lyY2xlIiwiZGVsdCIsImlzSW50ZXJzZWN0IiwiTWF0aCIsImFicyIsImsiLCJ4X29mZiIsInBhcnNlRmxvYXQiLCJzcXJ0IiwiX3RoZVBvcyIsIl9pbmRleCIsIl90aGlzMiIsImRpdiIsIm11bCIsInVpTWFuYWdlciIsInNob3dHYW1lT2JqZWN0Iiwibm9kZSIsInB1c2giLCJhbGxCb3hBcnIiLCJzZXRQb3NpdGlvbiIsImdldENvbXBvbmVudCIsImdldEluZGV4IiwiZW1pdCIsIkVWRU5UX05PVElGWV9FTkVNWV9NQVBCT1giLCJyZW1vdmVBcnJheSIsInBhcnNlSW50IiwiZGVzdHJveSIsIl90aGVXaWR0aCIsImJvb21BcnIiLCJpIiwicG9pbnRPZlJhbmRvbSIsImRyb3BJdEJvb20iLCJfdGhpczMiLCJsZW5ndGgiLCJFVkVOVF9OT1RZRllfQk9PTV9ESVNNSVNTIiwiX2RlbGF5IiwiZGVsYXlUaW1lIiwiY2FsbEZ1bmMiLCJzcCIsIlNrZWxldG9uIiwic2V0QW5pbWF0aW9uIiwibW92ZUJ5IiwiZmFkZU91dCIsImF1ZGlvTWFuYWdlciIsInBsYXlFZmZlY3QiLCJjb2xpIiwiUGh5c2ljc0JveENvbGxpZGVyIiwiZW5hYmxlZCIsInRoZUFuaW0iLCJzZXRDb21wbGV0ZUxpc3RlbmVyIiwiX3RoaXM0IiwiYWxsUm9sZUFyciIsImFsbEd1bkFyciIsIndhbGxMYXllciIsImdldExheWVyIiwiZ2V0T2JqZWN0R3JvdXAiLCJfb2JqZWN0cyIsImZvckVhY2giLCJlbGVtZW50Iiwib2JqIiwiaW5zdGFudGlhdGUiLCJTcHJpdGUiLCJzcHJpdGVGcmFtZSIsImdldFNwcml0ZUZyYW1lIiwibmFtZSIsInNwbGl0IiwicGFyZW50IiwiZGVzUG9zIiwiZ2V0UG9zaXRpb25BdCIsImdldFRpbGVQb3MiLCJkZGQiLCJjb252ZXJ0VG9Ob2RlU3BhY2VBUiIsImNvbnZlcnRUb1dvcmxkU3BhY2VBUiIsInNpemUiLCJvZmZzZXQiLCJhcHBseSIsImFkZENoaWxkIiwidGFnIiwiVGFncyIsImNvbGxpZGVyIiwiX3RoaXM1IiwicEMiLCJnZXRVSSIsImpveXN0aWNrIiwicGxheWVyIiwidGhlWCIsInRoZVkiLCJfdGhpczYiLCJkZXNEaXIiLCJyb3RhdGUiLCJtaXNjIiwicmFkaWFuc1RvRGVncmVlcyIsIl90aGlzNyIsIl9qdW1wVGltZSIsIm1hcENhbWVyYSIsInpvb21SYXRpbyIsImVhY2gwXzA1IiwiYWN0IiwiYWN0aXZlIiwiZ2FtZUJlZ2luIiwiX3RoaXM4IiwiaXNJbkdhbWUiLCJFVkVOVF9HQU1FX0JFR0lOIiwibGFuZFVwUG9zIiwiZGVzdHJveUFsbENoaWxkcmVuIiwic2hvd0d1biIsInNob3dQbGF5ZXIiLCJzaG93RW5lbXkiLCJfdGhpczkiLCJfcGFyYW0iLCJfdHlwZSIsIkl0ZW1UeXBlIiwid2VhcG9uIiwiX2tpbmQiLCJwb3NOb2RlIiwicG9zSW5QaXhlbCIsIm1hcFNpemUiLCJnZXRDb250ZW50U2l6ZSIsInRpbGVTaXplIiwiZ2V0VGlsZVNpemUiLCJmbG9vciIsImMiLCJfdGhpczEwIiwidGVtcFBvc0FyciIsInN0YW5kYXJkQXJyIiwidGFnTnVtIiwiZW5lbXkiLCJ1c2VyRGF0YSIsImNob29zZWRTa2luSWQiLCJqc29uRGF0YSIsIlJvYm90TmFtZSIsImluR2FtZUtpbGxOdW0iLCJfa2lsbE51bSIsIl9iZWxvbmdOYW1lIiwiRVZFTlRfU0hPV19BTExST0xFTlVNX1VJIiwiRVZFTlRfVVBEQVRFX1JBTktfU0hPVyIsImNsb25lT2JqQXJyIiwiY29uY2F0IiwidGVtcERpY3QiLCJ0ZW1wSW5kZXgiLCJpc0luTWFwU2lnaHQiLCJpbmRleCIsInNvcnQiLCJhIiwiYiIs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SDtRQUNYLENBQUMsQ0FBQztRQUNGOEcsU0FBUyxDQUFDMUgsSUFBSSxDQUFDWSxDQUFDLENBQUM7TUFDckI7SUFDSjtJQUNBNkcsUUFBUSxDQUFDSSxJQUFJLENBQUMsVUFBQ0MsQ0FBQyxFQUFFQyxDQUFDO01BQUEsT0FBS0EsQ0FBQyxDQUFDckosQ0FBQyxHQUFHb0osQ0FBQyxDQUFDcEosQ0FBQztJQUFBLEVBQUM7SUFDbEMsS0FBSyxJQUFJa0MsR0FBQyxJQUFJNkcsUUFBUSxFQUFFO01BQ3BCRixXQUFXLENBQUNFLFFBQVEsQ0FBQzdHLEdBQUMsQ0FBQyxDQUFDZ0gsS0FBSyxDQUFDLENBQUNJLGVBQWUsQ0FBQ1AsUUFBUSxDQUFDN0csR0FBQyxDQUFDLENBQUM7SUFDL0Q7SUFDQTtJQUNBO0VBQ0o7QUFDSixDQUFDLENBQUMiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbIlxyXG5jYy5DbGFzcyh7XHJcbiAgICBleHRlbmRzOiBjYy5Db21wb25lbnQsXHJcblxyXG4gICAgcHJvcGVydGllczoge1xyXG4gICAgICAgIHRpbGVkTWFwOiBjYy5UaWxlZE1hcCxcclxuICAgICAgICBvYmplY3RQcmVmYWI6IGNjLlByZWZhYixcclxuICAgICAgICBjb2xsaWRlclByZWZhYjogY2MuUHJlZmFiLFxyXG4gICAgICAgIGdyb3VuZEl0ZW1QcmVmYWI6IGNjLlByZWZhYixcclxuXHJcbiAgICAgICAgYWxsT2JqZWN0Tm9kZTogY2MuTm9kZSxcclxuICAgICAgICBhbGxDb2xsaWRlck5vZGU6IGNjLk5vZGUsXHJcbiAgICAgICAgYWxsR3VuTm9kZTogY2MuTm9kZSxcclxuICAgICAgICBvdGhlckd1blBvczogY2MuTm9kZSxcclxuICAgICAgICBlbmVteVNwYXduUG9zR3JvdXBOb2RlOiBjYy5Ob2RlLFxyXG4gICAgICAgIHBhcmF0cm9vcGVyTm9kZTogY2MuTm9kZSxcclxuICAgICAgICBjbG91ZE5vZGU6IGNjLk5vZGUsXHJcblxyXG4gICAgICAgIG1hcEF0bGFzOiBjYy5TcHJpdGVBdGxhcyxcclxuXHJcbiAgICAgICAgX3RpbWVyMDogMC4xLFxyXG4gICAgICAgIF90aW1lcjogMC4xLFxyXG4gICAgICAgIHJlYWR5VG9Tb3J0OiBmYWxzZSxcclxuXHJcbiAgICAgICAgZ2FzUGFuZWw6IGNjLk5vZGUsXHJcbiAgICAgICAgZHJvcFBhbmVsOiBjYy5Ob2RlLFxyXG4gICAgICAgIGJvb21QYW5lbDogY2MuTm9kZSxcclxuICAgICAgICBzYWZlQ2lyY2xlOiAxMDI0MCxcclxuICAgICAgICBzYWZlUG9zaXRpb246IGNjLnYyKDAsIDApLFxyXG4gICAgICAgIF9nYXNTdGF0ZTogMCxcclxuICAgICAgICBzYWZlQ2lyY2xlOiAwLFxyXG4gICAgICAgIF9kcm9wVGltZTogMCxcclxuICAgICAgICBfbWlwQm94R3JvdXA6IFtdLFxyXG4gICAgfSxcclxuICAgIG9uTG9hZCgpIHtcclxuICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5vbihFdmVudE5hbWVzLkVWRU5UX1VQREFURV9HQVNfU0hPVywgdGhpcy51cGRhdGVHYXNTaG93LmJpbmQodGhpcykpXHJcbiAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIub24oRXZlbnROYW1lcy5FVkVOVF9EUk9QX0JPWCwgdGhpcy5kcm9wQm94LmJpbmQodGhpcykpXHJcbiAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIub24oRXZlbnROYW1lcy5FVkVOVF9OT1RZRllfQk9YX0RJU01JU1MsIHRoaXMubm90aWZ5Qm94RGlzbWlzcy5iaW5kKHRoaXMpKVxyXG4gICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLm9uKEV2ZW50TmFtZXMuRVZFTlRfRFJPUF9CT09NLCB0aGlzLmRyb3BCb29tLmJpbmQodGhpcykpXHJcblxyXG4gICAgICAgIHRoaXMuaW5pdE1hcFNob3coKVxyXG4gICAgICAgIC8vIHRoaXMuc2hvd0Nsb3VkKClcclxuICAgICAgICAvLyB0aGlzLnNob3dQbGF5ZXIoKVxyXG4gICAgICAgIC8vIHRoaXMuc2hvd0VuZW15KClcclxuICAgIH0sXHJcbiAgICBvbkRlc3Ryb3koKSB7XHJcbiAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIucmVtb3ZlTGlzdGVuZXIoRXZlbnROYW1lcy5FVkVOVF9VUERBVEVfR0FTX1NIT1cpXHJcbiAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIucmVtb3ZlTGlzdGVuZXIoRXZlbnROYW1lcy5FVkVOVF9EUk9QX0JPWClcclxuICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5yZW1vdmVMaXN0ZW5lcihFdmVudE5hbWVzLkVWRU5UX05PVFlGWV9CT1hfRElTTUlTUylcclxuICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5yZW1vdmVMaXN0ZW5lcihFdmVudE5hbWVzLkVWRU5UX0RST1BfQk9PTSlcclxuXHJcbiAgICB9LFxyXG4gICAgaW5pdChfY2hvb3NlVHlwZSwgX2JpbGksIF9zcGVlZFVwSnVtcCkge1xyXG4gICAgICAgIHRoaXMuc2hvd0Nsb3VkKF9zcGVlZFVwSnVtcClcclxuICAgICAgICB0aGlzLnNob3dQYXJhdHJvb3BlclBsYXllcihfY2hvb3NlVHlwZSwgX2JpbGkpXHJcbiAgICAgICAgdGhpcy5zY2hlZHVsZSgoKSA9PiB7XHJcbiAgICAgICAgICAgIHRoaXMuc2hvd1BhcmF0cm9vcGVyRW5lbXkoX2Nob29zZVR5cGUsIFRvb2xzLnJhbmRvbU51bSgwLCAxMDApIC8gMTAwKVxyXG4gICAgICAgIH0sIDAuMSwgMjksIDAuNSlcclxuICAgICAgICB0aGlzLmluaXRHYXMoKVxyXG4gICAgfSxcclxuICAgIHVwZGF0ZShkdCkge1xyXG4gICAgICAgIHRoaXMuZ2FzQ291bnREb3duKGR0KVxyXG4gICAgICAgIGlmICghdGhpcy5yZWFkeVRvU29ydCkgcmV0dXJuO1xyXG4gICAgICAgIHRoaXMuX3RpbWVyIC09IGR0XHJcbiAgICAgICAgaWYgKHRoaXMuX3RpbWVyIDwgMCkge1xyXG4gICAgICAgICAgICB0aGlzLl90aW1lciA9IHRoaXMuX3RpbWVyMFxyXG4gICAgICAgICAgICB0aGlzLnNvcnRBbGwoKVxyXG4gICAgICAgIH1cclxuICAgIH0sXHJcbiAgICBpbml0R2FzKCkge1xyXG4gICAgICAgIHRoaXMuZ2FzUGFuZWwuY2hpbGRyZW5bMV0ud2lkdGggPSB0aGlzLmdhc1BhbmVsLmNoaWxkcmVuWzFdLmhlaWdodCA9IDEwMjQwICogKDMwMCAvIDIwNClcclxuICAgICAgICAvLyB0aGlzLmdhc1BhbmVsLmNoaWxkcmVuWzBdLndpZHRoID0gdGhpcy5nYXNQYW5lbC5jaGlsZHJlblswXS5oZWlnaHQgPSB0aGlzLmdhc1BhbmVsLmNoaWxkcmVuWzFdLndpZHRoIC8gMC45OFxyXG4gICAgICAgIHRoaXMuZ2FzUGFuZWwuY2hpbGRyZW5bMV0ucnVuQWN0aW9uKGNjLnNlcXVlbmNlKGNjLmZhZGVUbygxLCAyMDApLCBjYy5mYWRlVG8oMC44LCAyNTUpKS5yZXBlYXRGb3JldmVyKCkpXHJcbiAgICB9LFxyXG4gICAgdXBkYXRlR2FzU2hvdyhfc3RhdGUsIGV2ZW50KSB7XHJcbiAgICAgICAgdGhpcy5fZ2FzU3RhdGUgPSBfc3RhdGVcclxuICAgICAgICB0aGlzLnNhZmVDaXJjbGUgPSAxMDI0MCAqIChldmVudC5zYWZlQ2lyY2xlIC8gMjA0KVxyXG4gICAgICAgIHRoaXMuc2FmZVBvc2l0aW9uLnggPSAxMDI0MCAqIChldmVudC5zYWZlUG9zaXRpb24ueCAvIDIwNClcclxuICAgICAgICB0aGlzLnNhZmVQb3NpdGlvbi55ID0gMTAyNDAgKiAoZXZlbnQuc2FmZVBvc2l0aW9uLnkgLyAyMDQpXHJcblxyXG4gICAgICAgIEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5nYXNDb25maWcgPSB7XHJcbiAgICAgICAgICAgIHNhZmVQb3NpdGlvbjogdGhpcy5nYXNQYW5lbC5jaGlsZHJlblsxXS5wb3NpdGlvbixcclxuICAgICAgICAgICAgZ2FzQ2lyY2xlOiB0aGlzLmdhc1BhbmVsLmNoaWxkcmVuWzFdLndpZHRoXHJcbiAgICAgICAgfVxyXG4gICAgfSxcclxuICAgIGdhc0NvdW50RG93bihkdCkge1xyXG4gICAgICAgIGlmICh0aGlzLnNhZmVDaXJjbGUgPCAwKSB7XHJcbiAgICAgICAgICAgIHJldHVyblxyXG4gICAgICAgIH1cclxuICAgICAgICBpZiAodGhpcy5fZ2FzU3RhdGUgPT0gMikge1xyXG4gICAgICAgICAgICAvLyBjb25zb2xlLmxvZyh0aGlzLmdhc1BhbmVsLmNoaWxkcmVuWzFdLndpZHRoKVxyXG4gICAgICAgICAgICBpZiAodGhpcy5nYXNQYW5lbC5jaGlsZHJlblsxXS53aWR0aCA8PSB0aGlzLnNhZmVDaXJjbGUpIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuZ2FzUGFuZWwuY2hpbGRyZW5bMV0ud2lkdGggPSB0aGlzLmdhc1BhbmVsLmNoaWxkcmVuWzFdLmhlaWdodCA9IHRoaXMuc2FmZUNpcmNsZVxyXG4gICAgICAgICAgICAgICAgLy8gdGhpcy5nYXNQYW5lbC5jaGlsZHJlblswXS53aWR0aCA9IHRoaXMuZ2FzUGFuZWwuY2hpbGRyZW5bMF0uaGVpZ2h0ID0gdGhpcy5zYWZlQ2lyY2xlIC8gMC45OFxyXG4gICAgICAgICAgICAgICAgaWYgKHRoaXMuc2FmZUNpcmNsZSA8PSAwKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5zYWZlQ2lyY2xlIC09IDUwLy/kuLrkuoblj5jmiJDotJ/mlbBcclxuICAgICAgICAgICAgICAgICAgICByZXR1cm5cclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIHJldHVyblxyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICBsZXQgZGVsdCA9IGR0ICogKCgxMCAvIDIwNCkgKiAxMDI0MClcclxuICAgICAgICAgICAgdGhpcy5nYXNQYW5lbC5jaGlsZHJlblsxXS53aWR0aCAtPSBkZWx0XHJcbiAgICAgICAgICAgIHRoaXMuZ2FzUGFuZWwuY2hpbGRyZW5bMV0uaGVpZ2h0IC09IGRlbHRcclxuICAgICAgICAgICAgLy8gdGhpcy5nYXNQYW5lbC5jaGlsZHJlblswXS53aWR0aCAtPSBkZWx0XHJcbiAgICAgICAgICAgIC8vIHRoaXMuZ2FzUGFuZWwuY2hpbGRyZW5bMF0uaGVpZ2h0IC09IGRlbHRcclxuICAgICAgICAgICAgR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmdhc0NvbmZpZyA9IHtcclxuICAgICAgICAgICAgICAgIHNhZmVQb3NpdGlvbjogdGhpcy5nYXNQYW5lbC5jaGlsZHJlblsxXS5wb3NpdGlvbixcclxuICAgICAgICAgICAgICAgIGdhc0NpcmNsZTogdGhpcy5nYXNQYW5lbC5jaGlsZHJlblsxXS53aWR0aFxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIGlmICh0aGlzLnNhZmVDaXJjbGUgPT0gNTApIHJldHVyblxyXG4gICAgICAgICAgICBpZiAoIVRvb2xzLmlzSW50ZXJzZWN0KHRoaXMuZ2FzUGFuZWwuY2hpbGRyZW5bMV0ucG9zaXRpb24sIHRoaXMuZ2FzUGFuZWwuY2hpbGRyZW5bMV0ud2lkdGggLyAyLCB0aGlzLnNhZmVQb3NpdGlvbiwgdGhpcy5zYWZlQ2lyY2xlIC8gMikpIHtcclxuXHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICBpZiAoTWF0aC5hYnModGhpcy5nYXNQYW5lbC5jaGlsZHJlblsxXS53aWR0aCAtIHRoaXMuc2FmZUNpcmNsZSkgPiAwLjAxKSAgLy/lpJblnIjlkozlhoXlnIjlnIblv4Pph43lkIgs5Y2K5b6E55u45ZCMXHJcbiAgICAgICAgICAgICAgICB7XHJcbiAgICAgICAgICAgICAgICAgICAgLy8gayA9IHkveFxyXG4gICAgICAgICAgICAgICAgICAgIC8vIHkgPSBreFxyXG4gICAgICAgICAgICAgICAgICAgIC8vIHheMit5XjIgPSAxXHJcbiAgICAgICAgICAgICAgICAgICAgLy8geF4yID0gMS8oa14yKzEpXHJcbiAgICAgICAgICAgICAgICAgICAgdmFyIGsgPSAodGhpcy5nYXNQYW5lbC5jaGlsZHJlblsxXS55IC0gdGhpcy5zYWZlUG9zaXRpb24ueSkgLyAodGhpcy5nYXNQYW5lbC5jaGlsZHJlblsxXS54IC0gdGhpcy5zYWZlUG9zaXRpb24ueCk7XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIHZhciB4X29mZiA9IGRlbHQgKiBwYXJzZUZsb2F0KE1hdGguc3FydCgxIC8gKGsgKiBrICsgMSkpKVxyXG5cclxuICAgICAgICAgICAgICAgICAgICAvLyDpgJrov4dtUG9pbnRfb3V0ZXLlkoxtUG9pbnRfaW5uZXLnmoR45Z2Q5qCH5p2l5Yik5pat5q2k5pe25aSW5ZyG5ZyG5b+D6KaB56e75Yqo55qE5piv6K+lICsgeF9vZmbvvIh46L205YGP56e76YeP77yJ6L+Y5pivIC14X29mZlxyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuZ2FzUGFuZWwuY2hpbGRyZW5bMV0ueCArPSAxICogKHRoaXMuZ2FzUGFuZWwuY2hpbGRyZW5bMV0ueCA8IHRoaXMuc2FmZVBvc2l0aW9uLnggPyAxIDogLTEpICogeF9vZmY7XHJcbiAgICAgICAgICAgICAgICAgICAgLy8g55+l6YGT5Y+Y5YyW5ZCO55qE5aSW5ZyI5ZyG5b+D55qEeOWdkOagh++8jOWSjOebtOe6v+aWueeoi+adpeaxguWvueW6lOeahHnlnZDmoIdcclxuICAgICAgICAgICAgICAgICAgICB0aGlzLmdhc1BhbmVsLmNoaWxkcmVuWzFdLnkgPSBrICogKHRoaXMuZ2FzUGFuZWwuY2hpbGRyZW5bMV0ueCAtIHRoaXMuc2FmZVBvc2l0aW9uLngpICsgdGhpcy5zYWZlUG9zaXRpb24ueTtcclxuICAgICAgICAgICAgICAgICAgICAvLyAvLyDpgJrov4dtUG9pbnRfb3V0ZXLlkoxtUG9pbnRfaW5uZXLnmoR45Z2Q5qCH5p2l5Yik5pat5q2k5pe25aSW5ZyG5ZyG5b+D6KaB56e75Yqo55qE5piv6K+lICsgeF9vZmbvvIh46L205YGP56e76YeP77yJ6L+Y5pivIC14X29mZlxyXG4gICAgICAgICAgICAgICAgICAgIC8vIHRoaXMuZ2FzUGFuZWwuY2hpbGRyZW5bMF0ueCArPSAxICogKHRoaXMuZ2FzUGFuZWwuY2hpbGRyZW5bMV0ueCA8IHRoaXMuc2FmZVBvc2l0aW9uLnggPyAxIDogLTEpICogeF9vZmY7XHJcbiAgICAgICAgICAgICAgICAgICAgLy8gLy8g55+l6YGT5Y+Y5YyW5ZCO55qE5aSW5ZyI5ZyG5b+D55qEeOWdkOagh++8jOWSjOebtOe6v+aWueeoi+adpeaxguWvueW6lOeahHnlnZDmoIdcclxuICAgICAgICAgICAgICAgICAgICAvLyB0aGlzLmdhc1BhbmVsLmNoaWxkcmVuWzBdLnkgPSBrICogKHRoaXMuZ2FzUGFuZWwuY2hpbGRyZW5bMV0ueCAtIHRoaXMuc2FmZVBvc2l0aW9uLngpICsgdGhpcy5zYWZlUG9zaXRpb24ueTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmdhc0NvbmZpZyA9IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgc2FmZVBvc2l0aW9uOiB0aGlzLmdhc1BhbmVsLmNoaWxkcmVuWzFdLnBvc2l0aW9uLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBnYXNDaXJjbGU6IHRoaXMuZ2FzUGFuZWwuY2hpbGRyZW5bMV0ud2lkdGhcclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICB9LFxyXG4gICAgZHJvcEJveChfdGhlUG9zLCBfaW5kZXgpIHtcclxuICAgICAgICBfdGhlUG9zID0gKF90aGVQb3MuZGl2KDIwNCkpLm11bCgxMDI0MClcclxuICAgICAgICBHYW1lQXBwLnVpTWFuYWdlci5zaG93R2FtZU9iamVjdChcIkRyb3BCb3hcIiwgKG5vZGUpID0+IHtcclxuICAgICAgICAgICAgdGhpcy5fbWlwQm94R3JvdXAucHVzaChub2RlKVxyXG4gICAgICAgICAgICBHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEuYWxsQm94QXJyLnB1c2gobm9kZSlcclxuICAgICAgICAgICAgbm9kZS5zZXRQb3NpdGlvbihfdGhlUG9zKVxyXG4gICAgICAgICAgICBub2RlLmdldENvbXBvbmVudChcIkRyb3BCb3hcIikuaW5pdChUb29scy5nZXRJbmRleCh0aGlzLl9taXBCb3hHcm91cCwgbm9kZSkpXHJcbiAgICAgICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLmVtaXQoRXZlbnROYW1lcy5FVkVOVF9OT1RJRllfRU5FTVlfTUFQQk9YKVxyXG4gICAgICAgIH0sIHRoaXMuZHJvcFBhbmVsKVxyXG4gICAgfSxcclxuICAgIG5vdGlmeUJveERpc21pc3MoX2luZGV4KSB7XHJcbiAgICAgICAgVG9vbHMucmVtb3ZlQXJyYXkoR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmFsbEJveEFyciwgdGhpcy5fbWlwQm94R3JvdXBbcGFyc2VJbnQoX2luZGV4KV0pXHJcbiAgICAgICAgdGhpcy5fbWlwQm94R3JvdXBbcGFyc2VJbnQoX2luZGV4KV0uZGVzdHJveSgpXHJcbiAgICB9LFxyXG4gICAgZHJvcEJvb20oX3RoZVBvcywgX3RoZVdpZHRoKSB7XHJcbiAgICAgICAgX3RoZVBvcyA9IChfdGhlUG9zLmRpdigyMDQpKS5tdWwoMTAyNDApXHJcbiAgICAgICAgX3RoZVdpZHRoID0gMTAyNDAgKiBfdGhlV2lkdGggLyAyMDRcclxuICAgICAgICBsZXQgYm9vbUFyciA9IFtdXHJcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCAxMDsgaSsrKSB7XHJcbiAgICAgICAgICAgIGJvb21BcnIucHVzaChUb29scy5wb2ludE9mUmFuZG9tKF90aGVQb3MsIF90aGVXaWR0aCAvIDIsIDApKVxyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLmRyb3BJdEJvb20oYm9vbUFyciwgMClcclxuICAgIH0sXHJcbiAgICBkcm9wSXRCb29tKGJvb21BcnIsIF9pbmRleCkge1xyXG4gICAgICAgIGlmIChfaW5kZXggPj0gYm9vbUFyci5sZW5ndGgpIHtcclxuICAgICAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIuZW1pdChFdmVudE5hbWVzLkVWRU5UX05PVFlGWV9CT09NX0RJU01JU1MpXHJcbiAgICAgICAgICAgIHJldHVyblxyXG4gICAgICAgIH1cclxuICAgICAgICB2YXIgX2RlbGF5ID0gVG9vbHMucmFuZG9tTnVtKDAsIDIsIHRydWUpXHJcbiAgICAgICAgdGhpcy5ub2RlLnJ1bkFjdGlvbihjYy5zZXF1ZW5jZShjYy5kZWxheVRpbWUoX2RlbGF5KSwgY2MuY2FsbEZ1bmMoKCkgPT4ge1xyXG4gICAgICAgICAgICBHYW1lQXBwLnVpTWFuYWdlci5zaG93R2FtZU9iamVjdChcIkJvb21cIiwgKG5vZGUpID0+IHtcclxuICAgICAgICAgICAgICAgIC8vIGNvbnNvbGUubG9nKGJvb21BcnJbX2luZGV4XSlcclxuICAgICAgICAgICAgICAgIG5vZGUuc2V0UG9zaXRpb24oYm9vbUFycltfaW5kZXhdKVxyXG4gICAgICAgICAgICAgICAgbm9kZS5jaGlsZHJlblswXS5nZXRDb21wb25lbnQoc3AuU2tlbGV0b24pLnNldEFuaW1hdGlvbigwLCBcImFuaW1hdGlvblwiLCB0cnVlKVxyXG4gICAgICAgICAgICAgICAgbm9kZS5jaGlsZHJlblswXS5ydW5BY3Rpb24oY2Muc2VxdWVuY2UoY2MubW92ZUJ5KDEsIGNjLnYyKDAsIC0yMjApKSwgY2MuZmFkZU91dCgwKSkpXHJcbiAgICAgICAgICAgICAgICBub2RlLmNoaWxkcmVuWzFdLnJ1bkFjdGlvbihjYy5zZXF1ZW5jZShjYy5kZWxheVRpbWUoMSksIGNjLmNhbGxGdW5jKCgpID0+IHtcclxuICAgICAgICAgICAgICAgICAgICBHYW1lQXBwLmF1ZGlvTWFuYWdlci5wbGF5RWZmZWN0KCdib29tJylcclxuICAgICAgICAgICAgICAgICAgICB2YXIgY29saSA9IG5vZGUuZ2V0Q29tcG9uZW50KGNjLlBoeXNpY3NCb3hDb2xsaWRlcilcclxuICAgICAgICAgICAgICAgICAgICBjb2xpLmVuYWJsZWQgPSB0cnVlXHJcbiAgICAgICAgICAgICAgICAgICAgdmFyIHRoZUFuaW0gPSBub2RlLmNoaWxkcmVuWzFdLmdldENvbXBvbmVudChzcC5Ta2VsZXRvbilcclxuICAgICAgICAgICAgICAgICAgICB0aGVBbmltLnNldEFuaW1hdGlvbigwLCBcImJvb20xXCIsIGZhbHNlKVxyXG4gICAgICAgICAgICAgICAgICAgIHRoZUFuaW0uc2V0Q29tcGxldGVMaXN0ZW5lcigoKSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbGkuZW5hYmxlZCA9IGZhbHNlXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIG5vZGUuZGVzdHJveSgpXHJcbiAgICAgICAgICAgICAgICAgICAgfSlcclxuICAgICAgICAgICAgICAgIH0pKSlcclxuICAgICAgICAgICAgfSwgdGhpcy5ib29tUGFuZWwpXHJcbiAgICAgICAgICAgIHRoaXMuZHJvcEl0Qm9vbShib29tQXJyLCArK19pbmRleClcclxuICAgICAgICB9KSkpXHJcblxyXG4gICAgfSxcclxuICAgIGluaXRNYXBTaG93KCkge1xyXG4gICAgICAgIEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5hbGxSb2xlQXJyID0gW11cclxuICAgICAgICBHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEuYWxsR3VuQXJyID0gW11cclxuICAgICAgICAvLyB0aGlzLm5vZGUuY2hpbGRyZW5bMl0uYWN0aXZlID0gdHJ1ZVxyXG4gICAgICAgIGxldCB3YWxsTGF5ZXIgPSB0aGlzLnRpbGVkTWFwLmdldExheWVyKFwid2FsbFwiKVxyXG4gICAgICAgIHRoaXMudGlsZWRNYXAuZ2V0T2JqZWN0R3JvdXAoXCJkeW5hbWljXCIpLl9vYmplY3RzLmZvckVhY2goZWxlbWVudCA9PiB7XHJcbiAgICAgICAgICAgIGxldCBvYmogPSBjYy5pbnN0YW50aWF0ZSh0aGlzLm9iamVjdFByZWZhYilcclxuICAgICAgICAgICAgb2JqLmdldENvbXBvbmVudChjYy5TcHJpdGUpLnNwcml0ZUZyYW1lID0gdGhpcy5tYXBBdGxhcy5nZXRTcHJpdGVGcmFtZShlbGVtZW50Lm5hbWUuc3BsaXQoJy4nKVswXSlcclxuICAgICAgICAgICAgb2JqLnBhcmVudCA9IHRoaXMuYWxsQ29sbGlkZXJOb2RlXHJcbiAgICAgICAgICAgIGxldCBkZXNQb3MgPSB3YWxsTGF5ZXIuZ2V0UG9zaXRpb25BdCh0aGlzLmdldFRpbGVQb3MoY2MudjIoZWxlbWVudC54LCBlbGVtZW50LnkpKSlcclxuICAgICAgICAgICAgb2JqLnNldFBvc2l0aW9uKGRlc1BvcylcclxuICAgICAgICAgICAgbGV0IGRkZCA9IHRoaXMuYWxsT2JqZWN0Tm9kZS5jb252ZXJ0VG9Ob2RlU3BhY2VBUihvYmouY29udmVydFRvV29ybGRTcGFjZUFSKGNjLnYyKDAsIDApKSlcclxuICAgICAgICAgICAgb2JqLnBhcmVudCA9IHRoaXMuYWxsT2JqZWN0Tm9kZVxyXG4gICAgICAgICAgICBvYmouc2V0UG9zaXRpb24oZGRkKVxyXG4gICAgICAgIH0pO1xyXG4gICAgICAgIHRoaXMudGlsZWRNYXAuZ2V0T2JqZWN0R3JvdXAoXCJjb2xsaXNpb25cIikuX29iamVjdHMuZm9yRWFjaChlbGVtZW50ID0+IHtcclxuICAgICAgICAgICAgbGV0IG9iaiA9IGNjLmluc3RhbnRpYXRlKHRoaXMuY29sbGlkZXJQcmVmYWIpXHJcbiAgICAgICAgICAgIGxldCBjb2xpID0gb2JqLmdldENvbXBvbmVudChjYy5QaHlzaWNzQm94Q29sbGlkZXIpXHJcbiAgICAgICAgICAgIGNvbGkuc2l6ZSA9IGNjLnNpemUoZWxlbWVudC53aWR0aCwgZWxlbWVudC5oZWlnaHQpXHJcbiAgICAgICAgICAgIGNvbGkub2Zmc2V0ID0gY2MudjIoZWxlbWVudC53aWR0aCAvIDIsIC1lbGVtZW50LmhlaWdodCAvIDIpXHJcbiAgICAgICAgICAgIGNvbGkuYXBwbHkoKVxyXG4gICAgICAgICAgICB0aGlzLmFsbENvbGxpZGVyTm9kZS5hZGRDaGlsZChvYmopXHJcbiAgICAgICAgICAgIG9iai5zZXRQb3NpdGlvbihjYy52MihlbGVtZW50LngsIGVsZW1lbnQueSkpXHJcbiAgICAgICAgICAgIGNvbGkudGFnID0gVGFncy5jb2xsaWRlclxyXG4gICAgICAgIH0pO1xyXG4gICAgfSxcclxuICAgIHNob3dQYXJhdHJvb3BlclBsYXllcihfY2hvb3NlVHlwZSwgX2JpbGkpIHtcclxuICAgICAgICBHYW1lQXBwLnVpTWFuYWdlci5zaG93R2FtZU9iamVjdCgnUGFyYXRyb29wZXJQbGF5ZXInLCAobm9kZSkgPT4ge1xyXG4gICAgICAgICAgICB2YXIgcEMgPSBub2RlLmdldENvbXBvbmVudCgnUGFyYXRyb29wZXJQbGF5ZXInKVxyXG4gICAgICAgICAgICBwQy5pbml0KHRoaXMuZW5lbXlTcGF3blBvc0dyb3VwTm9kZS5jaGlsZHJlbilcclxuICAgICAgICAgICAgR2FtZUFwcC51aU1hbmFnZXIuZ2V0VUkoXCJHYW1lVUlcIikuZ2V0Q29tcG9uZW50KFwiR2FtZVVJXCIpLmpveXN0aWNrLmdldENvbXBvbmVudChcIkpveXN0aWNrXCIpLnBsYXllciA9IHBDXHJcbiAgICAgICAgICAgIHZhciB0aGVYID0gMFxyXG4gICAgICAgICAgICB2YXIgdGhlWSA9IDBcclxuICAgICAgICAgICAgaWYgKF9jaG9vc2VUeXBlID09IDApIHtcclxuICAgICAgICAgICAgICAgIHRoZVggPSAodGhpcy5lbmVteVNwYXduUG9zR3JvdXBOb2RlLmNoaWxkcmVuWzNdLnggLSB0aGlzLmVuZW15U3Bhd25Qb3NHcm91cE5vZGUuY2hpbGRyZW5bMF0ueCkgKiBfYmlsaSAtIHRoaXMuZW5lbXlTcGF3blBvc0dyb3VwTm9kZS5jaGlsZHJlblszXS54XHJcbiAgICAgICAgICAgICAgICB0aGVZID0gKHRoaXMuZW5lbXlTcGF3blBvc0dyb3VwTm9kZS5jaGlsZHJlblszXS55IC0gdGhpcy5lbmVteVNwYXduUG9zR3JvdXBOb2RlLmNoaWxkcmVuWzBdLnkpICogX2JpbGkgLSB0aGlzLmVuZW15U3Bhd25Qb3NHcm91cE5vZGUuY2hpbGRyZW5bM10ueVxyXG4gICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgdGhlWCA9ICh0aGlzLmVuZW15U3Bhd25Qb3NHcm91cE5vZGUuY2hpbGRyZW5bMV0ueCAtIHRoaXMuZW5lbXlTcGF3blBvc0dyb3VwTm9kZS5jaGlsZHJlblsyXS54KSAqIF9iaWxpIC0gdGhpcy5lbmVteVNwYXduUG9zR3JvdXBOb2RlLmNoaWxkcmVuWzFdLnhcclxuICAgICAgICAgICAgICAgIHRoZVkgPSAodGhpcy5lbmVteVNwYXduUG9zR3JvdXBOb2RlLmNoaWxkcmVuWzFdLnkgLSB0aGlzLmVuZW15U3Bhd25Qb3NHcm91cE5vZGUuY2hpbGRyZW5bMl0ueSkgKiBfYmlsaSAtIHRoaXMuZW5lbXlTcGF3blBvc0dyb3VwTm9kZS5jaGlsZHJlblsxXS55XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgbm9kZS5zZXRQb3NpdGlvbih0aGVYLCB0aGVZKVxyXG4gICAgICAgIH0sIHRoaXMucGFyYXRyb29wZXJOb2RlKVxyXG4gICAgfSxcclxuICAgIHNob3dQYXJhdHJvb3BlckVuZW15KF9jaG9vc2VUeXBlLCBfYmlsaSkge1xyXG4gICAgICAgIEdhbWVBcHAudWlNYW5hZ2VyLnNob3dHYW1lT2JqZWN0KCdQYXJhdHJvb3BlckVuZW15JywgKG5vZGUpID0+IHtcclxuICAgICAgICAgICAgbm9kZS5nZXRDb21wb25lbnQoJ1BhcmF0cm9vcGVyRW5lbXknKS5pbml0KHRoaXMuZW5lbXlTcGF3blBvc0dyb3VwTm9kZS5jaGlsZHJlbilcclxuICAgICAgICAgICAgdmFyIHRoZVggPSAwXHJcbiAgICAgICAgICAgIHZhciB0aGVZID0gMFxyXG4gICAgICAgICAgICBpZiAoX2Nob29zZVR5cGUgPT0gMCkge1xyXG4gICAgICAgICAgICAgICAgdGhlWCA9ICh0aGlzLmVuZW15U3Bhd25Qb3NHcm91cE5vZGUuY2hpbGRyZW5bM10ueCAtIHRoaXMuZW5lbXlTcGF3blBvc0dyb3VwTm9kZS5jaGlsZHJlblswXS54KSAqIF9iaWxpIC0gdGhpcy5lbmVteVNwYXduUG9zR3JvdXBOb2RlLmNoaWxkcmVuWzNdLnhcclxuICAgICAgICAgICAgICAgIHRoZVkgPSAodGhpcy5lbmVteVNwYXduUG9zR3JvdXBOb2RlLmNoaWxkcmVuWzBdLnkgLSB0aGlzLmVuZW15U3Bhd25Qb3NHcm91cE5vZGUuY2hpbGRyZW5bM10ueSkgKiBfYmlsaSAtIHRoaXMuZW5lbXlTcGF3blBvc0dyb3VwTm9kZS5jaGlsZHJlblswXS55XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICB0aGVYID0gKHRoaXMuZW5lbXlTcGF3blBvc0dyb3VwTm9kZS5jaGlsZHJlblsxXS54IC0gdGhpcy5lbmVteVNwYXduUG9zR3JvdXBOb2RlLmNoaWxkcmVuWzJdLngpICogX2JpbGkgLSB0aGlzLmVuZW15U3Bhd25Qb3NHcm91cE5vZGUuY2hpbGRyZW5bMV0ueFxyXG4gICAgICAgICAgICAgICAgdGhlWSA9ICh0aGlzLmVuZW15U3Bhd25Qb3NHcm91cE5vZGUuY2hpbGRyZW5bMV0ueSAtIHRoaXMuZW5lbXlTcGF3blBvc0dyb3VwTm9kZS5jaGlsZHJlblsyXS55KSAqIF9iaWxpIC0gdGhpcy5lbmVteVNwYXduUG9zR3JvdXBOb2RlLmNoaWxkcmVuWzFdLnlcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBub2RlLnNldFBvc2l0aW9uKHRoZVgsIHRoZVkpXHJcbiAgICAgICAgICAgIHZhciBkZXNEaXIgPSBjYy52MigwLCAxMCkucm90YXRlKGNjLm1pc2MucmFkaWFuc1RvRGVncmVlcyhUb29scy5yYW5kb21OdW0oMCwgMzYwKSkpXHJcbiAgICAgICAgICAgIC8vIHZhciByYW5kVGltZSA9IFRvb2xzLnJhbmRvbU51bSgyLCA0KVxyXG4gICAgICAgICAgICBub2RlLnJ1bkFjdGlvbihjYy5yZXBlYXRGb3JldmVyKGNjLm1vdmVCeSgwLjEsIGRlc0RpcikpKVxyXG5cclxuICAgICAgICB9LCB0aGlzLnBhcmF0cm9vcGVyTm9kZSlcclxuICAgIH0sXHJcbiAgICBzaG93Q2xvdWQoX3NwZWVkVXBKdW1wKSB7XHJcbiAgICAgICAgdmFyIF9qdW1wVGltZSA9IDJcclxuICAgICAgICBpZiAoX3NwZWVkVXBKdW1wKSB7XHJcbiAgICAgICAgICAgIF9qdW1wVGltZSA9IDFcclxuICAgICAgICB9XHJcbiAgICAgICAgR2FtZUFwcC51aU1hbmFnZXIubWFwQ2FtZXJhLnpvb21SYXRpbyA9IDAuM1xyXG4gICAgICAgIHZhciBlYWNoMF8wNSA9IDAuMyAvICgzLjYgKyBfanVtcFRpbWUgKiAzKSAvIDEwMCAqIDVcclxuICAgICAgICB2YXIgYWN0ID0gY2Muc2VxdWVuY2UoY2MuY2FsbEZ1bmMoKCkgPT4ge1xyXG4gICAgICAgICAgICBpZiAoR2FtZUFwcC51aU1hbmFnZXIubWFwQ2FtZXJhLnpvb21SYXRpbyA+PSAwLjgpIHtcclxuICAgICAgICAgICAgICAgIEdhbWVBcHAudWlNYW5hZ2VyLm1hcENhbWVyYS56b29tUmF0aW8gPSAwLjhcclxuICAgICAgICAgICAgICAgIHJldHVyblxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIEdhbWVBcHAudWlNYW5hZ2VyLm1hcENhbWVyYS56b29tUmF0aW8gKz0gZWFjaDBfMDUvLzAuMDAxNTYyNVxyXG4gICAgICAgIH0pLCBjYy5kZWxheVRpbWUoMC4wNSkpLnJlcGVhdEZvcmV2ZXIoKVxyXG4gICAgICAgIHRoaXMuY2xvdWROb2RlLnJ1bkFjdGlvbihhY3QpXHJcbiAgICAgICAgX2p1bXBUaW1lID0gX2p1bXBUaW1lID8gX2p1bXBUaW1lIDogMlxyXG4gICAgICAgIHRoaXMuY2xvdWROb2RlLnJ1bkFjdGlvbihjYy5zZXF1ZW5jZShjYy5jYWxsRnVuYygoKSA9PiB7XHJcbiAgICAgICAgICAgIHRoaXMuY2xvdWROb2RlLmNoaWxkcmVuWzBdLmFjdGl2ZSA9IHRydWVcclxuICAgICAgICB9KSwgY2MuZGVsYXlUaW1lKDAuMyksIGNjLmNhbGxGdW5jKCgpID0+IHtcclxuICAgICAgICAgICAgR2FtZUFwcC5hdWRpb01hbmFnZXIucGxheUVmZmVjdCgnc2t5ZGl2aW5nQmVnaW4nLCBudWxsLCAxKVxyXG4gICAgICAgICAgICB0aGlzLmNsb3VkTm9kZS5jaGlsZHJlblsxXS5hY3RpdmUgPSB0cnVlXHJcbiAgICAgICAgfSksIGNjLmRlbGF5VGltZSgwLjMpLCBjYy5jYWxsRnVuYygoKSA9PiB7XHJcbiAgICAgICAgICAgIHRoaXMuY2xvdWROb2RlLmNoaWxkcmVuWzJdLmFjdGl2ZSA9IHRydWVcclxuICAgICAgICB9KSwgY2MuZGVsYXlUaW1lKDAuMyksIGNjLmNhbGxGdW5jKCgpID0+IHtcclxuICAgICAgICAgICAgdGhpcy5jbG91ZE5vZGUuY2hpbGRyZW5bM10uYWN0aXZlID0gdHJ1ZVxyXG4gICAgICAgIH0pLCBjYy5kZWxheVRpbWUoX2p1bXBUaW1lKSwgY2MuY2FsbEZ1bmMoKCkgPT4ge1xyXG4gICAgICAgICAgICBHYW1lQXBwLmF1ZGlvTWFuYWdlci5wbGF5RWZmZWN0KCdza3lkaXZpbmdXaW5kJywgbnVsbCwgMilcclxuICAgICAgICAgICAgdGhpcy5jbG91ZE5vZGUuY2hpbGRyZW5bMF0uYWN0aXZlID0gZmFsc2VcclxuICAgICAgICB9KSwgY2MuZGVsYXlUaW1lKDAuMyksIGNjLmNhbGxGdW5jKCgpID0+IHtcclxuICAgICAgICAgICAgdGhpcy5jbG91ZE5vZGUuY2hpbGRyZW5bMV0uYWN0aXZlID0gdHJ1ZVxyXG4gICAgICAgIH0pLCBjYy5kZWxheVRpbWUoMC4zKSwgY2MuY2FsbEZ1bmMoKCkgPT4ge1xyXG4gICAgICAgICAgICB0aGlzLmNsb3VkTm9kZS5jaGlsZHJlblsyXS5hY3RpdmUgPSB0cnVlXHJcbiAgICAgICAgfSksIGNjLmRlbGF5VGltZSgwLjMpLCBjYy5jYWxsRnVuYygoKSA9PiB7XHJcbiAgICAgICAgICAgIHRoaXMuY2xvdWROb2RlLmNoaWxkcmVuWzNdLmFjdGl2ZSA9IHRydWVcclxuICAgICAgICB9KSwgY2MuZGVsYXlUaW1lKF9qdW1wVGltZSksIGNjLmNhbGxGdW5jKCgpID0+IHtcclxuICAgICAgICAgICAgdGhpcy5jbG91ZE5vZGUuY2hpbGRyZW5bMF0uYWN0aXZlID0gZmFsc2VcclxuICAgICAgICB9KSwgY2MuZGVsYXlUaW1lKDAuMyksIGNjLmNhbGxGdW5jKCgpID0+IHtcclxuICAgICAgICAgICAgdGhpcy5jbG91ZE5vZGUuY2hpbGRyZW5bMV0uYWN0aXZlID0gZmFsc2VcclxuICAgICAgICB9KSwgY2MuZGVsYXlUaW1lKDAuMyksIGNjLmNhbGxGdW5jKCgpID0+IHtcclxuICAgICAgICAgICAgdGhpcy5jbG91ZE5vZGUuY2hpbGRyZW5bMl0uYWN0aXZlID0gdHJ1ZVxyXG4gICAgICAgIH0pLCBjYy5kZWxheVRpbWUoMC4zKSwgY2MuY2FsbEZ1bmMoKCkgPT4ge1xyXG4gICAgICAgICAgICB0aGlzLmNsb3VkTm9kZS5jaGlsZHJlblszXS5hY3RpdmUgPSB0cnVlXHJcbiAgICAgICAgfSksIGNjLmRlbGF5VGltZShfanVtcFRpbWUpLCBjYy5jYWxsRnVuYygoKSA9PiB7XHJcbiAgICAgICAgICAgIHRoaXMuY2xvdWROb2RlLmNoaWxkcmVuWzBdLmFjdGl2ZSA9IGZhbHNlXHJcbiAgICAgICAgfSksIGNjLmRlbGF5VGltZSgwLjMpLCBjYy5jYWxsRnVuYygoKSA9PiB7XHJcbiAgICAgICAgICAgIHRoaXMuY2xvdWROb2RlLmNoaWxkcmVuWzFdLmFjdGl2ZSA9IGZhbHNlXHJcbiAgICAgICAgfSksIGNjLmRlbGF5VGltZSgwLjMpLCBjYy5jYWxsRnVuYygoKSA9PiB7XHJcbiAgICAgICAgICAgIHRoaXMuY2xvdWROb2RlLmNoaWxkcmVuWzJdLmFjdGl2ZSA9IGZhbHNlXHJcbiAgICAgICAgfSksIGNjLmRlbGF5VGltZSgwLjMpLCBjYy5jYWxsRnVuYygoKSA9PiB7XHJcbiAgICAgICAgICAgIHRoaXMuY2xvdWROb2RlLmNoaWxkcmVuWzNdLmFjdGl2ZSA9IHRydWVcclxuICAgICAgICB9KSwgY2MuZGVsYXlUaW1lKF9qdW1wVGltZSksIGNjLmNhbGxGdW5jKCgpID0+IHtcclxuICAgICAgICAgICAgLy8gY29uc29sZS5sb2coR2FtZUFwcC51aU1hbmFnZXIubWFwQ2FtZXJhLnpvb21SYXRpbylcclxuICAgICAgICAgICAgdGhpcy5nYW1lQmVnaW4oX3NwZWVkVXBKdW1wKVxyXG4gICAgICAgIH0pKSlcclxuICAgIH0sXHJcbiAgICBnYW1lQmVnaW4oX3NwZWVkVXBKdW1wKSB7XHJcbiAgICAgICAgR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmlzSW5HYW1lID0gdHJ1ZVxyXG4gICAgICAgIHRoaXMuY2xvdWROb2RlLmRlc3Ryb3koKVxyXG4gICAgICAgIEdhbWVBcHAudWlNYW5hZ2VyLm1hcENhbWVyYS56b29tUmF0aW8gPSAwLjhcclxuICAgICAgICBHYW1lQXBwLmF1ZGlvTWFuYWdlci5wbGF5RWZmZWN0KCdza3lkaXZpbmdUb0dyb3VuZCcsIG51bGwsIDEpXHJcbiAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIuZW1pdChFdmVudE5hbWVzLkVWRU5UX0dBTUVfQkVHSU4pXHJcbiAgICAgICAgdmFyIGxhbmRVcFBvcyA9IHRoaXMucGFyYXRyb29wZXJOb2RlLmNoaWxkcmVuWzBdLnBvc2l0aW9uXHJcbiAgICAgICAgdGhpcy5wYXJhdHJvb3Blck5vZGUuZGVzdHJveUFsbENoaWxkcmVuKClcclxuICAgICAgICB0aGlzLnNob3dHdW4oKVxyXG4gICAgICAgIHRoaXMuc2hvd1BsYXllcihsYW5kVXBQb3MpXHJcbiAgICAgICAgaWYgKF9zcGVlZFVwSnVtcCkge1xyXG4gICAgICAgICAgICB0aGlzLm5vZGUucnVuQWN0aW9uKGNjLnNlcXVlbmNlKGNjLmRlbGF5VGltZSg1KSwgY2MuY2FsbEZ1bmMoKCkgPT4ge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5zaG93RW5lbXkoKVxyXG4gICAgICAgICAgICB9KSkpXHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgdGhpcy5zaG93RW5lbXkoKVxyXG4gICAgICAgIH1cclxuXHJcbiAgICB9LFxyXG4gICAgc2hvd0d1bigpIHtcclxuICAgICAgICBsZXQgd2FsbExheWVyID0gdGhpcy50aWxlZE1hcC5nZXRMYXllcihcIndhbGxcIilcclxuICAgICAgICB0aGlzLnRpbGVkTWFwLmdldE9iamVjdEdyb3VwKFwiZ3Jhc3NcIikuX29iamVjdHMuZm9yRWFjaChlbGVtZW50ID0+IHtcclxuICAgICAgICAgICAgLy8gdmFyIGVsZW1lbnQgPSB0aGlzLnRpbGVkTWFwLmdldE9iamVjdEdyb3VwKFwiZ3VuXCIpLl9vYmplY3RzWzBdXHJcbiAgICAgICAgICAgIGxldCBvYmogPSBjYy5pbnN0YW50aWF0ZSh0aGlzLmdyb3VuZEl0ZW1QcmVmYWIpXHJcbiAgICAgICAgICAgIG9iai5wYXJlbnQgPSB0aGlzLmFsbENvbGxpZGVyTm9kZVxyXG4gICAgICAgICAgICBsZXQgZGVzUG9zID0gd2FsbExheWVyLmdldFBvc2l0aW9uQXQodGhpcy5nZXRUaWxlUG9zKGNjLnYyKGVsZW1lbnQueCwgZWxlbWVudC55KSkpXHJcbiAgICAgICAgICAgIG9iai5zZXRQb3NpdGlvbihkZXNQb3MpXHJcbiAgICAgICAgICAgIGxldCBkZGQgPSB0aGlzLmFsbEd1bk5vZGUuY29udmVydFRvTm9kZVNwYWNlQVIob2JqLmNvbnZlcnRUb1dvcmxkU3BhY2VBUihjYy52MigwLCAwKSkpXHJcbiAgICAgICAgICAgIG9iai5wYXJlbnQgPSB0aGlzLmFsbEd1bk5vZGVcclxuICAgICAgICAgICAgb2JqLnNldFBvc2l0aW9uKGRkZClcclxuICAgICAgICAgICAgbGV0IF9wYXJhbSA9IHtcclxuICAgICAgICAgICAgICAgIF90eXBlOiBJdGVtVHlwZS53ZWFwb24sXHJcbiAgICAgICAgICAgICAgICBfa2luZDogVG9vbHMucmFuZG9tTnVtKDAsIDUpXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgb2JqLmdldENvbXBvbmVudCgnR3JvdW5kSXRlbScpLmluaXQoX3BhcmFtKVxyXG4gICAgICAgICAgICBHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEuYWxsR3VuQXJyLnB1c2gob2JqKVxyXG4gICAgICAgIH0pO1xyXG4gICAgICAgIHRoaXMub3RoZXJHdW5Qb3MuY2hpbGRyZW4uZm9yRWFjaChwb3NOb2RlID0+IHtcclxuICAgICAgICAgICAgbGV0IG9iaiA9IGNjLmluc3RhbnRpYXRlKHRoaXMuZ3JvdW5kSXRlbVByZWZhYilcclxuICAgICAgICAgICAgbGV0IGRkZCA9IHRoaXMuYWxsR3VuTm9kZS5jb252ZXJ0VG9Ob2RlU3BhY2VBUihwb3NOb2RlLmNvbnZlcnRUb1dvcmxkU3BhY2VBUihjYy52MigwLCAwKSkpXHJcbiAgICAgICAgICAgIG9iai5wYXJlbnQgPSB0aGlzLmFsbEd1bk5vZGVcclxuICAgICAgICAgICAgb2JqLnNldFBvc2l0aW9uKGRkZClcclxuICAgICAgICAgICAgbGV0IF9wYXJhbSA9IHtcclxuICAgICAgICAgICAgICAgIF90eXBlOiBJdGVtVHlwZS53ZWFwb24sXHJcbiAgICAgICAgICAgICAgICBfa2luZDogVG9vbHMucmFuZG9tTnVtKDAsIDUpXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgb2JqLmdldENvbXBvbmVudCgnR3JvdW5kSXRlbScpLmluaXQoX3BhcmFtKVxyXG4gICAgICAgICAgICBHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEuYWxsR3VuQXJyLnB1c2gob2JqKVxyXG4gICAgICAgIH0pO1xyXG4gICAgfSxcclxuICAgIC8v5bCG5YOP57Sg5Z2Q5qCH6L2s5YyW5Li655Om54mH5Z2Q5qCH77yMcG9zSW5QaXhlbO+8muebruagh+iKgueCueeahHBvc2l0aW9uXHJcbiAgICBnZXRUaWxlUG9zKHBvc0luUGl4ZWwpIHtcclxuICAgICAgICB2YXIgbWFwU2l6ZSA9IHRoaXMudGlsZWRNYXAubm9kZS5nZXRDb250ZW50U2l6ZSgpO1xyXG4gICAgICAgIHZhciB0aWxlU2l6ZSA9IHRoaXMudGlsZWRNYXAuZ2V0VGlsZVNpemUoKTtcclxuICAgICAgICB2YXIgeCA9IE1hdGguZmxvb3IocG9zSW5QaXhlbC54IC8gdGlsZVNpemUud2lkdGgpO1xyXG4gICAgICAgIHZhciB5ID0gTWF0aC5mbG9vcigobWFwU2l6ZS5oZWlnaHQgLSBwb3NJblBpeGVsLnkpIC8gdGlsZVNpemUuaGVpZ2h0KTtcclxuICAgICAgICByZXR1cm4gY2MudjIoeCwgeSk7XHJcbiAgICB9LFxyXG5cclxuICAgIHNob3dQbGF5ZXIobGFuZFVwUG9zKSB7XHJcbiAgICAgICAgR2FtZUFwcC51aU1hbmFnZXIuc2hvd0dhbWVPYmplY3QoJ1BsYXllcicsIChub2RlKSA9PiB7XHJcbiAgICAgICAgICAgIC8vIEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5hbGxSb2xlQXJyLnB1c2gobm9kZSlcclxuICAgICAgICAgICAgbm9kZS5zZXRQb3NpdGlvbihsYW5kVXBQb3MpXHJcbiAgICAgICAgICAgIHZhciBjID0gbm9kZS5nZXRDb21wb25lbnQoXCJQbGF5ZXJcIilcclxuICAgICAgICAgICAgR2FtZUFwcC51aU1hbmFnZXIuZ2V0VUkoXCJHYW1lVUlcIikuZ2V0Q29tcG9uZW50KFwiR2FtZVVJXCIpLmpveXN0aWNrLmdldENvbXBvbmVudChcIkpveXN0aWNrXCIpLnBsYXllciA9IGNcclxuICAgICAgICAgICAgYy5pbml0KClcclxuXHJcbiAgICAgICAgICAgIEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5hbGxSb2xlQXJyLnB1c2goYylcclxuICAgICAgICAgICAgLy8gdGhpcy5yZWFkeVRvU29ydCA9IHRydWVcclxuICAgICAgICB9LCB0aGlzLmFsbE9iamVjdE5vZGUpXHJcbiAgICB9LFxyXG4gICAgc2hvd0VuZW15KCkge1xyXG4gICAgICAgIHZhciB0ZW1wUG9zQXJyID0gW11cclxuICAgICAgICB2YXIgc3RhbmRhcmRBcnIgPSB0aGlzLmVuZW15U3Bhd25Qb3NHcm91cE5vZGUuY2hpbGRyZW5cclxuICAgICAgICAvLyB2YXIgeFJhbmdlQXJyID0gW11cclxuICAgICAgICAvLyB2YXIgZWFjaFNwYWNlWCA9IChzdGFuZGFyZEFyclsxXS54IC0gc3RhbmRhcmRBcnJbMF0ueCkgLyA2XHJcbiAgICAgICAgLy8gZm9yIChsZXQgaSA9IDA7IGkgPCA3OyBpKyspIHtcclxuICAgICAgICAvLyAgICAgeFJhbmdlQXJyLnB1c2goc3RhbmRhcmRBcnJbMF0ueCArIGVhY2hTcGFjZVggKiBpKVxyXG4gICAgICAgIC8vIH1cclxuICAgICAgICAvLyB2YXIgeVJhbmdlQXJyID0gW11cclxuICAgICAgICAvLyB2YXIgZWFjaFNwYWNlWSA9IChzdGFuZGFyZEFyclsyXS55IC0gc3RhbmRhcmRBcnJbMF0ueSkgLyA1XHJcbiAgICAgICAgLy8gZm9yIChsZXQgaSA9IDA7IGkgPCA2OyBpKyspIHtcclxuICAgICAgICAvLyAgICAgeVJhbmdlQXJyLnB1c2goc3RhbmRhcmRBcnJbMF0ueSArIGVhY2hTcGFjZVkgKiBpKVxyXG4gICAgICAgIC8vIH1cclxuICAgICAgICAvLyBmb3IgKGxldCBpID0gMDsgaSA8IHhSYW5nZUFyci5sZW5ndGg7IGkrKykge1xyXG4gICAgICAgIC8vICAgICBmb3IgKGxldCBqID0gMDsgaiA8IHlSYW5nZUFyci5sZW5ndGg7IGorKykge1xyXG4gICAgICAgIC8vICAgICAgICAgdGVtcFBvc0Fyci5wdXNoKGNjLnYyKHhSYW5nZUFycltpXSwgeVJhbmdlQXJyW2pdKSlcclxuICAgICAgICAvLyAgICAgfVxyXG4gICAgICAgIC8vIH1cclxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDMwOyBpKyspIHtcclxuICAgICAgICAgICAgdGVtcFBvc0Fyci5wdXNoKGNjLnYyKFRvb2xzLnJhbmRvbU51bShzdGFuZGFyZEFyclswXS54LCBzdGFuZGFyZEFyclsxXS54KSwgVG9vbHMucmFuZG9tTnVtKHN0YW5kYXJkQXJyWzJdLnksIHN0YW5kYXJkQXJyWzBdLnkpKSlcclxuICAgICAgICB9XHJcbiAgICAgICAgLy8gdGVtcFBvc0FyciA9IFRvb2xzLmdldFJhbmRvbUFtb3VudEVsZW1lbnRVblJlcGVhdCh0ZW1wUG9zQXJyLCAzMClcclxuICAgICAgICB2YXIgdGFnTnVtID0gVGFncy5lbmVteVxyXG4gICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgdGVtcFBvc0Fyci5sZW5ndGg7IGkrKykge1xyXG4gICAgICAgICAgICBpZiAoaSArIDEgPT0gR2FtZUFwcC5kYXRhTWFuYWdlci51c2VyRGF0YS5jaG9vc2VkU2tpbklkKSB7XHJcbiAgICAgICAgICAgICAgICBjb250aW51ZTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICBHYW1lQXBwLnVpTWFuYWdlci5zaG93R2FtZU9iamVjdCgnRW5lbXknLCAobm9kZSkgPT4ge1xyXG4gICAgICAgICAgICAgICAgLy8gR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmFsbFJvbGVBcnIucHVzaChub2RlKVxyXG4gICAgICAgICAgICAgICAgbm9kZS5nZXRDb21wb25lbnQoY2MuUGh5c2ljc0JveENvbGxpZGVyKS50YWcgPSB0YWdOdW0rK1xyXG4gICAgICAgICAgICAgICAgbm9kZS5zZXRQb3NpdGlvbih0ZW1wUG9zQXJyW2ldKVxyXG4gICAgICAgICAgICAgICAgdmFyIGMgPSBub2RlLmdldENvbXBvbmVudChcIkVuZW15XCIpXHJcbiAgICAgICAgICAgICAgICBjLmluaXQoaSArIDEsIEdhbWVBcHAuZGF0YU1hbmFnZXIuanNvbkRhdGEuUm9ib3ROYW1lW2ldKVxyXG4gICAgICAgICAgICAgICAgR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmluR2FtZUtpbGxOdW0ucHVzaCh7XHJcbiAgICAgICAgICAgICAgICAgICAgX2tpbGxOdW06IDAsXHJcbiAgICAgICAgICAgICAgICAgICAgX2JlbG9uZ05hbWU6IEdhbWVBcHAuZGF0YU1hbmFnZXIuanNvbkRhdGEuUm9ib3ROYW1lW2ldXHJcbiAgICAgICAgICAgICAgICB9KVxyXG4gICAgICAgICAgICAgICAgR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmFsbFJvbGVBcnIucHVzaChjKVxyXG4gICAgICAgICAgICAgICAgdGhpcy5yZWFkeVRvU29ydCA9IHRydWVcclxuICAgICAgICAgICAgfSwgdGhpcy5hbGxPYmplY3ROb2RlKVxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIuZW1pdChFdmVudE5hbWVzLkVWRU5UX1NIT1dfQUxMUk9MRU5VTV9VSSlcclxuICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5lbWl0KEV2ZW50TmFtZXMuRVZFTlRfVVBEQVRFX1JBTktfU0hPVylcclxuICAgIH0sXHJcbiAgICBzb3J0QWxsKCkge1xyXG4gICAgICAgIHZhciBjbG9uZU9iakFyciA9IHRoaXMuYWxsT2JqZWN0Tm9kZS5jaGlsZHJlbi5jb25jYXQoKVxyXG4gICAgICAgIHZhciB0ZW1wRGljdCA9IFtdXHJcbiAgICAgICAgdmFyIHRlbXBJbmRleCA9IFtdXHJcbiAgICAgICAgZm9yIChsZXQgaSBpbiBjbG9uZU9iakFycikge1xyXG4gICAgICAgICAgICBpZiAoR2FtZUFwcC51aU1hbmFnZXIuaXNJbk1hcFNpZ2h0KGNsb25lT2JqQXJyW2ldKSkge1xyXG4gICAgICAgICAgICAgICAgdGVtcERpY3QucHVzaCh7XHJcbiAgICAgICAgICAgICAgICAgICAgeTogY2xvbmVPYmpBcnJbaV0ueSxcclxuICAgICAgICAgICAgICAgICAgICBpbmRleDogaVxyXG4gICAgICAgICAgICAgICAgfSlcclxuICAgICAgICAgICAgICAgIHRlbXBJbmRleC5wdXNoKGkpXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICAgICAgdGVtcERpY3Quc29ydCgoYSwgYikgPT4gYi55IC0gYS55KVxyXG4gICAgICAgIGZvciAobGV0IGkgaW4gdGVtcERpY3QpIHtcclxuICAgICAgICAgICAgY2xvbmVPYmpBcnJbdGVtcERpY3RbaV0uaW5kZXhdLnNldFNpYmxpbmdJbmRleCh0ZW1wRGljdFtpXSlcclxuICAgICAgICB9XHJcbiAgICAgICAgLy8gY29uc29sZS5sb2codGVtcERpY3QpXHJcbiAgICAgICAgLy8gY29uc29sZS5sb2codGhpcy5hbGxPYmplY3ROb2RlLmNoaWxkcmVuKVxyXG4gICAgfVxyXG59KTtcclxuIl19