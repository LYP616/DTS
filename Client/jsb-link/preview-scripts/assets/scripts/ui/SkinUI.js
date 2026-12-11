
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/ui/SkinUI.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '8453a9XdO5IP5zIjb1wltqu', 'SkinUI');
// scripts/ui/SkinUI.js

"use strict";

var Utils = require("Utils");
cc.Class({
  "extends": cc.Component,
  properties: {
    scrollView: cc.ScrollView,
    itemPrefab: cc.Prefab,
    coinUI: cc.Label,
    onceClick: {
      "default": true,
      visible: false
    }
  },
  onLoad: function onLoad() {
    GameApp.eventManager.on(EventNames.EVENT_UPDATE_COIN_SHOW, this.updateCoinShow.bind(this));
    this.initData();
    this.updateCoinShow();
  },
  onDestroy: function onDestroy() {
    GameApp.eventManager.removeListener(EventNames.EVENT_UPDATE_COIN_SHOW);
  },
  initData: function initData() {
    var _this = this;
    this.scrollView.content.removeAllChildren();
    var i = 0;
    GameApp.dataManager.jsonData.SkinsData.forEach(function (skinData) {
      _this.scheduleOnce(function () {
        var item = cc.instantiate(_this.itemPrefab);
        _this.scrollView.content.addChild(item);
        item.getComponent("SkinItem").init(skinData);
      }, i += 0.05);
    });
  },
  updateCoinShow: function updateCoinShow() {
    this.coinUI.string = GameApp.dataManager.userData.coinNum;
  },
  coinBtnClick: function coinBtnClick() {
    if (window.wx) {
      GameApp.uiManager.showToast("Coming Soon!");
      return;
    }
    if (!this.onceClick) return;
    this.onceClick = false;
    GameApp.audioManager.playEffect('click');
    var self = this;
    if (window.tt) {
      Utils.addVideo("addVideo", function () {
        //看完了
        self.onceClick = true;
        GameApp.uiManager.showToast("Received 500 coins");
        GameApp.dataManager.addCoin(500);
        self.updateCoinShow();
      }, function (_info) {
        //没看完
        self.onceClick = true;
        _info ? GameApp.uiManager.showToast(_info) : GameApp.uiManager.showToast("Video not finished!");
      });
    } else {
      self.onceClick = true;
      GameApp.uiManager.showToast("Not on device, received 500 coins");
      GameApp.dataManager.addCoin(500);
      self.updateCoinShow();
    }
  },
  backBtnClick: function backBtnClick() {
    GameApp.audioManager.playEffect('click');
    GameApp.uiManager.showUI('LoginUI');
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcdWlcXFNraW5VSS5qcyJdLCJuYW1lcyI6WyJVdGlscyIsInJlcXVpcmUiLCJjYyIsIkNsYXNzIiwiQ29tcG9uZW50IiwicHJvcGVydGllcyIsInNjcm9sbFZpZXciLCJTY3JvbGxWaWV3IiwiaXRlbVByZWZhYiIsIlByZWZhYiIsImNvaW5VSSIsIkxhYmVsIiwib25jZUNsaWNrIiwidmlzaWJsZSIsIm9uTG9hZCIsIkdhbWVBcHAiLCJldmVudE1hbmFnZXIiLCJvbiIsIkV2ZW50TmFtZXMiLCJFVkVOVF9VUERBVEVfQ09JTl9TSE9XIiwidXBkYXRlQ29pblNob3ciLCJiaW5kIiwiaW5pdERhdGEiLCJvbkRlc3Ryb3kiLCJyZW1vdmVMaXN0ZW5lciIsIl90aGlzIiwiY29udGVudCIsInJlbW92ZUFsbENoaWxkcmVuIiwiaSIsImRhdGFNYW5hZ2VyIiwianNvbkRhdGEiLCJTa2luc0RhdGEiLCJmb3JFYWNoIiwic2tpbkRhdGEiLCJzY2hlZHVsZU9uY2UiLCJpdGVtIiwiaW5zdGFudGlhdGUiLCJhZGRDaGlsZCIsImdldENvbXBvbmVudCIsImluaXQiLCJzdHJpbmciLCJ1c2VyRGF0YSIsImNvaW5OdW0iLCJjb2luQnRuQ2xpY2siLCJ3aW5kb3ciLCJ3eCIsInVpTWFuYWdlciIsInNob3dUb2FzdCIsImF1ZGlvTWFuYWdlciIsInBsYXlFZmZlY3QiLCJzZWxmIiwidHQiLCJhZGRWaWRlbyIsImFkZENvaW4iLCJfaW5mbyIsImJhY2tCdG5DbGljayIsInNob3dVSSJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxJQUFNQSxLQUFLLEdBQUdDLE9BQU8sQ0FBQyxPQUFPLENBQUM7QUFFOUJDLEVBQUUsQ0FBQ0MsS0FBSyxDQUFDO0VBQ0wsV0FBU0QsRUFBRSxDQUFDRSxTQUFTO0VBRXJCQyxVQUFVLEVBQUU7SUFDUkMsVUFBVSxFQUFFSixFQUFFLENBQUNLLFVBQVU7SUFDekJDLFVBQVUsRUFBRU4sRUFBRSxDQUFDTyxNQUFNO0lBQ3JCQyxNQUFNLEVBQUVSLEVBQUUsQ0FBQ1MsS0FBSztJQUNoQkMsU0FBUyxFQUFFO01BQ1AsV0FBUyxJQUFJO01BQ2JDLE9BQU8sRUFBRTtJQUNiO0VBQ0osQ0FBQztFQUdEQyxNQUFNLFdBQUFBLE9BQUEsRUFBRztJQUNMQyxPQUFPLENBQUNDLFlBQVksQ0FBQ0MsRUFBRSxDQUFDQyxVQUFVLENBQUNDLHNCQUFzQixFQUFFLElBQUksQ0FBQ0MsY0FBYyxDQUFDQyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUM7SUFDMUYsSUFBSSxDQUFDQyxRQUFRLEVBQUU7SUFDZixJQUFJLENBQUNGLGNBQWMsRUFBRTtFQUV6QixDQUFDO0VBQ0RHLFNBQVMsV0FBQUEsVUFBQSxFQUFHO0lBQ1JSLE9BQU8sQ0FBQ0MsWUFBWSxDQUFDUSxjQUFjLENBQUNOLFVBQVUsQ0FBQ0Msc0JBQXNCLENBQUM7RUFDMUUsQ0FBQztFQUNERyxRQUFRLFdBQUFBLFNBQUEsRUFBRztJQUFBLElBQUFHLEtBQUE7SUFDUCxJQUFJLENBQUNuQixVQUFVLENBQUNvQixPQUFPLENBQUNDLGlCQUFpQixFQUFFO0lBQzNDLElBQUlDLENBQUMsR0FBRyxDQUFDO0lBQ1RiLE9BQU8sQ0FBQ2MsV0FBVyxDQUFDQyxRQUFRLENBQUNDLFNBQVMsQ0FBQ0MsT0FBTyxDQUFDLFVBQUFDLFFBQVEsRUFBSTtNQUN2RFIsS0FBSSxDQUFDUyxZQUFZLENBQUMsWUFBTTtRQUNwQixJQUFJQyxJQUFJLEdBQUdqQyxFQUFFLENBQUNrQyxXQUFXLENBQUNYLEtBQUksQ0FBQ2pCLFVBQVUsQ0FBQztRQUMxQ2lCLEtBQUksQ0FBQ25CLFVBQVUsQ0FBQ29CLE9BQU8sQ0FBQ1csUUFBUSxDQUFDRixJQUFJLENBQUM7UUFDdENBLElBQUksQ0FBQ0csWUFBWSxDQUFDLFVBQVUsQ0FBQyxDQUFDQyxJQUFJLENBQUNOLFFBQVEsQ0FBQztNQUNoRCxDQUFDLEVBQUVMLENBQUMsSUFBSSxJQUFJLENBQUM7SUFDakIsQ0FBQyxDQUFDO0VBQ04sQ0FBQztFQUNEUixjQUFjLFdBQUFBLGVBQUEsRUFBRztJQUNiLElBQUksQ0FBQ1YsTUFBTSxDQUFDOEIsTUFBTSxHQUFHekIsT0FBTyxDQUFDYyxXQUFXLENBQUNZLFFBQVEsQ0FBQ0MsT0FBTztFQUM3RCxDQUFDO0VBQ0RDLFlBQVksV0FBQUEsYUFBQSxFQUFHO0lBQ1gsSUFBSUMsTUFBTSxDQUFDQyxFQUFFLEVBQUU7TUFDWDlCLE9BQU8sQ0FBQytCLFNBQVMsQ0FBQ0MsU0FBUyxDQUFDLGNBQWMsQ0FBQztNQUMzQztJQUNKO0lBQ0EsSUFBSSxDQUFDLElBQUksQ0FBQ25DLFNBQVMsRUFBRTtJQUNyQixJQUFJLENBQUNBLFNBQVMsR0FBRyxLQUFLO0lBQ3RCRyxPQUFPLENBQUNpQyxZQUFZLENBQUNDLFVBQVUsQ0FBQyxPQUFPLENBQUM7SUFDeEMsSUFBSUMsSUFBSSxHQUFHLElBQUk7SUFFZixJQUFJTixNQUFNLENBQUNPLEVBQUUsRUFBRTtNQUNYbkQsS0FBSyxDQUFDb0QsUUFBUSxDQUFDLFVBQVUsRUFBRSxZQUFZO1FBQUU7UUFDckNGLElBQUksQ0FBQ3RDLFNBQVMsR0FBRyxJQUFJO1FBQ3JCRyxPQUFPLENBQUMrQixTQUFTLENBQUNDLFNBQVMsQ0FBQyxvQkFBb0IsQ0FBQztRQUNqRGhDLE9BQU8sQ0FBQ2MsV0FBVyxDQUFDd0IsT0FBTyxDQUFDLEdBQUcsQ0FBQztRQUNoQ0gsSUFBSSxDQUFDOUIsY0FBYyxFQUFFO01BQ3pCLENBQUMsRUFBRSxVQUFVa0MsS0FBSyxFQUFFO1FBQUU7UUFDbEJKLElBQUksQ0FBQ3RDLFNBQVMsR0FBRyxJQUFJO1FBQ3JCMEMsS0FBSyxHQUFHdkMsT0FBTyxDQUFDK0IsU0FBUyxDQUFDQyxTQUFTLENBQUNPLEtBQUssQ0FBQyxHQUFHdkMsT0FBTyxDQUFDK0IsU0FBUyxDQUFDQyxTQUFTLENBQUMscUJBQXFCLENBQUM7TUFDbkcsQ0FBQyxDQUFDO0lBQ04sQ0FBQyxNQUFNO01BQ0hHLElBQUksQ0FBQ3RDLFNBQVMsR0FBRyxJQUFJO01BQ3JCRyxPQUFPLENBQUMrQixTQUFTLENBQUNDLFNBQVMsQ0FBQyxtQ0FBbUMsQ0FBQztNQUNoRWhDLE9BQU8sQ0FBQ2MsV0FBVyxDQUFDd0IsT0FBTyxDQUFDLEdBQUcsQ0FBQztNQUNoQ0gsSUFBSSxDQUFDOUIsY0FBYyxFQUFFO0lBQ3pCO0VBRUosQ0FBQztFQUNEbUMsWUFBWSxXQUFBQSxhQUFBLEVBQUc7SUFDWHhDLE9BQU8sQ0FBQ2lDLFlBQVksQ0FBQ0MsVUFBVSxDQUFDLE9BQU8sQ0FBQztJQUN4Q2xDLE9BQU8sQ0FBQytCLFNBQVMsQ0FBQ1UsTUFBTSxDQUFDLFNBQVMsQ0FBQztFQUN2QztBQUVKLENBQUMsQ0FBQyIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiY29uc3QgVXRpbHMgPSByZXF1aXJlKFwiVXRpbHNcIilcclxuXHJcbmNjLkNsYXNzKHtcclxuICAgIGV4dGVuZHM6IGNjLkNvbXBvbmVudCxcclxuXHJcbiAgICBwcm9wZXJ0aWVzOiB7XHJcbiAgICAgICAgc2Nyb2xsVmlldzogY2MuU2Nyb2xsVmlldyxcclxuICAgICAgICBpdGVtUHJlZmFiOiBjYy5QcmVmYWIsXHJcbiAgICAgICAgY29pblVJOiBjYy5MYWJlbCxcclxuICAgICAgICBvbmNlQ2xpY2s6IHtcclxuICAgICAgICAgICAgZGVmYXVsdDogdHJ1ZSxcclxuICAgICAgICAgICAgdmlzaWJsZTogZmFsc2VcclxuICAgICAgICB9XHJcbiAgICB9LFxyXG5cclxuXHJcbiAgICBvbkxvYWQoKSB7XHJcbiAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIub24oRXZlbnROYW1lcy5FVkVOVF9VUERBVEVfQ09JTl9TSE9XLCB0aGlzLnVwZGF0ZUNvaW5TaG93LmJpbmQodGhpcykpXHJcbiAgICAgICAgdGhpcy5pbml0RGF0YSgpXHJcbiAgICAgICAgdGhpcy51cGRhdGVDb2luU2hvdygpXHJcblxyXG4gICAgfSxcclxuICAgIG9uRGVzdHJveSgpIHtcclxuICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5yZW1vdmVMaXN0ZW5lcihFdmVudE5hbWVzLkVWRU5UX1VQREFURV9DT0lOX1NIT1cpXHJcbiAgICB9LFxyXG4gICAgaW5pdERhdGEoKSB7XHJcbiAgICAgICAgdGhpcy5zY3JvbGxWaWV3LmNvbnRlbnQucmVtb3ZlQWxsQ2hpbGRyZW4oKVxyXG4gICAgICAgIHZhciBpID0gMFxyXG4gICAgICAgIEdhbWVBcHAuZGF0YU1hbmFnZXIuanNvbkRhdGEuU2tpbnNEYXRhLmZvckVhY2goc2tpbkRhdGEgPT4ge1xyXG4gICAgICAgICAgICB0aGlzLnNjaGVkdWxlT25jZSgoKSA9PiB7XHJcbiAgICAgICAgICAgICAgICB2YXIgaXRlbSA9IGNjLmluc3RhbnRpYXRlKHRoaXMuaXRlbVByZWZhYilcclxuICAgICAgICAgICAgICAgIHRoaXMuc2Nyb2xsVmlldy5jb250ZW50LmFkZENoaWxkKGl0ZW0pXHJcbiAgICAgICAgICAgICAgICBpdGVtLmdldENvbXBvbmVudChcIlNraW5JdGVtXCIpLmluaXQoc2tpbkRhdGEpXHJcbiAgICAgICAgICAgIH0sIGkgKz0gMC4wNSlcclxuICAgICAgICB9KTtcclxuICAgIH0sXHJcbiAgICB1cGRhdGVDb2luU2hvdygpIHtcclxuICAgICAgICB0aGlzLmNvaW5VSS5zdHJpbmcgPSBHYW1lQXBwLmRhdGFNYW5hZ2VyLnVzZXJEYXRhLmNvaW5OdW1cclxuICAgIH0sXHJcbiAgICBjb2luQnRuQ2xpY2soKSB7XHJcbiAgICAgICAgaWYgKHdpbmRvdy53eCkge1xyXG4gICAgICAgICAgICBHYW1lQXBwLnVpTWFuYWdlci5zaG93VG9hc3QoXCJDb21pbmcgU29vbiFcIilcclxuICAgICAgICAgICAgcmV0dXJuXHJcbiAgICAgICAgfVxyXG4gICAgICAgIGlmICghdGhpcy5vbmNlQ2xpY2spIHJldHVybjtcclxuICAgICAgICB0aGlzLm9uY2VDbGljayA9IGZhbHNlXHJcbiAgICAgICAgR2FtZUFwcC5hdWRpb01hbmFnZXIucGxheUVmZmVjdCgnY2xpY2snKVxyXG4gICAgICAgIHZhciBzZWxmID0gdGhpc1xyXG5cclxuICAgICAgICBpZiAod2luZG93LnR0KSB7XHJcbiAgICAgICAgICAgIFV0aWxzLmFkZFZpZGVvKFwiYWRkVmlkZW9cIiwgZnVuY3Rpb24gKCkgeyAvL+eci+WujOS6hlxyXG4gICAgICAgICAgICAgICAgc2VsZi5vbmNlQ2xpY2sgPSB0cnVlXHJcbiAgICAgICAgICAgICAgICBHYW1lQXBwLnVpTWFuYWdlci5zaG93VG9hc3QoXCJSZWNlaXZlZCA1MDAgY29pbnNcIilcclxuICAgICAgICAgICAgICAgIEdhbWVBcHAuZGF0YU1hbmFnZXIuYWRkQ29pbig1MDApXHJcbiAgICAgICAgICAgICAgICBzZWxmLnVwZGF0ZUNvaW5TaG93KClcclxuICAgICAgICAgICAgfSwgZnVuY3Rpb24gKF9pbmZvKSB7IC8v5rKh55yL5a6MXHJcbiAgICAgICAgICAgICAgICBzZWxmLm9uY2VDbGljayA9IHRydWVcclxuICAgICAgICAgICAgICAgIF9pbmZvID8gR2FtZUFwcC51aU1hbmFnZXIuc2hvd1RvYXN0KF9pbmZvKSA6IEdhbWVBcHAudWlNYW5hZ2VyLnNob3dUb2FzdChcIlZpZGVvIG5vdCBmaW5pc2hlZCFcIilcclxuICAgICAgICAgICAgfSlcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICBzZWxmLm9uY2VDbGljayA9IHRydWVcclxuICAgICAgICAgICAgR2FtZUFwcC51aU1hbmFnZXIuc2hvd1RvYXN0KFwiTm90IG9uIGRldmljZSwgcmVjZWl2ZWQgNTAwIGNvaW5zXCIpXHJcbiAgICAgICAgICAgIEdhbWVBcHAuZGF0YU1hbmFnZXIuYWRkQ29pbig1MDApXHJcbiAgICAgICAgICAgIHNlbGYudXBkYXRlQ29pblNob3coKVxyXG4gICAgICAgIH1cclxuXHJcbiAgICB9LFxyXG4gICAgYmFja0J0bkNsaWNrKCkge1xyXG4gICAgICAgIEdhbWVBcHAuYXVkaW9NYW5hZ2VyLnBsYXlFZmZlY3QoJ2NsaWNrJylcclxuICAgICAgICBHYW1lQXBwLnVpTWFuYWdlci5zaG93VUkoJ0xvZ2luVUknKVxyXG4gICAgfSxcclxuXHJcbn0pO1xyXG4iXX0=