
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/manager/DataManager.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '8ad44fXOFxB4J34LEZZE1b8', 'DataManager');
// scripts/manager/DataManager.js

"use strict";

/**录屏状态 */
window.RecordState = cc.Enum({
  READY: 0,
  RECORD: 1,
  PAUSE: 2
});
cc.Class({
  name: "DataManager",
  properties: {
    MD5Code: null,
    userData: {
      "default": {}
    }
  },
  ctor: function ctor() {
    this.userData = {
      isFirstPlay: true,
      playerName: "Pineapple",
      coinNum: 0,
      choosedSkinId: 1,
      //21~30是独立的spine文件
      unLockedSkinIdArr: [1],
      playedVideoNum: 0,
      havePieceNum: {
        26: 0,
        27: 0,
        28: 0,
        29: 0,
        30: 0
      },
      box1NeedCoinNum: 100,
      box1RewardCoinNum: [50, 150],
      box2RewardCoinNum: [250, 500],
      //下面是人物基础属性
      baseHp: 100,
      baseDamage: 1,
      baseCrit: 0,
      baseSpeed: 200,
      baseCd: 0,
      baseDef: 0,
      baseRecovery: 1,
      //下面是战绩统计
      alDieNum: 0,
      allKillNum: 0,
      allPlayNum: 0,
      winNum: 0,
      top5Num: 0,
      winRate: 0,
      kd: 0,
      avgRank: 0,
      mostKill: 0,
      avgLifeTime: 0
    };
    this.globalData = {
      days: 1,
      curDailyGot: false,
      shootInterval: 0,
      reloadInterval: 0,
      maxAmoNum: 20,
      curAmoNum: 20,
      maxHp: 100,
      curHp: 100,
      curDamage: 0,
      curCrit: 0,
      curSpeed: 200,
      curCd: 0,
      curDef: 0,
      curRecovery: 0,
      allRoleArr: [],
      allGunArr: [],
      allBoxArr: [],
      isInGame: false,
      //用于区分准备场景和游戏场景，准备场景是不会造成伤害的，也不显示一些UI
      inGameKillNum: [],
      gasConfig: null,
      getItemAttrArr: [{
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
      }],
      //伤害，防御，移速，暴击
      equipItemAttr: [0, 0, 0, 0],
      //(装备带来的属性)伤害，防御，移速，暴击

      lifeTime: 0,
      //在线相关
      onLineTime: 0,
      //累计在线时长
      onLineGifts: [2, 2, 2],
      //0未完成，1可领取，2已领取
      onLineGiftCurNum: 0,
      //当前一批任务最大金币数和所需在线时长(+5)

      //活跃相关
      activeValue: 0,
      //活跃值
      activityGifts: [2, 2, 2],
      //0未完成，1可领取，2已领取
      activityNum: [0, 0, 0],
      //当前三个任务完成数量
      activityCurNum: [0, 0, 0],
      activityCurCoin: [0, 0, 0],
      progressGifts: [0, 0, 0, 0],
      //0是未达成，1是可领取，2是已领取

      activityAddNum: [1, 3, 1],
      //每阶段任务增量
      activityAddCoin: [50, 100, 100],
      //每阶段金币增量
      //////
      playerNameArr: ["Hannah", "Summer", "Violet", "Hana", "Rainbow", "Skye", "Jasmine", "Coral", "Justin", "Storm", "Yancy", "Jiro", "Spring", "Qiana", "Max", "Tori", "Ryan", "Shawn", "Crystal", "Neo", "Yong", "Tiger", "Cherry", "Harbor", "Penn", "Heidi", "Raymond", "Tyler"],
      recordPath: null,
      recordTimer: 0,
      recordState: RecordState.READY
    };
    //皮肤
    this.jsonData = {
      SkinsData: [],
      WeaponData: [],
      RobotName: []
    };
  },
  initSomeAttr: function initSomeAttr() {
    var _this = this;
    cc.game.on(cc.game.EVENT_HIDE, function () {
      console.log("进入后台前存储了数据");
      cc.sys.localStorage.setItem("EatChicken_onLineTime", parseInt(_this.globalData.onLineTime));
    });
    var getState = cc.sys.localStorage.getItem("EatChicken_dailyGotState");
    if (getState == "true" || getState == true) {
      this.globalData.curDailyGot = true;
    } else {
      this.globalData.curDailyGot = false;
    }
    var tempOnLinetime = cc.sys.localStorage.getItem("EatChicken_onLineTime");
    if (tempOnLinetime == null || tempOnLinetime == undefined || tempOnLinetime == "") {
      tempOnLinetime = 0;
      cc.sys.localStorage.setItem("EatChicken_onLineTime", 0);
    } else {
      tempOnLinetime = parseInt(tempOnLinetime);
    }
    this.globalData.onLineTime = tempOnLinetime;
    var tempOnLineGifts = cc.sys.localStorage.getItem("EatChicken_onLineGifts");
    if (tempOnLineGifts == null || tempOnLineGifts == undefined || tempOnLineGifts == "") {
      tempOnLineGifts = [2, 2, 2];
      cc.sys.localStorage.setItem("EatChicken_onLineGifts", JSON.stringify(tempOnLineGifts));
    } else {
      tempOnLineGifts = JSON.parse(tempOnLineGifts);
    }
    this.globalData.onLineGifts = tempOnLineGifts;
    var tempOnLineGiftCurNum = cc.sys.localStorage.getItem("EatChicken_onLineGiftCurNum");
    if (tempOnLineGiftCurNum == null || tempOnLineGiftCurNum == undefined || tempOnLineGiftCurNum == "") {
      tempOnLineGiftCurNum = 0;
      cc.sys.localStorage.setItem("EatChicken_onLineGiftCurNum", 0);
    } else {
      tempOnLineGiftCurNum = parseInt(tempOnLineGiftCurNum);
    }
    this.globalData.onLineGiftCurNum = tempOnLineGiftCurNum;
    var tempactiveValue = cc.sys.localStorage.getItem("EatChicken_activeValue");
    if (tempactiveValue == null || tempactiveValue == undefined || tempactiveValue == "") {
      tempactiveValue = 0;
      cc.sys.localStorage.setItem("EatChicken_activeValue", 0);
    } else {
      tempactiveValue = parseInt(tempactiveValue);
    }
    this.globalData.activeValue = tempactiveValue;
    var tempactivityGifts = cc.sys.localStorage.getItem("EatChicken_activityGifts");
    if (tempactivityGifts == null || tempactivityGifts == undefined || tempactivityGifts == "") {
      tempactivityGifts = [2, 2, 2];
      cc.sys.localStorage.setItem("EatChicken_activityGifts", JSON.stringify(tempactivityGifts));
    } else {
      tempactivityGifts = JSON.parse(tempactivityGifts);
    }
    this.globalData.activityGifts = tempactivityGifts;
    var tempactivityNum = cc.sys.localStorage.getItem("EatChicken_activityNum");
    if (tempactivityNum == null || tempactivityNum == undefined || tempactivityNum == "") {
      tempactivityNum = [0, 0, 0];
      cc.sys.localStorage.setItem("EatChicken_activityNum", JSON.stringify(tempactivityNum));
    } else {
      tempactivityNum = JSON.parse(tempactivityNum);
    }
    this.globalData.activityNum = tempactivityNum;
    var tempactivityCurNum = cc.sys.localStorage.getItem("EatChicken_activityCurNum");
    if (tempactivityCurNum == null || tempactivityCurNum == undefined || tempactivityCurNum == "") {
      tempactivityCurNum = [0, 0, 0];
      cc.sys.localStorage.setItem("EatChicken_activityCurNum", JSON.stringify(tempactivityCurNum));
    } else {
      tempactivityCurNum = JSON.parse(tempactivityCurNum);
    }
    this.globalData.activityCurNum = tempactivityCurNum;
    var tempactivityCurCoin = cc.sys.localStorage.getItem("EatChicken_activityCurCoin");
    if (tempactivityCurCoin == null || tempactivityCurCoin == undefined || tempactivityCurCoin == "") {
      tempactivityCurCoin = [0, 0, 0];
      cc.sys.localStorage.setItem("EatChicken_activityCurCoin", JSON.stringify(tempactivityCurCoin));
    } else {
      tempactivityCurCoin = JSON.parse(tempactivityCurCoin);
    }
    this.globalData.activityCurCoin = tempactivityCurCoin;
    var tempprogressGifts = cc.sys.localStorage.getItem("EatChicken_progressGifts");
    if (tempprogressGifts == null || tempprogressGifts == undefined || tempprogressGifts == "") {
      tempprogressGifts = [0, 0, 0, 0];
      cc.sys.localStorage.setItem("EatChicken_progressGifts", JSON.stringify(tempprogressGifts));
    } else {
      tempprogressGifts = JSON.parse(tempprogressGifts);
    }
    this.globalData.progressGifts = tempprogressGifts;
    this.globalData.allRoleArr = [];
    this.globalData.allGunArr = [];
    this.globalData.allBoxArr = [];
    this.globalData.inGameKillNum = [];
    this.globalData.gasConfig = null;
    this.globalData.getItemAttrArr = [{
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
    this.globalData.equipItemAttr = [0, 0, 0, 0];
    this.globalData.maxHp = this.globalData.curHp = this.userData.baseHp;
    this.globalData.curDamage = this.userData.baseDamage;
    this.globalData.curCrit = this.userData.baseCrit;
    this.globalData.curSpeed = this.userData.baseSpeed;
    this.globalData.curCd = this.userData.baseCd;
    this.globalData.curDef = this.userData.baseDef;
    this.globalData.curRecovery = this.userData.baseRecovery;

    // for (let i = 0; i < 30; i++) {
    //     this.globalData.inGameKillNum.push({
    //         _killNum: 0,
    //         _belongName: ""
    //     })
    // }
  },
  setPlayerName: function setPlayerName(_name) {
    this.userData.playerName = _name;
    this.save();
  },
  normalizePlayerName: function normalizePlayerName() {
    if (!this.userData.playerName || /[\u4e00-\u9fff]/.test(this.userData.playerName)) {
      this.setPlayerName(Tools.getRandomElement(this.globalData.playerNameArr));
    }
  },
  addCoin: function addCoin(_num) {
    this.userData.coinNum += _num;
    GameApp.eventManager.emit(EventNames.EVENT_UPDATE_COIN_SHOW);
    this.save();
  },
  reduceCoin: function reduceCoin(_num) {
    var a = this.userData.coinNum - _num;
    if (a < 0) {
      return false;
    } else {
      this.userData.coinNum = a;
      GameApp.eventManager.emit(EventNames.EVENT_UPDATE_COIN_SHOW);
      this.save();
      return true;
    }
  },
  unLockSkin: function unLockSkin(_skinId) {
    if (this.userData.unLockedSkinIdArr.indexOf(_skinId) == -1) {
      this.userData.unLockedSkinIdArr.push(_skinId);
    }
  },
  addPieceNum: function addPieceNum(_pieceIndex, _num) {
    var _this2 = this;
    this.userData.havePieceNum[_pieceIndex] += _num;
    var arr = [26, 27, 28, 29, 30];
    arr.forEach(function (index) {
      if (_this2.userData.havePieceNum[index] >= _this2.getSkinDataById(index).needpiece) {
        _this2.unLockSkin(index);
      }
    });
    this.save();
  },
  addPlayedVideoNum: function addPlayedVideoNum() {
    var _this3 = this;
    this.userData.playedVideoNum++;
    var arr = [21, 22, 23, 24, 25];
    arr.forEach(function (index) {
      if (_this3.userData.playedVideoNum >= _this3.getSkinDataById(index).needgem) {
        _this3.unLockSkin(index);
      }
    });
    this.save();
  },
  getSkinDataById: function getSkinDataById(_skinId) {
    return this.jsonData.SkinsData[_skinId - 1];
  },
  setChoosedSkinId: function setChoosedSkinId(_val) {
    _val > 30 && (_val = 1);
    _val < 1 && (_val = 30);
    this.userData.choosedSkinId = _val;
    this.addSkinAttr();
    this.save();
  },
  addSkinAttr: function addSkinAttr() {
    var curSkinData = this.getSkinDataById(this.userData.choosedSkinId);
    this.globalData.maxHp = this.globalData.curHp = this.userData.baseHp + Math.floor(this.userData.baseHp * (curSkinData.att_hpmax / 100));
    this.globalData.curDamage = this.userData.baseDamage + curSkinData.att_damage / 100;
    this.globalData.curCrit = this.userData.baseCrit + curSkinData.att_crit / 10;
    this.globalData.curSpeed = this.userData.baseSpeed + Math.floor(this.userData.baseSpeed * (curSkinData.att_speed / 100));
    this.globalData.curCd = this.userData.baseCd + curSkinData.att_cd / 100;
    this.globalData.curDef = this.userData.baseDef + curSkinData.att_defense / 100;
    this.globalData.curRecovery = this.userData.baseRecovery + curSkinData.att_recovery / 100;
  },
  getChoosedSkinId: function getChoosedSkinId() {
    return this.userData.choosedSkinId;
  },
  reduceHp: function reduceHp(_num) {
    var a = this.globalData.curHp - _num;
    if (a <= 0) {
      this.globalData.curHp = 0;
      GameApp.eventManager.emit(EventNames.EVENT_UPDATE_TOPBAR_SHOW);
      return false;
    } else {
      this.globalData.curHp = a;
      GameApp.eventManager.emit(EventNames.EVENT_UPDATE_TOPBAR_SHOW);
      return true;
    }
  },
  getResumeHealthNum: function getResumeHealthNum() {
    return 10 * this.globalData.curRecovery;
  },
  getSkillCD: function getSkillCD() {
    return 10 * (1 - this.globalData.curCd);
  },
  addHp: function addHp(_num) {
    var a = this.globalData.curHp + _num;
    if (a > this.globalData.maxHp) {
      this.globalData.curHp = this.globalData.maxHp;
    } else {
      this.globalData.curHp = a;
    }
    GameApp.eventManager.emit(EventNames.EVENT_UPDATE_TOPBAR_SHOW);
  },
  reduceAmo: function reduceAmo() {
    var a = this.globalData.curAmoNum - 1;
    if (a < 0) {
      this.globalData.curAmoNum = 0;
      GameApp.eventManager.emit(EventNames.EVENT_UPDATE_AMO_SHOW);
      return false;
    } else {
      this.globalData.curAmoNum = a;
      GameApp.eventManager.emit(EventNames.EVENT_UPDATE_AMO_SHOW);
      return true;
    }
  },
  reloadAmo: function reloadAmo() {
    this.globalData.curAmoNum = this.globalData.maxAmoNum;
    GameApp.eventManager.emit(EventNames.EVENT_UPDATE_AMO_SHOW);
  },
  addKillNum: function addKillNum(_index, _belongName) {
    if (_index == 1) {
      _index = 0;
    } else {
      _index -= 9;
    }
    this.globalData.inGameKillNum[_index]._killNum++;
    this.globalData.inGameKillNum[_index]._belongName = _belongName;
    GameApp.eventManager.emit(EventNames.EVENT_UPDATE_RANK_SHOW);
    return this.globalData.inGameKillNum[_index]._killNum;
  },
  equipBoxItem: function equipBoxItem(_index) {
    var _rank = this.globalData.getItemAttrArr[_index].rank + 1;
    this.globalData.getItemAttrArr[_index] = {
      rank: _rank,
      item: ItemAttr[_index][_rank - 1]
    };
    // var _num = 1
    // if (_index == 3) {
    //     _num = 0
    // }
    this.globalData.equipItemAttr[_index] = this.globalData.getItemAttrArr[_index].item.attr;
    GameApp.eventManager.emit(EventNames.EVENT_UPDATE_STAR_SHOW);
  },
  getEquipItemAttr: function getEquipItemAttr(_index) {
    return this.globalData.equipItemAttr[_index];
  },
  getEquipShowAttr: function getEquipShowAttr() {
    var arr = [];
    for (var i in this.globalData.getItemAttrArr) {
      var _rank = this.globalData.getItemAttrArr[i].rank;
      if (_rank == 0) {
        arr.push(null);
      } else {
        arr.push(this.globalData.getItemAttrArr[i]);
      }
    }
    return arr;
  },
  getOnLineGiftsState: function getOnLineGiftsState(_index) {
    return this.globalData.onLineGifts[_index];
  },
  getActivityGiftsState: function getActivityGiftsState(_index) {
    return this.globalData.activityGifts[_index];
  },
  setOnLineGiftsState: function setOnLineGiftsState(_index, _state) {
    this.globalData.onLineGifts[_index] = _state;
    cc.sys.localStorage.setItem("EatChicken_onLineGifts", JSON.stringify(this.globalData.onLineGifts));
  },
  setActivityGiftsState: function setActivityGiftsState(_index, _state) {
    this.globalData.activityGifts[_index] = _state;
    cc.sys.localStorage.setItem("EatChicken_activityGifts", JSON.stringify(this.globalData.activityGifts));
  },
  getOnlineTimeMinute: function getOnlineTimeMinute() {
    var minuteTime = 0;
    var newtime = Tools.toTimeString2(this.globalData.onLineTime);
    minuteTime = Math.floor(newtime.hour * 60 + newtime.minute);
    return minuteTime;
  },
  addActiveValue: function addActiveValue(_num) {
    var a = this.globalData.activeValue + _num;
    if (a > 120) {
      a = 120;
    }
    this.globalData.activeValue = a;
    var arr = [30, 60, 90, 120];
    for (var i in arr) {
      if (this.globalData.progressGifts[i] == 0) {
        if (this.globalData.activeValue >= arr[i]) {
          this.setProgressGifts(i, 1);
        }
      }
    }
    cc.sys.localStorage.setItem("EatChicken_activeValue", this.globalData.activeValue);
  },
  addActivityNum: function addActivityNum(_index, _num) {
    //更新对应任务完成数量
    this.globalData.activityNum[_index] += _num;
    cc.sys.localStorage.setItem("EatChicken_activityNum", JSON.stringify(this.globalData.activityNum));
  },
  setProgressGifts: function setProgressGifts(_index, _state) {
    this.globalData.progressGifts[_index] = _state;
    cc.sys.localStorage.setItem("EatChicken_progressGifts", JSON.stringify(this.globalData.progressGifts));
  },
  save: function save() {
    cc.sys.localStorage.setItem("EatChicken_UserData", JSON.stringify(this.userData));
  },
  //////////////////////////////////////////////////////////下卖弄是通用的
  changeRecordState: function changeRecordState(state) {
    this.globalData.recordState = state;
  },
  setMD5Code: function setMD5Code(_data) {
    this.MD5Code = _data;
  },
  getMD5Code: function getMD5Code() {
    return this.MD5Code;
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbWFuYWdlclxcRGF0YU1hbmFnZXIuanMiXSwibmFtZXMiOlsid2luZG93IiwiUmVjb3JkU3RhdGUiLCJjYyIsIkVudW0iLCJSRUFEWSIsIlJFQ09SRCIsIlBBVVNFIiwiQ2xhc3MiLCJuYW1lIiwicHJvcGVydGllcyIsIk1ENUNvZGUiLCJ1c2VyRGF0YSIsImN0b3IiLCJpc0ZpcnN0UGxheSIsInBsYXllck5hbWUiLCJjb2luTnVtIiwiY2hvb3NlZFNraW5JZCIsInVuTG9ja2VkU2tpbklkQXJyIiwicGxheWVkVmlkZW9OdW0iLCJoYXZlUGllY2VOdW0iLCJib3gxTmVlZENvaW5OdW0iLCJib3gxUmV3YXJkQ29pbk51bSIsImJveDJSZXdhcmRDb2luTnVtIiwiYmFzZUhwIiwiYmFzZURhbWFnZSIsImJhc2VDcml0IiwiYmFzZVNwZWVkIiwiYmFzZUNkIiwiYmFzZURlZiIsImJhc2VSZWNvdmVyeSIsImFsRGllTnVtIiwiYWxsS2lsbE51bSIsImFsbFBsYXlOdW0iLCJ3aW5OdW0iLCJ0b3A1TnVtIiwid2luUmF0ZSIsImtkIiwiYXZnUmFuayIsIm1vc3RLaWxsIiwiYXZnTGlmZVRpbWUiLCJnbG9iYWxEYXRhIiwiZGF5cyIsImN1ckRhaWx5R290Iiwic2hvb3RJbnRlcnZhbCIsInJlbG9hZEludGVydmFsIiwibWF4QW1vTnVtIiwiY3VyQW1vTnVtIiwibWF4SHAiLCJjdXJIcCIsImN1ckRhbWFnZSIsImN1ckNyaXQiLCJjdXJTcGVlZCIsImN1ckNkIiwiY3VyRGVmIiwiY3VyUmVjb3ZlcnkiLCJhbGxSb2xlQXJyIiwiYWxsR3VuQXJyIiwiYWxsQm94QXJyIiwiaXNJbkdhbWUiLCJpbkdhbWVLaWxsTnVtIiwiZ2FzQ29uZmlnIiwiZ2V0SXRlbUF0dHJBcnIiLCJyYW5rIiwiaXRlbSIsImVxdWlwSXRlbUF0dHIiLCJsaWZlVGltZSIsIm9uTGluZVRpbWUiLCJvbkxpbmVHaWZ0cyIsIm9uTGluZUdpZnRDdXJOdW0iLCJhY3RpdmVWYWx1ZSIsImFjdGl2aXR5R2lmdHMiLCJhY3Rpdml0eU51bSIsImFjdGl2aXR5Q3VyTnVtIiwiYWN0aXZpdHlDdXJDb2luIiwicHJvZ3Jlc3NHaWZ0cyIsImFjdGl2aXR5QWRkTnVtIiwiYWN0aXZpdHlBZGRDb2luIiwicGxheWVyTmFtZUFyciIsInJlY29yZFBhdGgiLCJyZWNvcmRUaW1lciIsInJlY29yZFN0YXRlIiwianNvbkRhdGEiLCJTa2luc0RhdGEiLCJXZWFwb25EYXRhIiwiUm9ib3ROYW1lIiwiaW5pdFNvbWVBdHRyIiwiX3RoaXMiLCJnYW1lIiwib24iLCJFVkVOVF9ISURFIiwiY29uc29sZSIsImxvZyIsInN5cyIsImxvY2FsU3RvcmFnZSIsInNldEl0ZW0iLCJwYXJzZUludCIsImdldFN0YXRlIiwiZ2V0SXRlbSIsInRlbXBPbkxpbmV0aW1lIiwidW5kZWZpbmVkIiwidGVtcE9uTGluZUdpZnRzIiwiSlNPTiIsInN0cmluZ2lmeSIsInBhcnNlIiwidGVtcE9uTGluZUdpZnRDdXJOdW0iLCJ0ZW1wYWN0aXZlVmFsdWUiLCJ0ZW1wYWN0aXZpdHlHaWZ0cyIsInRlbXBhY3Rpdml0eU51bSIsInRlbXBhY3Rpdml0eUN1ck51bSIsInRlbXBhY3Rpdml0eUN1ckNvaW4iLCJ0ZW1wcHJvZ3Jlc3NHaWZ0cyIsInNldFBsYXllck5hbWUiLCJfbmFtZSIsInNhdmUiLCJub3JtYWxpemVQbGF5ZXJOYW1lIiwidGVzdCIsIlRvb2xzIiwiZ2V0UmFuZG9tRWxlbWVudCIsImFkZENvaW4iLCJfbnVtIiwiR2FtZUFwcCIsImV2ZW50TWFuYWdlciIsImVtaXQiLCJFdmVudE5hbWVzIiwiRVZFTlRfVVBEQVRFX0NPSU5fU0hPVyIsInJlZHVjZUNvaW4iLCJhIiwidW5Mb2NrU2tpbiIsIl9za2luSWQiLCJpbmRleE9mIiwicHVzaCIsImFkZFBpZWNlTnVtIiwiX3BpZWNlSW5kZXgiLCJfdGhpczIiLCJhcnIiLCJmb3JFYWNoIiwiaW5kZXgiLCJnZXRTa2luRGF0YUJ5SWQiLCJuZWVkcGllY2UiLCJhZGRQbGF5ZWRWaWRlb051bSIsIl90aGlzMyIsIm5lZWRnZW0iLCJzZXRDaG9vc2VkU2tpbklkIiwiX3ZhbCIsImFkZFNraW5BdHRyIiwiY3VyU2tpbkRhdGEiLCJNYXRoIiwiZmxvb3IiLCJhdHRfaHBtYXgiLCJhdHRfZGFtYWdlIiwiYXR0X2NyaXQiLCJhdHRfc3BlZWQiLCJhdHRfY2QiLCJhdHRfZGVmZW5zZSIsImF0dF9yZWNvdmVyeSIsImdldENob29zZWRTa2luSWQiLCJyZWR1Y2VIcCIsIkVWRU5UX1VQREFURV9UT1BCQVJfU0hPVyIsImdldFJlc3VtZUhlYWx0aE51bSIsImdldFNraWxsQ0QiLCJhZGRIcCIsInJlZHVjZUFtbyIsIkVWRU5UX1VQREFURV9BTU9fU0hPVyIsInJlbG9hZEFtbyIsImFkZEtpbGxOdW0iLCJfaW5kZXgiLCJfYmVsb25nTmFtZSIsIl9raWxsTnVtIiwiRVZFTlRfVVBEQVRFX1JBTktfU0hPVyIsImVxdWlwQm94SXRlbSIsIl9yYW5rIiwiSXRlbUF0dHIiLCJhdHRyIiwiRVZFTlRfVVBEQVRFX1NUQVJfU0hPVyIsImdldEVxdWlwSXRlbUF0dHIiLCJnZXRFcXVpcFNob3dBdHRyIiwiaSIsImdldE9uTGluZUdpZnRzU3RhdGUiLCJnZXRBY3Rpdml0eUdpZnRzU3RhdGUiLCJzZXRPbkxpbmVHaWZ0c1N0YXRlIiwiX3N0YXRlIiwic2V0QWN0aXZpdHlHaWZ0c1N0YXRlIiwiZ2V0T25saW5lVGltZU1pbnV0ZSIsIm1pbnV0ZVRpbWUiLCJuZXd0aW1lIiwidG9UaW1lU3RyaW5nMiIsImhvdXIiLCJtaW51dGUiLCJhZGRBY3RpdmVWYWx1ZSIsInNldFByb2dyZXNzR2lmdHMiLCJhZGRBY3Rpdml0eU51bSIsImNoYW5nZVJlY29yZFN0YXRlIiwic3RhdGUiLCJzZXRNRDVDb2RlIiwiX2RhdGEiLCJnZXRNRDVDb2RlIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQ0FBLE1BQU0sQ0FBQ0MsV0FBVyxHQUFHQyxFQUFFLENBQUNDLElBQUksQ0FBQztFQUN6QkMsS0FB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QUMwRixHQUFHLENBQUNDLFlBQVksQ0FBQ0MsT0FBTyxDQUFDLHdCQUF3QixFQUFFTyxJQUFJLENBQUNDLFNBQVMsQ0FBQyxJQUFJLENBQUM5RCxVQUFVLENBQUMrQixXQUFXLENBQUMsQ0FBQztFQUN0RyxDQUFDO0VBQ0RzSCxnQkFBZ0IsV0FBQUEsaUJBQUN4QixNQUFNLEVBQUVlLE1BQU0sRUFBRTtJQUM3QixJQUFJLENBQUM1SSxVQUFVLENBQUNrQyxhQUFhLENBQUMyRixNQUFNLENBQUMsR0FBR2UsTUFBTTtJQUM5Q2xMLEVBQUUsQ0FBQzBGLEdBQUcsQ0FBQ0MsWUFBWSxDQUFDQyxPQUFPLENBQUMsMEJBQTBCLEVBQUVPLElBQUksQ0FBQ0MsU0FBUyxDQUFDLElBQUksQ0FBQzlELFVBQVUsQ0FBQ2tDLGFBQWEsQ0FBQyxDQUFDO0VBQzFHLENBQUM7RUFDRHVDLElBQUksV0FBQUEsS0FBQSxFQUFHO0lBQ0gvRyxFQUFFLENBQUMwRixHQUFHLENBQUNDLFlBQVksQ0FBQ0MsT0FBTyxDQUFDLHFCQUFxQixFQUFFTyxJQUFJLENBQUNDLFNBQVMsQ0FBQyxJQUFJLENBQUMzRixRQUFRLENBQUMsQ0FBQztFQUNyRixDQUFDO0VBQ0Q7RUFDQW9MLGlCQUFpQixXQUFBQSxrQkFBQ0MsS0FBSyxFQUFFO0lBQ3JCLElBQUksQ0FBQ3hKLFVBQVUsQ0FBQ3dDLFdBQVcsR0FBR2dILEtBQUs7RUFDdkMsQ0FBQztFQUNEQyxVQUFVLFdBQUFBLFdBQUNDLEtBQUssRUFBRTtJQUNkLElBQUksQ0FBQ3hMLE9BQU8sR0FBR3dMLEtBQUs7RUFDeEIsQ0FBQztFQUVEQyxVQUFVLFdBQUFBLFdBQUEsRUFBRztJQUNULE9BQU8sSUFBSSxDQUFDekwsT0FBTztFQUN2QjtBQUVKLENBQUMsQ0FBQyIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiLyoq5b2V5bGP54q25oCBICovXHJcbndpbmRvdy5SZWNvcmRTdGF0ZSA9IGNjLkVudW0oe1xyXG4gICAgUkVBRFk6IDAsXHJcbiAgICBSRUNPUkQ6IDEsXHJcbiAgICBQQVVTRTogMlxyXG59KTtcclxuY2MuQ2xhc3Moe1xyXG4gICAgbmFtZTogXCJEYXRhTWFuYWdlclwiLFxyXG5cclxuICAgIHByb3BlcnRpZXM6IHtcclxuICAgICAgICBNRDVDb2RlOiBudWxsLFxyXG4gICAgICAgIHVzZXJEYXRhOiB7XHJcbiAgICAgICAgICAgIGRlZmF1bHQ6IHt9LFxyXG4gICAgICAgIH0sXHJcbiAgICB9LFxyXG5cclxuICAgIGN0b3IoKSB7XHJcbiAgICAgICAgdGhpcy51c2VyRGF0YSA9IHtcclxuICAgICAgICAgICAgaXNGaXJzdFBsYXk6IHRydWUsXHJcbiAgICAgICAgICAgIHBsYXllck5hbWU6IFwiUGluZWFwcGxlXCIsXHJcbiAgICAgICAgICAgIGNvaW5OdW06IDAsXHJcbiAgICAgICAgICAgIGNob29zZWRTa2luSWQ6IDEsIC8vMjF+MzDmmK/ni6znq4vnmoRzcGluZeaWh+S7tlxyXG4gICAgICAgICAgICB1bkxvY2tlZFNraW5JZEFycjogWzFdLFxyXG5cclxuICAgICAgICAgICAgcGxheWVkVmlkZW9OdW06IDAsXHJcbiAgICAgICAgICAgIGhhdmVQaWVjZU51bToge1xyXG4gICAgICAgICAgICAgICAgMjY6IDAsXHJcbiAgICAgICAgICAgICAgICAyNzogMCxcclxuICAgICAgICAgICAgICAgIDI4OiAwLFxyXG4gICAgICAgICAgICAgICAgMjk6IDAsXHJcbiAgICAgICAgICAgICAgICAzMDogMCxcclxuICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgYm94MU5lZWRDb2luTnVtOiAxMDAsXHJcbiAgICAgICAgICAgIGJveDFSZXdhcmRDb2luTnVtOiBbNTAsIDE1MF0sXHJcbiAgICAgICAgICAgIGJveDJSZXdhcmRDb2luTnVtOiBbMjUwLCA1MDBdLFxyXG5cclxuICAgICAgICAgICAgLy/kuIvpnaLmmK/kurrnianln7rnoYDlsZ7mgKdcclxuICAgICAgICAgICAgYmFzZUhwOiAxMDAsXHJcbiAgICAgICAgICAgIGJhc2VEYW1hZ2U6IDEsXHJcbiAgICAgICAgICAgIGJhc2VDcml0OiAwLFxyXG4gICAgICAgICAgICBiYXNlU3BlZWQ6IDIwMCxcclxuICAgICAgICAgICAgYmFzZUNkOiAwLFxyXG4gICAgICAgICAgICBiYXNlRGVmOiAwLFxyXG4gICAgICAgICAgICBiYXNlUmVjb3Zlcnk6IDEsXHJcblxyXG4gICAgICAgICAgICAvL+S4i+mdouaYr+aImOe7qee7n+iuoVxyXG4gICAgICAgICAgICBhbERpZU51bTogMCxcclxuICAgICAgICAgICAgYWxsS2lsbE51bTogMCxcclxuICAgICAgICAgICAgYWxsUGxheU51bTogMCxcclxuICAgICAgICAgICAgd2luTnVtOiAwLFxyXG4gICAgICAgICAgICB0b3A1TnVtOiAwLFxyXG4gICAgICAgICAgICB3aW5SYXRlOiAwLFxyXG4gICAgICAgICAgICBrZDogMCxcclxuICAgICAgICAgICAgYXZnUmFuazogMCxcclxuICAgICAgICAgICAgbW9zdEtpbGw6IDAsXHJcbiAgICAgICAgICAgIGF2Z0xpZmVUaW1lOiAwLFxyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLmdsb2JhbERhdGEgPSB7XHJcbiAgICAgICAgICAgIGRheXM6IDEsXHJcbiAgICAgICAgICAgIGN1ckRhaWx5R290OiBmYWxzZSxcclxuXHJcbiAgICAgICAgICAgIHNob290SW50ZXJ2YWw6IDAsXHJcbiAgICAgICAgICAgIHJlbG9hZEludGVydmFsOiAwLFxyXG4gICAgICAgICAgICBtYXhBbW9OdW06IDIwLFxyXG4gICAgICAgICAgICBjdXJBbW9OdW06IDIwLFxyXG5cclxuICAgICAgICAgICAgbWF4SHA6IDEwMCxcclxuICAgICAgICAgICAgY3VySHA6IDEwMCxcclxuICAgICAgICAgICAgY3VyRGFtYWdlOiAwLFxyXG4gICAgICAgICAgICBjdXJDcml0OiAwLFxyXG4gICAgICAgICAgICBjdXJTcGVlZDogMjAwLFxyXG4gICAgICAgICAgICBjdXJDZDogMCxcclxuICAgICAgICAgICAgY3VyRGVmOiAwLFxyXG4gICAgICAgICAgICBjdXJSZWNvdmVyeTogMCxcclxuXHJcbiAgICAgICAgICAgIGFsbFJvbGVBcnI6IFtdLFxyXG4gICAgICAgICAgICBhbGxHdW5BcnI6IFtdLFxyXG4gICAgICAgICAgICBhbGxCb3hBcnI6IFtdLFxyXG4gICAgICAgICAgICBpc0luR2FtZTogZmFsc2UsLy/nlKjkuo7ljLrliIblh4blpIflnLrmma/lkozmuLjmiI/lnLrmma/vvIzlh4blpIflnLrmma/mmK/kuI3kvJrpgKDmiJDkvKTlrrPnmoTvvIzkuZ/kuI3mmL7npLrkuIDkuptVSVxyXG4gICAgICAgICAgICBpbkdhbWVLaWxsTnVtOiBbXSxcclxuICAgICAgICAgICAgZ2FzQ29uZmlnOiBudWxsLFxyXG4gICAgICAgICAgICBnZXRJdGVtQXR0ckFycjogW3tcclxuICAgICAgICAgICAgICAgIHJhbms6IDAsXHJcbiAgICAgICAgICAgICAgICBpdGVtOiBudWxsXHJcbiAgICAgICAgICAgIH0sIHtcclxuICAgICAgICAgICAgICAgIHJhbms6IDAsXHJcbiAgICAgICAgICAgICAgICBpdGVtOiBudWxsXHJcbiAgICAgICAgICAgIH0sIHtcclxuICAgICAgICAgICAgICAgIHJhbms6IDAsXHJcbiAgICAgICAgICAgICAgICBpdGVtOiBudWxsXHJcbiAgICAgICAgICAgIH0sIHtcclxuICAgICAgICAgICAgICAgIHJhbms6IDAsXHJcbiAgICAgICAgICAgICAgICBpdGVtOiBudWxsXHJcbiAgICAgICAgICAgIH1dLC8v5Lyk5a6z77yM6Ziy5b6h77yM56e76YCf77yM5pq05Ye7XHJcbiAgICAgICAgICAgIGVxdWlwSXRlbUF0dHI6IFswLCAwLCAwLCAwXSwvLyjoo4XlpIfluKbmnaXnmoTlsZ7mgKcp5Lyk5a6z77yM6Ziy5b6h77yM56e76YCf77yM5pq05Ye7XHJcblxyXG4gICAgICAgICAgICBsaWZlVGltZTogMCxcclxuXHJcblxyXG4gICAgICAgICAgICAvL+WcqOe6v+ebuOWFs1xyXG4gICAgICAgICAgICBvbkxpbmVUaW1lOiAwLC8v57Sv6K6h5Zyo57q/5pe26ZW/XHJcbiAgICAgICAgICAgIG9uTGluZUdpZnRzOiBbMiwgMiwgMl0sLy8w5pyq5a6M5oiQ77yMMeWPr+mihuWPlu+8jDLlt7Lpooblj5ZcclxuICAgICAgICAgICAgb25MaW5lR2lmdEN1ck51bTogMCwvL+W9k+WJjeS4gOaJueS7u+WKoeacgOWkp+mHkeW4geaVsOWSjOaJgOmcgOWcqOe6v+aXtumVvygrNSlcclxuXHJcbiAgICAgICAgICAgIC8v5rS76LeD55u45YWzXHJcbiAgICAgICAgICAgIGFjdGl2ZVZhbHVlOiAwLC8v5rS76LeD5YC8XHJcbiAgICAgICAgICAgIGFjdGl2aXR5R2lmdHM6IFsyLCAyLCAyXSwvLzDmnKrlrozmiJDvvIwx5Y+v6aKG5Y+W77yMMuW3sumihuWPllxyXG4gICAgICAgICAgICBhY3Rpdml0eU51bTogWzAsIDAsIDBdLC8v5b2T5YmN5LiJ5Liq5Lu75Yqh5a6M5oiQ5pWw6YePXHJcbiAgICAgICAgICAgIGFjdGl2aXR5Q3VyTnVtOiBbMCwgMCwgMF0sXHJcbiAgICAgICAgICAgIGFjdGl2aXR5Q3VyQ29pbjogWzAsIDAsIDBdLFxyXG5cclxuICAgICAgICAgICAgcHJvZ3Jlc3NHaWZ0czogWzAsIDAsIDAsIDBdLC8vMOaYr+acqui+vuaIkO+8jDHmmK/lj6/pooblj5bvvIwy5piv5bey6aKG5Y+WXHJcblxyXG4gICAgICAgICAgICBhY3Rpdml0eUFkZE51bTogWzEsIDMsIDFdLC8v5q+P6Zi25q615Lu75Yqh5aKe6YePXHJcbiAgICAgICAgICAgIGFjdGl2aXR5QWRkQ29pbjogWzUwLCAxMDAsIDEwMF0sLy/mr4/pmLbmrrXph5HluIHlop7ph49cclxuICAgICAgICAgICAgLy8vLy8vXHJcbiAgICAgICAgICAgIHBsYXllck5hbWVBcnI6IFtcclxuICAgICAgICAgICAgICAgIFwiSGFubmFoXCIsXHJcbiAgICAgICAgICAgICAgICBcIlN1bW1lclwiLFxyXG4gICAgICAgICAgICAgICAgXCJWaW9sZXRcIixcclxuICAgICAgICAgICAgICAgIFwiSGFuYVwiLFxyXG4gICAgICAgICAgICAgICAgXCJSYWluYm93XCIsXHJcbiAgICAgICAgICAgICAgICBcIlNreWVcIixcclxuICAgICAgICAgICAgICAgIFwiSmFzbWluZVwiLFxyXG4gICAgICAgICAgICAgICAgXCJDb3JhbFwiLFxyXG4gICAgICAgICAgICAgICAgXCJKdXN0aW5cIixcclxuICAgICAgICAgICAgICAgIFwiU3Rvcm1cIixcclxuICAgICAgICAgICAgICAgIFwiWWFuY3lcIixcclxuICAgICAgICAgICAgICAgIFwiSmlyb1wiLFxyXG4gICAgICAgICAgICAgICAgXCJTcHJpbmdcIixcclxuICAgICAgICAgICAgICAgIFwiUWlhbmFcIixcclxuICAgICAgICAgICAgICAgIFwiTWF4XCIsXHJcbiAgICAgICAgICAgICAgICBcIlRvcmlcIixcclxuICAgICAgICAgICAgICAgIFwiUnlhblwiLFxyXG4gICAgICAgICAgICAgICAgXCJTaGF3blwiLFxyXG4gICAgICAgICAgICAgICAgXCJDcnlzdGFsXCIsXHJcbiAgICAgICAgICAgICAgICBcIk5lb1wiLFxyXG4gICAgICAgICAgICAgICAgXCJZb25nXCIsXHJcbiAgICAgICAgICAgICAgICBcIlRpZ2VyXCIsXHJcbiAgICAgICAgICAgICAgICBcIkNoZXJyeVwiLFxyXG4gICAgICAgICAgICAgICAgXCJIYXJib3JcIixcclxuICAgICAgICAgICAgICAgIFwiUGVublwiLFxyXG4gICAgICAgICAgICAgICAgXCJIZWlkaVwiLFxyXG4gICAgICAgICAgICAgICAgXCJSYXltb25kXCIsXHJcbiAgICAgICAgICAgICAgICBcIlR5bGVyXCJdLFxyXG4gICAgICAgICAgICByZWNvcmRQYXRoOiBudWxsLFxyXG4gICAgICAgICAgICByZWNvcmRUaW1lcjogMCxcclxuICAgICAgICAgICAgcmVjb3JkU3RhdGU6IFJlY29yZFN0YXRlLlJFQURZLFxyXG4gICAgICAgIH1cclxuICAgICAgICAvL+earuiCpFxyXG4gICAgICAgIHRoaXMuanNvbkRhdGEgPSB7XHJcbiAgICAgICAgICAgIFNraW5zRGF0YTogW10sXHJcbiAgICAgICAgICAgIFdlYXBvbkRhdGE6IFtdLFxyXG4gICAgICAgICAgICBSb2JvdE5hbWU6IFtdXHJcbiAgICAgICAgfVxyXG4gICAgfSxcclxuICAgIGluaXRTb21lQXR0cigpIHtcclxuICAgICAgICBjYy5nYW1lLm9uKGNjLmdhbWUuRVZFTlRfSElERSwgKCkgPT4ge1xyXG4gICAgICAgICAgICBjb25zb2xlLmxvZyhcIui/m+WFpeWQjuWPsOWJjeWtmOWCqOS6huaVsOaNrlwiKTtcclxuICAgICAgICAgICAgY2Muc3lzLmxvY2FsU3RvcmFnZS5zZXRJdGVtKFwiRWF0Q2hpY2tlbl9vbkxpbmVUaW1lXCIsIHBhcnNlSW50KHRoaXMuZ2xvYmFsRGF0YS5vbkxpbmVUaW1lKSk7XHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIHZhciBnZXRTdGF0ZSA9IGNjLnN5cy5sb2NhbFN0b3JhZ2UuZ2V0SXRlbShcIkVhdENoaWNrZW5fZGFpbHlHb3RTdGF0ZVwiKTtcclxuICAgICAgICBpZiAoZ2V0U3RhdGUgPT0gXCJ0cnVlXCIgfHwgZ2V0U3RhdGUgPT0gdHJ1ZSkge1xyXG4gICAgICAgICAgICB0aGlzLmdsb2JhbERhdGEuY3VyRGFpbHlHb3QgPSB0cnVlXHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgdGhpcy5nbG9iYWxEYXRhLmN1ckRhaWx5R290ID0gZmFsc2VcclxuICAgICAgICB9XHJcbiAgICAgICAgdmFyIHRlbXBPbkxpbmV0aW1lID0gY2Muc3lzLmxvY2FsU3RvcmFnZS5nZXRJdGVtKFwiRWF0Q2hpY2tlbl9vbkxpbmVUaW1lXCIpXHJcbiAgICAgICAgaWYgKHRlbXBPbkxpbmV0aW1lID09IG51bGwgfHwgdGVtcE9uTGluZXRpbWUgPT0gdW5kZWZpbmVkIHx8IHRlbXBPbkxpbmV0aW1lID09IFwiXCIpIHtcclxuICAgICAgICAgICAgdGVtcE9uTGluZXRpbWUgPSAwXHJcbiAgICAgICAgICAgIGNjLnN5cy5sb2NhbFN0b3JhZ2Uuc2V0SXRlbShcIkVhdENoaWNrZW5fb25MaW5lVGltZVwiLCAwKVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIHRlbXBPbkxpbmV0aW1lID0gcGFyc2VJbnQodGVtcE9uTGluZXRpbWUpXHJcbiAgICAgICAgfVxyXG4gICAgICAgIHRoaXMuZ2xvYmFsRGF0YS5vbkxpbmVUaW1lID0gdGVtcE9uTGluZXRpbWVcclxuXHJcbiAgICAgICAgdmFyIHRlbXBPbkxpbmVHaWZ0cyA9IGNjLnN5cy5sb2NhbFN0b3JhZ2UuZ2V0SXRlbShcIkVhdENoaWNrZW5fb25MaW5lR2lmdHNcIilcclxuICAgICAgICBpZiAodGVtcE9uTGluZUdpZnRzID09IG51bGwgfHwgdGVtcE9uTGluZUdpZnRzID09IHVuZGVmaW5lZCB8fCB0ZW1wT25MaW5lR2lmdHMgPT0gXCJcIikge1xyXG4gICAgICAgICAgICB0ZW1wT25MaW5lR2lmdHMgPSBbMiwgMiwgMl1cclxuICAgICAgICAgICAgY2Muc3lzLmxvY2FsU3RvcmFnZS5zZXRJdGVtKFwiRWF0Q2hpY2tlbl9vbkxpbmVHaWZ0c1wiLCBKU09OLnN0cmluZ2lmeSh0ZW1wT25MaW5lR2lmdHMpKVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIHRlbXBPbkxpbmVHaWZ0cyA9IEpTT04ucGFyc2UodGVtcE9uTGluZUdpZnRzKVxyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLmdsb2JhbERhdGEub25MaW5lR2lmdHMgPSB0ZW1wT25MaW5lR2lmdHNcclxuXHJcblxyXG4gICAgICAgIHZhciB0ZW1wT25MaW5lR2lmdEN1ck51bSA9IGNjLnN5cy5sb2NhbFN0b3JhZ2UuZ2V0SXRlbShcIkVhdENoaWNrZW5fb25MaW5lR2lmdEN1ck51bVwiKVxyXG4gICAgICAgIGlmICh0ZW1wT25MaW5lR2lmdEN1ck51bSA9PSBudWxsIHx8IHRlbXBPbkxpbmVHaWZ0Q3VyTnVtID09IHVuZGVmaW5lZCB8fCB0ZW1wT25MaW5lR2lmdEN1ck51bSA9PSBcIlwiKSB7XHJcbiAgICAgICAgICAgIHRlbXBPbkxpbmVHaWZ0Q3VyTnVtID0gMFxyXG4gICAgICAgICAgICBjYy5zeXMubG9jYWxTdG9yYWdlLnNldEl0ZW0oXCJFYXRDaGlja2VuX29uTGluZUdpZnRDdXJOdW1cIiwgMClcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICB0ZW1wT25MaW5lR2lmdEN1ck51bSA9IHBhcnNlSW50KHRlbXBPbkxpbmVHaWZ0Q3VyTnVtKVxyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLmdsb2JhbERhdGEub25MaW5lR2lmdEN1ck51bSA9IHRlbXBPbkxpbmVHaWZ0Q3VyTnVtXHJcblxyXG5cclxuXHJcbiAgICAgICAgdmFyIHRlbXBhY3RpdmVWYWx1ZSA9IGNjLnN5cy5sb2NhbFN0b3JhZ2UuZ2V0SXRlbShcIkVhdENoaWNrZW5fYWN0aXZlVmFsdWVcIilcclxuICAgICAgICBpZiAodGVtcGFjdGl2ZVZhbHVlID09IG51bGwgfHwgdGVtcGFjdGl2ZVZhbHVlID09IHVuZGVmaW5lZCB8fCB0ZW1wYWN0aXZlVmFsdWUgPT0gXCJcIikge1xyXG4gICAgICAgICAgICB0ZW1wYWN0aXZlVmFsdWUgPSAwXHJcbiAgICAgICAgICAgIGNjLnN5cy5sb2NhbFN0b3JhZ2Uuc2V0SXRlbShcIkVhdENoaWNrZW5fYWN0aXZlVmFsdWVcIiwgMClcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICB0ZW1wYWN0aXZlVmFsdWUgPSBwYXJzZUludCh0ZW1wYWN0aXZlVmFsdWUpXHJcbiAgICAgICAgfVxyXG4gICAgICAgIHRoaXMuZ2xvYmFsRGF0YS5hY3RpdmVWYWx1ZSA9IHRlbXBhY3RpdmVWYWx1ZVxyXG5cclxuICAgICAgICB2YXIgdGVtcGFjdGl2aXR5R2lmdHMgPSBjYy5zeXMubG9jYWxTdG9yYWdlLmdldEl0ZW0oXCJFYXRDaGlja2VuX2FjdGl2aXR5R2lmdHNcIilcclxuICAgICAgICBpZiAodGVtcGFjdGl2aXR5R2lmdHMgPT0gbnVsbCB8fCB0ZW1wYWN0aXZpdHlHaWZ0cyA9PSB1bmRlZmluZWQgfHwgdGVtcGFjdGl2aXR5R2lmdHMgPT0gXCJcIikge1xyXG4gICAgICAgICAgICB0ZW1wYWN0aXZpdHlHaWZ0cyA9IFsyLCAyLCAyXVxyXG4gICAgICAgICAgICBjYy5zeXMubG9jYWxTdG9yYWdlLnNldEl0ZW0oXCJFYXRDaGlja2VuX2FjdGl2aXR5R2lmdHNcIiwgSlNPTi5zdHJpbmdpZnkodGVtcGFjdGl2aXR5R2lmdHMpKVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIHRlbXBhY3Rpdml0eUdpZnRzID0gSlNPTi5wYXJzZSh0ZW1wYWN0aXZpdHlHaWZ0cylcclxuICAgICAgICB9XHJcbiAgICAgICAgdGhpcy5nbG9iYWxEYXRhLmFjdGl2aXR5R2lmdHMgPSB0ZW1wYWN0aXZpdHlHaWZ0c1xyXG5cclxuICAgICAgICB2YXIgdGVtcGFjdGl2aXR5TnVtID0gY2Muc3lzLmxvY2FsU3RvcmFnZS5nZXRJdGVtKFwiRWF0Q2hpY2tlbl9hY3Rpdml0eU51bVwiKVxyXG4gICAgICAgIGlmICh0ZW1wYWN0aXZpdHlOdW0gPT0gbnVsbCB8fCB0ZW1wYWN0aXZpdHlOdW0gPT0gdW5kZWZpbmVkIHx8IHRlbXBhY3Rpdml0eU51bSA9PSBcIlwiKSB7XHJcbiAgICAgICAgICAgIHRlbXBhY3Rpdml0eU51bSA9IFswLCAwLCAwXVxyXG4gICAgICAgICAgICBjYy5zeXMubG9jYWxTdG9yYWdlLnNldEl0ZW0oXCJFYXRDaGlja2VuX2FjdGl2aXR5TnVtXCIsIEpTT04uc3RyaW5naWZ5KHRlbXBhY3Rpdml0eU51bSkpXHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgdGVtcGFjdGl2aXR5TnVtID0gSlNPTi5wYXJzZSh0ZW1wYWN0aXZpdHlOdW0pXHJcbiAgICAgICAgfVxyXG4gICAgICAgIHRoaXMuZ2xvYmFsRGF0YS5hY3Rpdml0eU51bSA9IHRlbXBhY3Rpdml0eU51bVxyXG5cclxuICAgICAgICB2YXIgdGVtcGFjdGl2aXR5Q3VyTnVtID0gY2Muc3lzLmxvY2FsU3RvcmFnZS5nZXRJdGVtKFwiRWF0Q2hpY2tlbl9hY3Rpdml0eUN1ck51bVwiKVxyXG4gICAgICAgIGlmICh0ZW1wYWN0aXZpdHlDdXJOdW0gPT0gbnVsbCB8fCB0ZW1wYWN0aXZpdHlDdXJOdW0gPT0gdW5kZWZpbmVkIHx8IHRlbXBhY3Rpdml0eUN1ck51bSA9PSBcIlwiKSB7XHJcbiAgICAgICAgICAgIHRlbXBhY3Rpdml0eUN1ck51bSA9IFswLCAwLCAwXVxyXG4gICAgICAgICAgICBjYy5zeXMubG9jYWxTdG9yYWdlLnNldEl0ZW0oXCJFYXRDaGlja2VuX2FjdGl2aXR5Q3VyTnVtXCIsIEpTT04uc3RyaW5naWZ5KHRlbXBhY3Rpdml0eUN1ck51bSkpXHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgdGVtcGFjdGl2aXR5Q3VyTnVtID0gSlNPTi5wYXJzZSh0ZW1wYWN0aXZpdHlDdXJOdW0pXHJcbiAgICAgICAgfVxyXG4gICAgICAgIHRoaXMuZ2xvYmFsRGF0YS5hY3Rpdml0eUN1ck51bSA9IHRlbXBhY3Rpdml0eUN1ck51bVxyXG5cclxuICAgICAgICB2YXIgdGVtcGFjdGl2aXR5Q3VyQ29pbiA9IGNjLnN5cy5sb2NhbFN0b3JhZ2UuZ2V0SXRlbShcIkVhdENoaWNrZW5fYWN0aXZpdHlDdXJDb2luXCIpXHJcbiAgICAgICAgaWYgKHRlbXBhY3Rpdml0eUN1ckNvaW4gPT0gbnVsbCB8fCB0ZW1wYWN0aXZpdHlDdXJDb2luID09IHVuZGVmaW5lZCB8fCB0ZW1wYWN0aXZpdHlDdXJDb2luID09IFwiXCIpIHtcclxuICAgICAgICAgICAgdGVtcGFjdGl2aXR5Q3VyQ29pbiA9IFswLCAwLCAwXVxyXG4gICAgICAgICAgICBjYy5zeXMubG9jYWxTdG9yYWdlLnNldEl0ZW0oXCJFYXRDaGlja2VuX2FjdGl2aXR5Q3VyQ29pblwiLCBKU09OLnN0cmluZ2lmeSh0ZW1wYWN0aXZpdHlDdXJDb2luKSlcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICB0ZW1wYWN0aXZpdHlDdXJDb2luID0gSlNPTi5wYXJzZSh0ZW1wYWN0aXZpdHlDdXJDb2luKVxyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLmdsb2JhbERhdGEuYWN0aXZpdHlDdXJDb2luID0gdGVtcGFjdGl2aXR5Q3VyQ29pblxyXG5cclxuICAgICAgICB2YXIgdGVtcHByb2dyZXNzR2lmdHMgPSBjYy5zeXMubG9jYWxTdG9yYWdlLmdldEl0ZW0oXCJFYXRDaGlja2VuX3Byb2dyZXNzR2lmdHNcIilcclxuICAgICAgICBpZiAodGVtcHByb2dyZXNzR2lmdHMgPT0gbnVsbCB8fCB0ZW1wcHJvZ3Jlc3NHaWZ0cyA9PSB1bmRlZmluZWQgfHwgdGVtcHByb2dyZXNzR2lmdHMgPT0gXCJcIikge1xyXG4gICAgICAgICAgICB0ZW1wcHJvZ3Jlc3NHaWZ0cyA9IFswLCAwLCAwLCAwXVxyXG4gICAgICAgICAgICBjYy5zeXMubG9jYWxTdG9yYWdlLnNldEl0ZW0oXCJFYXRDaGlja2VuX3Byb2dyZXNzR2lmdHNcIiwgSlNPTi5zdHJpbmdpZnkodGVtcHByb2dyZXNzR2lmdHMpKVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIHRlbXBwcm9ncmVzc0dpZnRzID0gSlNPTi5wYXJzZSh0ZW1wcHJvZ3Jlc3NHaWZ0cylcclxuICAgICAgICB9XHJcbiAgICAgICAgdGhpcy5nbG9iYWxEYXRhLnByb2dyZXNzR2lmdHMgPSB0ZW1wcHJvZ3Jlc3NHaWZ0c1xyXG5cclxuXHJcbiAgICAgICAgdGhpcy5nbG9iYWxEYXRhLmFsbFJvbGVBcnIgPSBbXVxyXG4gICAgICAgIHRoaXMuZ2xvYmFsRGF0YS5hbGxHdW5BcnIgPSBbXVxyXG4gICAgICAgIHRoaXMuZ2xvYmFsRGF0YS5hbGxCb3hBcnIgPSBbXVxyXG4gICAgICAgIHRoaXMuZ2xvYmFsRGF0YS5pbkdhbWVLaWxsTnVtID0gW11cclxuICAgICAgICB0aGlzLmdsb2JhbERhdGEuZ2FzQ29uZmlnID0gbnVsbFxyXG4gICAgICAgIHRoaXMuZ2xvYmFsRGF0YS5nZXRJdGVtQXR0ckFyciA9IFt7XHJcbiAgICAgICAgICAgIHJhbms6IDAsXHJcbiAgICAgICAgICAgIGl0ZW06IG51bGxcclxuICAgICAgICB9LCB7XHJcbiAgICAgICAgICAgIHJhbms6IDAsXHJcbiAgICAgICAgICAgIGl0ZW06IG51bGxcclxuICAgICAgICB9LCB7XHJcbiAgICAgICAgICAgIHJhbms6IDAsXHJcbiAgICAgICAgICAgIGl0ZW06IG51bGxcclxuICAgICAgICB9LCB7XHJcbiAgICAgICAgICAgIHJhbms6IDAsXHJcbiAgICAgICAgICAgIGl0ZW06IG51bGxcclxuICAgICAgICB9XS8v5Lyk5a6z77yM6Ziy5b6h77yM56e76YCf77yM5pq05Ye7XHJcbiAgICAgICAgdGhpcy5nbG9iYWxEYXRhLmVxdWlwSXRlbUF0dHIgPSBbMCwgMCwgMCwgMF1cclxuICAgICAgICB0aGlzLmdsb2JhbERhdGEubWF4SHAgPSB0aGlzLmdsb2JhbERhdGEuY3VySHAgPSB0aGlzLnVzZXJEYXRhLmJhc2VIcFxyXG4gICAgICAgIHRoaXMuZ2xvYmFsRGF0YS5jdXJEYW1hZ2UgPSB0aGlzLnVzZXJEYXRhLmJhc2VEYW1hZ2VcclxuICAgICAgICB0aGlzLmdsb2JhbERhdGEuY3VyQ3JpdCA9IHRoaXMudXNlckRhdGEuYmFzZUNyaXRcclxuICAgICAgICB0aGlzLmdsb2JhbERhdGEuY3VyU3BlZWQgPSB0aGlzLnVzZXJEYXRhLmJhc2VTcGVlZFxyXG4gICAgICAgIHRoaXMuZ2xvYmFsRGF0YS5jdXJDZCA9IHRoaXMudXNlckRhdGEuYmFzZUNkXHJcbiAgICAgICAgdGhpcy5nbG9iYWxEYXRhLmN1ckRlZiA9IHRoaXMudXNlckRhdGEuYmFzZURlZlxyXG4gICAgICAgIHRoaXMuZ2xvYmFsRGF0YS5jdXJSZWNvdmVyeSA9IHRoaXMudXNlckRhdGEuYmFzZVJlY292ZXJ5XHJcblxyXG4gICAgICAgIC8vIGZvciAobGV0IGkgPSAwOyBpIDwgMzA7IGkrKykge1xyXG4gICAgICAgIC8vICAgICB0aGlzLmdsb2JhbERhdGEuaW5HYW1lS2lsbE51bS5wdXNoKHtcclxuICAgICAgICAvLyAgICAgICAgIF9raWxsTnVtOiAwLFxyXG4gICAgICAgIC8vICAgICAgICAgX2JlbG9uZ05hbWU6IFwiXCJcclxuICAgICAgICAvLyAgICAgfSlcclxuICAgICAgICAvLyB9XHJcbiAgICB9LFxyXG4gICAgc2V0UGxheWVyTmFtZShfbmFtZSkge1xyXG4gICAgICAgIHRoaXMudXNlckRhdGEucGxheWVyTmFtZSA9IF9uYW1lXHJcbiAgICAgICAgdGhpcy5zYXZlKClcclxuICAgIH0sXHJcbiAgICBub3JtYWxpemVQbGF5ZXJOYW1lKCkge1xyXG4gICAgICAgIGlmICghdGhpcy51c2VyRGF0YS5wbGF5ZXJOYW1lIHx8IC9bXFx1NGUwMC1cXHU5ZmZmXS8udGVzdCh0aGlzLnVzZXJEYXRhLnBsYXllck5hbWUpKSB7XHJcbiAgICAgICAgICAgIHRoaXMuc2V0UGxheWVyTmFtZShUb29scy5nZXRSYW5kb21FbGVtZW50KHRoaXMuZ2xvYmFsRGF0YS5wbGF5ZXJOYW1lQXJyKSlcclxuICAgICAgICB9XHJcbiAgICB9LFxyXG4gICAgYWRkQ29pbihfbnVtKSB7XHJcbiAgICAgICAgdGhpcy51c2VyRGF0YS5jb2luTnVtICs9IF9udW1cclxuICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5lbWl0KEV2ZW50TmFtZXMuRVZFTlRfVVBEQVRFX0NPSU5fU0hPVylcclxuICAgICAgICB0aGlzLnNhdmUoKVxyXG4gICAgfSxcclxuICAgIHJlZHVjZUNvaW4oX251bSkge1xyXG4gICAgICAgIHZhciBhID0gdGhpcy51c2VyRGF0YS5jb2luTnVtIC0gX251bVxyXG4gICAgICAgIGlmIChhIDwgMCkge1xyXG4gICAgICAgICAgICByZXR1cm4gZmFsc2VcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICB0aGlzLnVzZXJEYXRhLmNvaW5OdW0gPSBhXHJcbiAgICAgICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLmVtaXQoRXZlbnROYW1lcy5FVkVOVF9VUERBVEVfQ09JTl9TSE9XKVxyXG4gICAgICAgICAgICB0aGlzLnNhdmUoKVxyXG4gICAgICAgICAgICByZXR1cm4gdHJ1ZVxyXG4gICAgICAgIH1cclxuICAgIH0sXHJcblxyXG4gICAgdW5Mb2NrU2tpbihfc2tpbklkKSB7XHJcbiAgICAgICAgaWYgKHRoaXMudXNlckRhdGEudW5Mb2NrZWRTa2luSWRBcnIuaW5kZXhPZihfc2tpbklkKSA9PSAtMSkge1xyXG4gICAgICAgICAgICB0aGlzLnVzZXJEYXRhLnVuTG9ja2VkU2tpbklkQXJyLnB1c2goX3NraW5JZClcclxuICAgICAgICB9XHJcbiAgICB9LFxyXG4gICAgYWRkUGllY2VOdW0oX3BpZWNlSW5kZXgsIF9udW0pIHtcclxuICAgICAgICB0aGlzLnVzZXJEYXRhLmhhdmVQaWVjZU51bVtfcGllY2VJbmRleF0gKz0gX251bVxyXG4gICAgICAgIHZhciBhcnIgPSBbMjYsIDI3LCAyOCwgMjksIDMwXVxyXG4gICAgICAgIGFyci5mb3JFYWNoKGluZGV4ID0+IHtcclxuICAgICAgICAgICAgaWYgKHRoaXMudXNlckRhdGEuaGF2ZVBpZWNlTnVtW2luZGV4XSA+PSB0aGlzLmdldFNraW5EYXRhQnlJZChpbmRleCkubmVlZHBpZWNlKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLnVuTG9ja1NraW4oaW5kZXgpXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9KTtcclxuICAgICAgICB0aGlzLnNhdmUoKVxyXG4gICAgfSxcclxuICAgIGFkZFBsYXllZFZpZGVvTnVtKCkge1xyXG4gICAgICAgIHRoaXMudXNlckRhdGEucGxheWVkVmlkZW9OdW0rK1xyXG4gICAgICAgIHZhciBhcnIgPSBbMjEsIDIyLCAyMywgMjQsIDI1XVxyXG4gICAgICAgIGFyci5mb3JFYWNoKGluZGV4ID0+IHtcclxuICAgICAgICAgICAgaWYgKHRoaXMudXNlckRhdGEucGxheWVkVmlkZW9OdW0gPj0gdGhpcy5nZXRTa2luRGF0YUJ5SWQoaW5kZXgpLm5lZWRnZW0pIHtcclxuICAgICAgICAgICAgICAgIHRoaXMudW5Mb2NrU2tpbihpbmRleClcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0pO1xyXG4gICAgICAgIHRoaXMuc2F2ZSgpXHJcbiAgICB9LFxyXG4gICAgZ2V0U2tpbkRhdGFCeUlkKF9za2luSWQpIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5qc29uRGF0YS5Ta2luc0RhdGFbX3NraW5JZCAtIDFdXHJcbiAgICB9LFxyXG5cclxuICAgIHNldENob29zZWRTa2luSWQoX3ZhbCkge1xyXG4gICAgICAgIChfdmFsID4gMzApICYmIChfdmFsID0gMSk7XHJcbiAgICAgICAgKF92YWwgPCAxKSAmJiAoX3ZhbCA9IDMwKTtcclxuICAgICAgICB0aGlzLnVzZXJEYXRhLmNob29zZWRTa2luSWQgPSBfdmFsXHJcbiAgICAgICAgdGhpcy5hZGRTa2luQXR0cigpXHJcbiAgICAgICAgdGhpcy5zYXZlKClcclxuICAgIH0sXHJcbiAgICBhZGRTa2luQXR0cigpIHtcclxuICAgICAgICB2YXIgY3VyU2tpbkRhdGEgPSB0aGlzLmdldFNraW5EYXRhQnlJZCh0aGlzLnVzZXJEYXRhLmNob29zZWRTa2luSWQpXHJcbiAgICAgICAgdGhpcy5nbG9iYWxEYXRhLm1heEhwID0gdGhpcy5nbG9iYWxEYXRhLmN1ckhwID0gdGhpcy51c2VyRGF0YS5iYXNlSHAgKyBNYXRoLmZsb29yKHRoaXMudXNlckRhdGEuYmFzZUhwICogKGN1clNraW5EYXRhLmF0dF9ocG1heCAvIDEwMCkpXHJcbiAgICAgICAgdGhpcy5nbG9iYWxEYXRhLmN1ckRhbWFnZSA9IHRoaXMudXNlckRhdGEuYmFzZURhbWFnZSArIGN1clNraW5EYXRhLmF0dF9kYW1hZ2UgLyAxMDBcclxuICAgICAgICB0aGlzLmdsb2JhbERhdGEuY3VyQ3JpdCA9IHRoaXMudXNlckRhdGEuYmFzZUNyaXQgKyBjdXJTa2luRGF0YS5hdHRfY3JpdCAvIDEwXHJcbiAgICAgICAgdGhpcy5nbG9iYWxEYXRhLmN1clNwZWVkID0gdGhpcy51c2VyRGF0YS5iYXNlU3BlZWQgKyBNYXRoLmZsb29yKHRoaXMudXNlckRhdGEuYmFzZVNwZWVkICogKGN1clNraW5EYXRhLmF0dF9zcGVlZCAvIDEwMCkpXHJcbiAgICAgICAgdGhpcy5nbG9iYWxEYXRhLmN1ckNkID0gdGhpcy51c2VyRGF0YS5iYXNlQ2QgKyBjdXJTa2luRGF0YS5hdHRfY2QgLyAxMDBcclxuICAgICAgICB0aGlzLmdsb2JhbERhdGEuY3VyRGVmID0gdGhpcy51c2VyRGF0YS5iYXNlRGVmICsgY3VyU2tpbkRhdGEuYXR0X2RlZmVuc2UgLyAxMDBcclxuICAgICAgICB0aGlzLmdsb2JhbERhdGEuY3VyUmVjb3ZlcnkgPSB0aGlzLnVzZXJEYXRhLmJhc2VSZWNvdmVyeSArIGN1clNraW5EYXRhLmF0dF9yZWNvdmVyeSAvIDEwMFxyXG4gICAgfSxcclxuICAgIGdldENob29zZWRTa2luSWQoKSB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMudXNlckRhdGEuY2hvb3NlZFNraW5JZFxyXG4gICAgfSxcclxuICAgIHJlZHVjZUhwKF9udW0pIHtcclxuICAgICAgICB2YXIgYSA9IHRoaXMuZ2xvYmFsRGF0YS5jdXJIcCAtIF9udW1cclxuICAgICAgICBpZiAoYSA8PSAwKSB7XHJcbiAgICAgICAgICAgIHRoaXMuZ2xvYmFsRGF0YS5jdXJIcCA9IDBcclxuICAgICAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIuZW1pdChFdmVudE5hbWVzLkVWRU5UX1VQREFURV9UT1BCQVJfU0hPVylcclxuICAgICAgICAgICAgcmV0dXJuIGZhbHNlXHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgdGhpcy5nbG9iYWxEYXRhLmN1ckhwID0gYVxyXG4gICAgICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5lbWl0KEV2ZW50TmFtZXMuRVZFTlRfVVBEQVRFX1RPUEJBUl9TSE9XKVxyXG4gICAgICAgICAgICByZXR1cm4gdHJ1ZVxyXG4gICAgICAgIH1cclxuICAgIH0sXHJcbiAgICBnZXRSZXN1bWVIZWFsdGhOdW0oKSB7XHJcbiAgICAgICAgcmV0dXJuIDEwICogdGhpcy5nbG9iYWxEYXRhLmN1clJlY292ZXJ5XHJcbiAgICB9LFxyXG4gICAgZ2V0U2tpbGxDRCgpIHtcclxuICAgICAgICByZXR1cm4gMTAgKiAoMSAtIHRoaXMuZ2xvYmFsRGF0YS5jdXJDZClcclxuICAgIH0sXHJcbiAgICBhZGRIcChfbnVtKSB7XHJcbiAgICAgICAgdmFyIGEgPSB0aGlzLmdsb2JhbERhdGEuY3VySHAgKyBfbnVtXHJcbiAgICAgICAgaWYgKGEgPiB0aGlzLmdsb2JhbERhdGEubWF4SHApIHtcclxuICAgICAgICAgICAgdGhpcy5nbG9iYWxEYXRhLmN1ckhwID0gdGhpcy5nbG9iYWxEYXRhLm1heEhwXHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgdGhpcy5nbG9iYWxEYXRhLmN1ckhwID0gYVxyXG4gICAgICAgIH1cclxuICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5lbWl0KEV2ZW50TmFtZXMuRVZFTlRfVVBEQVRFX1RPUEJBUl9TSE9XKVxyXG4gICAgfSxcclxuICAgIHJlZHVjZUFtbygpIHtcclxuICAgICAgICB2YXIgYSA9IHRoaXMuZ2xvYmFsRGF0YS5jdXJBbW9OdW0gLSAxXHJcbiAgICAgICAgaWYgKGEgPCAwKSB7XHJcbiAgICAgICAgICAgIHRoaXMuZ2xvYmFsRGF0YS5jdXJBbW9OdW0gPSAwXHJcbiAgICAgICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLmVtaXQoRXZlbnROYW1lcy5FVkVOVF9VUERBVEVfQU1PX1NIT1cpXHJcbiAgICAgICAgICAgIHJldHVybiBmYWxzZVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIHRoaXMuZ2xvYmFsRGF0YS5jdXJBbW9OdW0gPSBhXHJcbiAgICAgICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLmVtaXQoRXZlbnROYW1lcy5FVkVOVF9VUERBVEVfQU1PX1NIT1cpXHJcbiAgICAgICAgICAgIHJldHVybiB0cnVlXHJcbiAgICAgICAgfVxyXG4gICAgfSxcclxuICAgIHJlbG9hZEFtbygpIHtcclxuICAgICAgICB0aGlzLmdsb2JhbERhdGEuY3VyQW1vTnVtID0gdGhpcy5nbG9iYWxEYXRhLm1heEFtb051bVxyXG4gICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLmVtaXQoRXZlbnROYW1lcy5FVkVOVF9VUERBVEVfQU1PX1NIT1cpXHJcbiAgICB9LFxyXG4gICAgYWRkS2lsbE51bShfaW5kZXgsIF9iZWxvbmdOYW1lKSB7XHJcbiAgICAgICAgaWYgKF9pbmRleCA9PSAxKSB7XHJcbiAgICAgICAgICAgIF9pbmRleCA9IDBcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICBfaW5kZXggLT0gOVxyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLmdsb2JhbERhdGEuaW5HYW1lS2lsbE51bVtfaW5kZXhdLl9raWxsTnVtKytcclxuICAgICAgICB0aGlzLmdsb2JhbERhdGEuaW5HYW1lS2lsbE51bVtfaW5kZXhdLl9iZWxvbmdOYW1lID0gX2JlbG9uZ05hbWVcclxuICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5lbWl0KEV2ZW50TmFtZXMuRVZFTlRfVVBEQVRFX1JBTktfU0hPVylcclxuICAgICAgICByZXR1cm4gdGhpcy5nbG9iYWxEYXRhLmluR2FtZUtpbGxOdW1bX2luZGV4XS5fa2lsbE51bVxyXG4gICAgfSxcclxuICAgIGVxdWlwQm94SXRlbShfaW5kZXgpIHtcclxuICAgICAgICB2YXIgX3JhbmsgPSB0aGlzLmdsb2JhbERhdGEuZ2V0SXRlbUF0dHJBcnJbX2luZGV4XS5yYW5rICsgMVxyXG4gICAgICAgIHRoaXMuZ2xvYmFsRGF0YS5nZXRJdGVtQXR0ckFycltfaW5kZXhdID0ge1xyXG4gICAgICAgICAgICByYW5rOiBfcmFuayxcclxuICAgICAgICAgICAgaXRlbTogSXRlbUF0dHJbX2luZGV4XVtfcmFuayAtIDFdXHJcbiAgICAgICAgfVxyXG4gICAgICAgIC8vIHZhciBfbnVtID0gMVxyXG4gICAgICAgIC8vIGlmIChfaW5kZXggPT0gMykge1xyXG4gICAgICAgIC8vICAgICBfbnVtID0gMFxyXG4gICAgICAgIC8vIH1cclxuICAgICAgICB0aGlzLmdsb2JhbERhdGEuZXF1aXBJdGVtQXR0cltfaW5kZXhdID0gdGhpcy5nbG9iYWxEYXRhLmdldEl0ZW1BdHRyQXJyW19pbmRleF0uaXRlbS5hdHRyXHJcbiAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIuZW1pdChFdmVudE5hbWVzLkVWRU5UX1VQREFURV9TVEFSX1NIT1cpXHJcbiAgICB9LFxyXG4gICAgZ2V0RXF1aXBJdGVtQXR0cihfaW5kZXgpIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5nbG9iYWxEYXRhLmVxdWlwSXRlbUF0dHJbX2luZGV4XVxyXG4gICAgfSxcclxuICAgIGdldEVxdWlwU2hvd0F0dHIoKSB7XHJcbiAgICAgICAgdmFyIGFyciA9IFtdXHJcbiAgICAgICAgZm9yICh2YXIgaSBpbiB0aGlzLmdsb2JhbERhdGEuZ2V0SXRlbUF0dHJBcnIpIHtcclxuICAgICAgICAgICAgdmFyIF9yYW5rID0gdGhpcy5nbG9iYWxEYXRhLmdldEl0ZW1BdHRyQXJyW2ldLnJhbmtcclxuICAgICAgICAgICAgaWYgKF9yYW5rID09IDApIHtcclxuICAgICAgICAgICAgICAgIGFyci5wdXNoKG51bGwpXHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICBhcnIucHVzaCh0aGlzLmdsb2JhbERhdGEuZ2V0SXRlbUF0dHJBcnJbaV0pXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICAgICAgcmV0dXJuIGFyclxyXG4gICAgfSxcclxuICAgIGdldE9uTGluZUdpZnRzU3RhdGUoX2luZGV4KSB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMuZ2xvYmFsRGF0YS5vbkxpbmVHaWZ0c1tfaW5kZXhdXHJcbiAgICB9LFxyXG4gICAgZ2V0QWN0aXZpdHlHaWZ0c1N0YXRlKF9pbmRleCkge1xyXG4gICAgICAgIHJldHVybiB0aGlzLmdsb2JhbERhdGEuYWN0aXZpdHlHaWZ0c1tfaW5kZXhdXHJcbiAgICB9LFxyXG4gICAgc2V0T25MaW5lR2lmdHNTdGF0ZShfaW5kZXgsIF9zdGF0ZSkge1xyXG4gICAgICAgIHRoaXMuZ2xvYmFsRGF0YS5vbkxpbmVHaWZ0c1tfaW5kZXhdID0gX3N0YXRlXHJcbiAgICAgICAgY2Muc3lzLmxvY2FsU3RvcmFnZS5zZXRJdGVtKFwiRWF0Q2hpY2tlbl9vbkxpbmVHaWZ0c1wiLCBKU09OLnN0cmluZ2lmeSh0aGlzLmdsb2JhbERhdGEub25MaW5lR2lmdHMpKVxyXG4gICAgfSxcclxuICAgIHNldEFjdGl2aXR5R2lmdHNTdGF0ZShfaW5kZXgsIF9zdGF0ZSkge1xyXG4gICAgICAgIHRoaXMuZ2xvYmFsRGF0YS5hY3Rpdml0eUdpZnRzW19pbmRleF0gPSBfc3RhdGVcclxuICAgICAgICBjYy5zeXMubG9jYWxTdG9yYWdlLnNldEl0ZW0oXCJFYXRDaGlja2VuX2FjdGl2aXR5R2lmdHNcIiwgSlNPTi5zdHJpbmdpZnkodGhpcy5nbG9iYWxEYXRhLmFjdGl2aXR5R2lmdHMpKVxyXG4gICAgfSxcclxuICAgIGdldE9ubGluZVRpbWVNaW51dGUoKSB7XHJcbiAgICAgICAgdmFyIG1pbnV0ZVRpbWUgPSAwXHJcbiAgICAgICAgdmFyIG5ld3RpbWUgPSBUb29scy50b1RpbWVTdHJpbmcyKHRoaXMuZ2xvYmFsRGF0YS5vbkxpbmVUaW1lKVxyXG4gICAgICAgIG1pbnV0ZVRpbWUgPSBNYXRoLmZsb29yKG5ld3RpbWUuaG91ciAqIDYwICsgbmV3dGltZS5taW51dGUpXHJcbiAgICAgICAgcmV0dXJuIG1pbnV0ZVRpbWVcclxuICAgIH0sXHJcbiAgICBhZGRBY3RpdmVWYWx1ZShfbnVtKSB7XHJcbiAgICAgICAgdmFyIGEgPSB0aGlzLmdsb2JhbERhdGEuYWN0aXZlVmFsdWUgKyBfbnVtXHJcbiAgICAgICAgaWYgKGEgPiAxMjApIHtcclxuICAgICAgICAgICAgYSA9IDEyMFxyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLmdsb2JhbERhdGEuYWN0aXZlVmFsdWUgPSBhXHJcbiAgICAgICAgdmFyIGFyciA9IFszMCwgNjAsIDkwLCAxMjBdXHJcbiAgICAgICAgZm9yICh2YXIgaSBpbiBhcnIpIHtcclxuICAgICAgICAgICAgaWYgKHRoaXMuZ2xvYmFsRGF0YS5wcm9ncmVzc0dpZnRzW2ldID09IDApIHtcclxuICAgICAgICAgICAgICAgIGlmICh0aGlzLmdsb2JhbERhdGEuYWN0aXZlVmFsdWUgPj0gYXJyW2ldKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5zZXRQcm9ncmVzc0dpZnRzKGksIDEpXHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICAgICAgY2Muc3lzLmxvY2FsU3RvcmFnZS5zZXRJdGVtKFwiRWF0Q2hpY2tlbl9hY3RpdmVWYWx1ZVwiLCB0aGlzLmdsb2JhbERhdGEuYWN0aXZlVmFsdWUpXHJcbiAgICB9LFxyXG4gICAgYWRkQWN0aXZpdHlOdW0oX2luZGV4LCBfbnVtKSB7IC8v5pu05paw5a+55bqU5Lu75Yqh5a6M5oiQ5pWw6YePXHJcbiAgICAgICAgdGhpcy5nbG9iYWxEYXRhLmFjdGl2aXR5TnVtW19pbmRleF0gKz0gX251bVxyXG4gICAgICAgIGNjLnN5cy5sb2NhbFN0b3JhZ2Uuc2V0SXRlbShcIkVhdENoaWNrZW5fYWN0aXZpdHlOdW1cIiwgSlNPTi5zdHJpbmdpZnkodGhpcy5nbG9iYWxEYXRhLmFjdGl2aXR5TnVtKSlcclxuICAgIH0sXHJcbiAgICBzZXRQcm9ncmVzc0dpZnRzKF9pbmRleCwgX3N0YXRlKSB7XHJcbiAgICAgICAgdGhpcy5nbG9iYWxEYXRhLnByb2dyZXNzR2lmdHNbX2luZGV4XSA9IF9zdGF0ZVxyXG4gICAgICAgIGNjLnN5cy5sb2NhbFN0b3JhZ2Uuc2V0SXRlbShcIkVhdENoaWNrZW5fcHJvZ3Jlc3NHaWZ0c1wiLCBKU09OLnN0cmluZ2lmeSh0aGlzLmdsb2JhbERhdGEucHJvZ3Jlc3NHaWZ0cykpXHJcbiAgICB9LFxyXG4gICAgc2F2ZSgpIHtcclxuICAgICAgICBjYy5zeXMubG9jYWxTdG9yYWdlLnNldEl0ZW0oXCJFYXRDaGlja2VuX1VzZXJEYXRhXCIsIEpTT04uc3RyaW5naWZ5KHRoaXMudXNlckRhdGEpKVxyXG4gICAgfSxcclxuICAgIC8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy/kuIvljZblvITmmK/pgJrnlKjnmoRcclxuICAgIGNoYW5nZVJlY29yZFN0YXRlKHN0YXRlKSB7XHJcbiAgICAgICAgdGhpcy5nbG9iYWxEYXRhLnJlY29yZFN0YXRlID0gc3RhdGVcclxuICAgIH0sXHJcbiAgICBzZXRNRDVDb2RlKF9kYXRhKSB7XHJcbiAgICAgICAgdGhpcy5NRDVDb2RlID0gX2RhdGFcclxuICAgIH0sXHJcblxyXG4gICAgZ2V0TUQ1Q29kZSgpIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5NRDVDb2RlXHJcbiAgICB9LFxyXG5cclxufSk7XHJcbiJdfQ==