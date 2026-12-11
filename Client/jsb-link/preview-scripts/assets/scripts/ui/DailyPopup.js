
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/ui/DailyPopup.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '3aba0X4OkJLfae48HsS/dWc', 'DailyPopup');
// scripts/ui/DailyPopup.js

"use strict";

var Utils = require("Utils");
cc.Class({
  "extends": cc.Component,
  properties: {
    dailyGroup: cc.Node,
    dailyGotNum: {
      "default": 0,
      type: cc.number,
      visible: false
    },
    closeBtn: cc.Node,
    onceClick: true
  },
  onLoad: function onLoad() {
    this.dailyGotNum = cc.sys.localStorage.getItem("EatChicken_dailyGotNum");
    if (this.dailyGotNum == null || this.dailyGotNum == undefined || this.dailyGotNum == "") {
      this.dailyGotNum = 0;
      cc.sys.localStorage.setItem("EatChicken_dailyGotNum", 0);
    } else {
      this.dailyGotNum = parseInt(this.dailyGotNum);
    }
    this.initShow();
    var show = cc.sequence(cc.delayTime(3), cc.scaleTo(0.3, 1));
    this.closeBtn.runAction(show);
    if (GameApp.dataManager.globalData.curDailyGot) {
      this.dailyGroup.children[this.dailyGotNum - 1].getComponent(cc.Button).interactable = false;
      this.dailyGroup.children[this.dailyGotNum - 1].children[0].active = true;
    } else {
      this.dailyGroup.children[this.dailyGotNum].children[0].active = true;
    }
  },
  initShow: function initShow() {
    if (this.dailyGotNum > 0) {
      for (var i = 0; i < this.dailyGotNum; i++) {
        this.dailyGroup.children[i].children[1].runAction(cc.scaleTo(0.5, 1).easing(cc.easeBackOut()));
      }
    }
  },
  // sureBtnClick() {
  //     if (!this.onceClick) return
  //     this.onceClick = false
  //     GameApp.audioManager.playEffect('btn_press')
  //     var self = this
  //     if (window.tt) {
  //         Utils.addVideo("addVideo", function () { //看完了
  //             self.onceClick = true
  //             self.getBtn.interactable = false
  //             self.skipBtn.interactable = false
  //             self.getBtn.node.stopAllActions()
  //             GameApp.dataManager.globalData.curDailyGot = true
  //             cc.sys.localStorage.setItem("EatChicken_dailyGotState", true);
  //             self.dailyGroup.children[self.dailyGotNum].children[2].runAction(cc.sequence(cc.scaleTo(0.5, 0.5).easing(cc.easeBackOut()), cc.callFunc(function () {
  //                 var arr1 = [1, 2, 1, 2, 1, 2, 2] //物品表
  //                 var arr2 = [1, 1, 2, 2, 3, 3, 4] //数量表
  //                 if (arr1[self.dailyGotNum] == 1) {
  //                     GameApp.uiManager.showToast("获取 <color=#0fffff>体力x" + arr2[self.dailyGotNum] * 2 + " </color>")
  //                     GameApp.dataManager.addHealthNum(arr2[self.dailyGotNum] * 2)
  //                 } else if (arr1[self.dailyGotNum] == 2) {
  //                     GameApp.uiManager.showToast("获取 <color=#0fffff>提示卡x" + arr2[self.dailyGotNum] * 2 + " </color>")
  //                     GameApp.dataManager.addTipNum(arr2[self.dailyGotNum] * 2)
  //                 }
  //                 self.dailyGotNum++
  //                 if (self.dailyGotNum > 7) {
  //                     self.dailyGotNum = 0
  //                 }
  //                 cc.sys.localStorage.setItem("EatChicken_dailyGotNum", self.dailyGotNum)
  //             }.bind(self), self)))
  //         }, function (_info) { //没看完
  //             self.onceClick = true
  //             _info ? GameApp.uiManager.showToast(_info) : GameApp.uiManager.showToast("未看完视频")
  //         })
  //     } else {
  //         self.onceClick = true
  //         this.getBtn.interactable = false
  //         this.skipBtn.interactable = false
  //         this.getBtn.node.stopAllActions()
  //         GameApp.dataManager.globalData.curDailyGot = true
  //         cc.sys.localStorage.setItem("EatChicken_dailyGotState", true);
  //         this.dailyGroup.children[this.dailyGotNum].children[2].runAction(cc.sequence(cc.scaleTo(0.5, 0.5).easing(cc.easeBackOut()), cc.callFunc(function () {
  //             var arr1 = [1, 2, 1, 2, 1, 2, 2] //物品表
  //             var arr2 = [1, 1, 2, 2, 3, 3, 4] //数量表
  //             if (arr1[this.dailyGotNum] == 1) {
  //                 GameApp.uiManager.showToast("获取 <color=#0fffff>体力x" + arr2[this.dailyGotNum] * 2 + " </color>")
  //                 GameApp.dataManager.addHealthNum(arr2[this.dailyGotNum] * 2)
  //             } else if (arr1[this.dailyGotNum] == 2) {
  //                 GameApp.uiManager.showToast("获取 <color=#0fffff>提示卡x" + arr2[this.dailyGotNum] * 2 + " </color>")
  //                 GameApp.dataManager.addTipNum(arr2[this.dailyGotNum] * 2)
  //             }
  //             this.dailyGotNum++
  //             if (this.dailyGotNum == 7) {
  //                 this.dailyGotNum = 0
  //             }
  //             cc.sys.localStorage.setItem("EatChicken_dailyGotNum", this.dailyGotNum)
  //         }.bind(this), this)))
  //     }
  // },
  getBtnClick: function getBtnClick(eventTouch, customEventData) {
    var selectId = parseInt(customEventData);
    if (GameApp.dataManager.globalData.curDailyGot) return;
    if (this.dailyGotNum != selectId - 1) return;
    GameApp.audioManager.playEffect('click');
    var self = this;
    self.onceClick = true;
    this.dailyGroup.children[this.dailyGotNum].getComponent(cc.Button).interactable = false;
    GameApp.dataManager.globalData.curDailyGot = true;
    cc.sys.localStorage.setItem("EatChicken_dailyGotState", true);
    this.dailyGroup.children[this.dailyGotNum].children[1].runAction(cc.sequence(cc.scaleTo(0.5, 1).easing(cc.easeBackOut()), cc.callFunc(function () {
      var arr1 = [1, 2, 1, 2, 1, 2, 1]; //物品表
      var arr2 = [50, 5, 50, 5, 100, 5, 500]; //数量表
      if (arr1[this.dailyGotNum] == 1) {
        GameApp.uiManager.showToast("Received " + arr2[this.dailyGotNum] + " coins");
        GameApp.dataManager.addCoin(arr2[this.dailyGotNum]);
      } else if (arr1[this.dailyGotNum] == 2) {
        GameApp.uiManager.showToast("Received <color=#faf80d>" + GameApp.dataManager.getSkinDataById(27).name + "</color> shards x" + arr2[this.dailyGotNum]);
        GameApp.dataManager.addPieceNum(27, arr2[this.dailyGotNum]);
      }
      this.dailyGotNum++;
      if (this.dailyGotNum == 7) {
        this.dailyGotNum = 0;
      }
      cc.sys.localStorage.setItem("EatChicken_dailyGotNum", this.dailyGotNum);
    }.bind(this), this)));
  },
  closeBtnClick: function closeBtnClick() {
    GameApp.audioManager.playEffect('click');
    this.node.destroy();
  } // var delay = cc.delayTime(0.01)
  //     var act = cc.callFunc(function () {
  //     this.winSprite.fillRange += 0.01
  //     if (this.winSprite.fillRange >= 1) {
  //         this.winSprite.node.stopAllActions()
  //         GameApp.uiManager.showPopup('ResultPopup', function (node) {
  //             var popup = node.getComponent('ResultPopup')
  //             popup.init(true)
  //         }.bind(this))
  //     }
  // }.bind(this), this)
  //     this.winSprite.node.runAction(cc.sequence(delay, act).repeatForever())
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcdWlcXERhaWx5UG9wdXAuanMiXSwibmFtZXMiOlsiVXRpbHMiLCJyZXF1aXJlIiwiY2MiLCJDbGFzcyIsIkNvbXBvbmVudCIsInByb3BlcnRpZXMiLCJkYWlseUdyb3VwIiwiTm9kZSIsImRhaWx5R290TnVtIiwidHlwZSIsIm51bWJlciIsInZpc2libGUiLCJjbG9zZUJ0biIsIm9uY2VDbGljayIsIm9uTG9hZCIsInN5cyIsImxvY2FsU3RvcmFnZSIsImdldEl0ZW0iLCJ1bmRlZmluZWQiLCJzZXRJdGVtIiwicGFyc2VJbnQiLCJpbml0U2hvdyIsInNob3ciLCJzZXF1ZW5jZSIsImRlbGF5VGltZSIsInNjYWxlVG8iLCJydW5BY3Rpb24iLCJHYW1lQXBwIiwiZGF0YU1hbmFnZXIiLCJnbG9iYWxEYXRhIiwiY3VyRGFpbHlHb3QiLCJjaGlsZHJlbiIsImdldENvbXBvbmVudCIsIkJ1dHRvbiIsImludGVyYWN0YWJsZSIsImFjdGl2ZSIsImkiLCJlYXNpbmciLCJlYXNlQmFja091dCIsImdldEJ0bkNsaWNrIiwiZXZlbnRUb3VjaCIsImN1c3RvbUV2ZW50RGF0YSIsInNlbGVjdElkIiwiYXVkaW9NYW5hZ2VyIiwicGxheUVmZmVjdCIsInNlbGYiLCJjYWxsRnVuYyIsImFycjEiLCJhcnIyIiwidWlNYW5hZ2VyIiwic2hvd1RvYXN0IiwiYWRkQ29pbiIsImdldFNraW5EYXRhQnlJZCIsIm5hbWUiLCJhZGRQaWVjZU51bSIsImJpbmQiLCJjbG9zZUJ0bkNsaWNrIiwibm9kZSIsImRlc3Ryb3kiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsSUFBTUEsS0FBSyxHQUFHQyxPQUFPLENBQUMsT0FBTyxDQUFDO0FBRTlCQyxFQUFFLENBQUNDLEtBQUssQ0FBQztFQUNMLFdBQVNELEVBQUUsQ0FBQ0UsU0FBUztFQUVyQkMsVUFBVSxFQUFFO0lBQ1JDLFVBQVUsRUFBRUosRUFBRSxDQUFDSyxJQUFJO0lBQ25CQyxXQUFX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QUFJLENBQUNYLFdBQVcsQ0FBQztJQUUzRSxDQUFDLENBQUMrQyxJQUFJLENBQUMsSUFBSSxDQUFDLEVBQUUsSUFBSSxDQUFDLENBQUMsQ0FBQztFQUN6QixDQUFDO0VBQ0RDLGFBQWEsV0FBQUEsY0FBQSxFQUFHO0lBQ1o3QixPQUFPLENBQUNnQixZQUFZLENBQUNDLFVBQVUsQ0FBQyxPQUFPLENBQUM7SUFDeEMsSUFBSSxDQUFDYSxJQUFJLENBQUNDLE9BQU8sRUFBRTtFQUN2QixDQUFDLENBR0Q7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0FBQ0osQ0FBQyxDQUFDIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJjb25zdCBVdGlscyA9IHJlcXVpcmUoXCJVdGlsc1wiKVxyXG5cclxuY2MuQ2xhc3Moe1xyXG4gICAgZXh0ZW5kczogY2MuQ29tcG9uZW50LFxyXG5cclxuICAgIHByb3BlcnRpZXM6IHtcclxuICAgICAgICBkYWlseUdyb3VwOiBjYy5Ob2RlLFxyXG4gICAgICAgIGRhaWx5R290TnVtOiB7XHJcbiAgICAgICAgICAgIGRlZmF1bHQ6IDAsXHJcbiAgICAgICAgICAgIHR5cGU6IGNjLm51bWJlcixcclxuICAgICAgICAgICAgdmlzaWJsZTogZmFsc2VcclxuICAgICAgICB9LFxyXG4gICAgICAgIGNsb3NlQnRuOiBjYy5Ob2RlLFxyXG5cclxuICAgICAgICBvbmNlQ2xpY2s6IHRydWVcclxuICAgIH0sXHJcblxyXG4gICAgb25Mb2FkKCkge1xyXG4gICAgICAgIHRoaXMuZGFpbHlHb3ROdW0gPSBjYy5zeXMubG9jYWxTdG9yYWdlLmdldEl0ZW0oXCJFYXRDaGlja2VuX2RhaWx5R290TnVtXCIpXHJcbiAgICAgICAgaWYgKHRoaXMuZGFpbHlHb3ROdW0gPT0gbnVsbCB8fCB0aGlzLmRhaWx5R290TnVtID09IHVuZGVmaW5lZCB8fCB0aGlzLmRhaWx5R290TnVtID09IFwiXCIpIHtcclxuICAgICAgICAgICAgdGhpcy5kYWlseUdvdE51bSA9IDBcclxuICAgICAgICAgICAgY2Muc3lzLmxvY2FsU3RvcmFnZS5zZXRJdGVtKFwiRWF0Q2hpY2tlbl9kYWlseUdvdE51bVwiLCAwKVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIHRoaXMuZGFpbHlHb3ROdW0gPSBwYXJzZUludCh0aGlzLmRhaWx5R290TnVtKVxyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLmluaXRTaG93KClcclxuXHJcbiAgICAgICAgdmFyIHNob3cgPSBjYy5zZXF1ZW5jZShjYy5kZWxheVRpbWUoMyksIGNjLnNjYWxlVG8oMC4zLCAxKSlcclxuICAgICAgICB0aGlzLmNsb3NlQnRuLnJ1bkFjdGlvbihzaG93KVxyXG4gICAgICAgIGlmIChHYW1lQXBwLmRhdGFNYW5hZ2VyLmdsb2JhbERhdGEuY3VyRGFpbHlHb3QpIHtcclxuICAgICAgICAgICAgdGhpcy5kYWlseUdyb3VwLmNoaWxkcmVuW3RoaXMuZGFpbHlHb3ROdW0gLSAxXS5nZXRDb21wb25lbnQoY2MuQnV0dG9uKS5pbnRlcmFjdGFibGUgPSBmYWxzZVxyXG4gICAgICAgICAgICB0aGlzLmRhaWx5R3JvdXAuY2hpbGRyZW5bdGhpcy5kYWlseUdvdE51bSAtIDFdLmNoaWxkcmVuWzBdLmFjdGl2ZSA9IHRydWVcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICB0aGlzLmRhaWx5R3JvdXAuY2hpbGRyZW5bdGhpcy5kYWlseUdvdE51bV0uY2hpbGRyZW5bMF0uYWN0aXZlID0gdHJ1ZVxyXG4gICAgICAgIH1cclxuXHJcbiAgICB9LFxyXG4gICAgaW5pdFNob3coKSB7XHJcbiAgICAgICAgaWYgKHRoaXMuZGFpbHlHb3ROdW0gPiAwKSB7XHJcbiAgICAgICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgdGhpcy5kYWlseUdvdE51bTsgaSsrKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmRhaWx5R3JvdXAuY2hpbGRyZW5baV0uY2hpbGRyZW5bMV0ucnVuQWN0aW9uKGNjLnNjYWxlVG8oMC41LCAxKS5lYXNpbmcoY2MuZWFzZUJhY2tPdXQoKSkpXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICB9LFxyXG4gICAgLy8gc3VyZUJ0bkNsaWNrKCkge1xyXG4gICAgLy8gICAgIGlmICghdGhpcy5vbmNlQ2xpY2spIHJldHVyblxyXG4gICAgLy8gICAgIHRoaXMub25jZUNsaWNrID0gZmFsc2VcclxuICAgIC8vICAgICBHYW1lQXBwLmF1ZGlvTWFuYWdlci5wbGF5RWZmZWN0KCdidG5fcHJlc3MnKVxyXG5cclxuICAgIC8vICAgICB2YXIgc2VsZiA9IHRoaXNcclxuICAgIC8vICAgICBpZiAod2luZG93LnR0KSB7XHJcbiAgICAvLyAgICAgICAgIFV0aWxzLmFkZFZpZGVvKFwiYWRkVmlkZW9cIiwgZnVuY3Rpb24gKCkgeyAvL+eci+WujOS6hlxyXG4gICAgLy8gICAgICAgICAgICAgc2VsZi5vbmNlQ2xpY2sgPSB0cnVlXHJcbiAgICAvLyAgICAgICAgICAgICBzZWxmLmdldEJ0bi5pbnRlcmFjdGFibGUgPSBmYWxzZVxyXG4gICAgLy8gICAgICAgICAgICAgc2VsZi5za2lwQnRuLmludGVyYWN0YWJsZSA9IGZhbHNlXHJcbiAgICAvLyAgICAgICAgICAgICBzZWxmLmdldEJ0bi5ub2RlLnN0b3BBbGxBY3Rpb25zKClcclxuICAgIC8vICAgICAgICAgICAgIEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5jdXJEYWlseUdvdCA9IHRydWVcclxuICAgIC8vICAgICAgICAgICAgIGNjLnN5cy5sb2NhbFN0b3JhZ2Uuc2V0SXRlbShcIkVhdENoaWNrZW5fZGFpbHlHb3RTdGF0ZVwiLCB0cnVlKTtcclxuICAgIC8vICAgICAgICAgICAgIHNlbGYuZGFpbHlHcm91cC5jaGlsZHJlbltzZWxmLmRhaWx5R290TnVtXS5jaGlsZHJlblsyXS5ydW5BY3Rpb24oY2Muc2VxdWVuY2UoY2Muc2NhbGVUbygwLjUsIDAuNSkuZWFzaW5nKGNjLmVhc2VCYWNrT3V0KCkpLCBjYy5jYWxsRnVuYyhmdW5jdGlvbiAoKSB7XHJcbiAgICAvLyAgICAgICAgICAgICAgICAgdmFyIGFycjEgPSBbMSwgMiwgMSwgMiwgMSwgMiwgMl0gLy/nianlk4HooahcclxuICAgIC8vICAgICAgICAgICAgICAgICB2YXIgYXJyMiA9IFsxLCAxLCAyLCAyLCAzLCAzLCA0XSAvL+aVsOmHj+ihqFxyXG4gICAgLy8gICAgICAgICAgICAgICAgIGlmIChhcnIxW3NlbGYuZGFpbHlHb3ROdW1dID09IDEpIHtcclxuICAgIC8vICAgICAgICAgICAgICAgICAgICAgR2FtZUFwcC51aU1hbmFnZXIuc2hvd1RvYXN0KFwi6I635Y+WIDxjb2xvcj0jMGZmZmZmPuS9k+WKm3hcIiArIGFycjJbc2VsZi5kYWlseUdvdE51bV0gKiAyICsgXCIgPC9jb2xvcj5cIilcclxuICAgIC8vICAgICAgICAgICAgICAgICAgICAgR2FtZUFwcC5kYXRhTWFuYWdlci5hZGRIZWFsdGhOdW0oYXJyMltzZWxmLmRhaWx5R290TnVtXSAqIDIpXHJcbiAgICAvLyAgICAgICAgICAgICAgICAgfSBlbHNlIGlmIChhcnIxW3NlbGYuZGFpbHlHb3ROdW1dID09IDIpIHtcclxuICAgIC8vICAgICAgICAgICAgICAgICAgICAgR2FtZUFwcC51aU1hbmFnZXIuc2hvd1RvYXN0KFwi6I635Y+WIDxjb2xvcj0jMGZmZmZmPuaPkOekuuWNoXhcIiArIGFycjJbc2VsZi5kYWlseUdvdE51bV0gKiAyICsgXCIgPC9jb2xvcj5cIilcclxuICAgIC8vICAgICAgICAgICAgICAgICAgICAgR2FtZUFwcC5kYXRhTWFuYWdlci5hZGRUaXBOdW0oYXJyMltzZWxmLmRhaWx5R290TnVtXSAqIDIpXHJcbiAgICAvLyAgICAgICAgICAgICAgICAgfVxyXG4gICAgLy8gICAgICAgICAgICAgICAgIHNlbGYuZGFpbHlHb3ROdW0rK1xyXG4gICAgLy8gICAgICAgICAgICAgICAgIGlmIChzZWxmLmRhaWx5R290TnVtID4gNykge1xyXG4gICAgLy8gICAgICAgICAgICAgICAgICAgICBzZWxmLmRhaWx5R290TnVtID0gMFxyXG4gICAgLy8gICAgICAgICAgICAgICAgIH1cclxuICAgIC8vICAgICAgICAgICAgICAgICBjYy5zeXMubG9jYWxTdG9yYWdlLnNldEl0ZW0oXCJFYXRDaGlja2VuX2RhaWx5R290TnVtXCIsIHNlbGYuZGFpbHlHb3ROdW0pXHJcblxyXG4gICAgLy8gICAgICAgICAgICAgfS5iaW5kKHNlbGYpLCBzZWxmKSkpXHJcblxyXG4gICAgLy8gICAgICAgICB9LCBmdW5jdGlvbiAoX2luZm8pIHsgLy/msqHnnIvlroxcclxuICAgIC8vICAgICAgICAgICAgIHNlbGYub25jZUNsaWNrID0gdHJ1ZVxyXG4gICAgLy8gICAgICAgICAgICAgX2luZm8gPyBHYW1lQXBwLnVpTWFuYWdlci5zaG93VG9hc3QoX2luZm8pIDogR2FtZUFwcC51aU1hbmFnZXIuc2hvd1RvYXN0KFwi5pyq55yL5a6M6KeG6aKRXCIpXHJcbiAgICAvLyAgICAgICAgIH0pXHJcbiAgICAvLyAgICAgfSBlbHNlIHtcclxuICAgIC8vICAgICAgICAgc2VsZi5vbmNlQ2xpY2sgPSB0cnVlXHJcbiAgICAvLyAgICAgICAgIHRoaXMuZ2V0QnRuLmludGVyYWN0YWJsZSA9IGZhbHNlXHJcbiAgICAvLyAgICAgICAgIHRoaXMuc2tpcEJ0bi5pbnRlcmFjdGFibGUgPSBmYWxzZVxyXG4gICAgLy8gICAgICAgICB0aGlzLmdldEJ0bi5ub2RlLnN0b3BBbGxBY3Rpb25zKClcclxuICAgIC8vICAgICAgICAgR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmN1ckRhaWx5R290ID0gdHJ1ZVxyXG4gICAgLy8gICAgICAgICBjYy5zeXMubG9jYWxTdG9yYWdlLnNldEl0ZW0oXCJFYXRDaGlja2VuX2RhaWx5R290U3RhdGVcIiwgdHJ1ZSk7XHJcbiAgICAvLyAgICAgICAgIHRoaXMuZGFpbHlHcm91cC5jaGlsZHJlblt0aGlzLmRhaWx5R290TnVtXS5jaGlsZHJlblsyXS5ydW5BY3Rpb24oY2Muc2VxdWVuY2UoY2Muc2NhbGVUbygwLjUsIDAuNSkuZWFzaW5nKGNjLmVhc2VCYWNrT3V0KCkpLCBjYy5jYWxsRnVuYyhmdW5jdGlvbiAoKSB7XHJcbiAgICAvLyAgICAgICAgICAgICB2YXIgYXJyMSA9IFsxLCAyLCAxLCAyLCAxLCAyLCAyXSAvL+eJqeWTgeihqFxyXG4gICAgLy8gICAgICAgICAgICAgdmFyIGFycjIgPSBbMSwgMSwgMiwgMiwgMywgMywgNF0gLy/mlbDph4/ooahcclxuICAgIC8vICAgICAgICAgICAgIGlmIChhcnIxW3RoaXMuZGFpbHlHb3ROdW1dID09IDEpIHtcclxuICAgIC8vICAgICAgICAgICAgICAgICBHYW1lQXBwLnVpTWFuYWdlci5zaG93VG9hc3QoXCLojrflj5YgPGNvbG9yPSMwZmZmZmY+5L2T5YqbeFwiICsgYXJyMlt0aGlzLmRhaWx5R290TnVtXSAqIDIgKyBcIiA8L2NvbG9yPlwiKVxyXG4gICAgLy8gICAgICAgICAgICAgICAgIEdhbWVBcHAuZGF0YU1hbmFnZXIuYWRkSGVhbHRoTnVtKGFycjJbdGhpcy5kYWlseUdvdE51bV0gKiAyKVxyXG4gICAgLy8gICAgICAgICAgICAgfSBlbHNlIGlmIChhcnIxW3RoaXMuZGFpbHlHb3ROdW1dID09IDIpIHtcclxuICAgIC8vICAgICAgICAgICAgICAgICBHYW1lQXBwLnVpTWFuYWdlci5zaG93VG9hc3QoXCLojrflj5YgPGNvbG9yPSMwZmZmZmY+5o+Q56S65Y2heFwiICsgYXJyMlt0aGlzLmRhaWx5R290TnVtXSAqIDIgKyBcIiA8L2NvbG9yPlwiKVxyXG4gICAgLy8gICAgICAgICAgICAgICAgIEdhbWVBcHAuZGF0YU1hbmFnZXIuYWRkVGlwTnVtKGFycjJbdGhpcy5kYWlseUdvdE51bV0gKiAyKVxyXG4gICAgLy8gICAgICAgICAgICAgfVxyXG5cclxuICAgIC8vICAgICAgICAgICAgIHRoaXMuZGFpbHlHb3ROdW0rK1xyXG4gICAgLy8gICAgICAgICAgICAgaWYgKHRoaXMuZGFpbHlHb3ROdW0gPT0gNykge1xyXG4gICAgLy8gICAgICAgICAgICAgICAgIHRoaXMuZGFpbHlHb3ROdW0gPSAwXHJcbiAgICAvLyAgICAgICAgICAgICB9XHJcbiAgICAvLyAgICAgICAgICAgICBjYy5zeXMubG9jYWxTdG9yYWdlLnNldEl0ZW0oXCJFYXRDaGlja2VuX2RhaWx5R290TnVtXCIsIHRoaXMuZGFpbHlHb3ROdW0pXHJcblxyXG4gICAgLy8gICAgICAgICB9LmJpbmQodGhpcyksIHRoaXMpKSlcclxuXHJcbiAgICAvLyAgICAgfVxyXG4gICAgLy8gfSxcclxuICAgIGdldEJ0bkNsaWNrKGV2ZW50VG91Y2gsIGN1c3RvbUV2ZW50RGF0YSkge1xyXG4gICAgICAgIHZhciBzZWxlY3RJZCA9IHBhcnNlSW50KGN1c3RvbUV2ZW50RGF0YSlcclxuICAgICAgICBpZiAoR2FtZUFwcC5kYXRhTWFuYWdlci5nbG9iYWxEYXRhLmN1ckRhaWx5R290KSByZXR1cm5cclxuICAgICAgICBpZiAodGhpcy5kYWlseUdvdE51bSAhPSAoc2VsZWN0SWQgLSAxKSkgcmV0dXJuXHJcbiAgICAgICAgR2FtZUFwcC5hdWRpb01hbmFnZXIucGxheUVmZmVjdCgnY2xpY2snKVxyXG4gICAgICAgIHZhciBzZWxmID0gdGhpc1xyXG4gICAgICAgIHNlbGYub25jZUNsaWNrID0gdHJ1ZVxyXG4gICAgICAgIHRoaXMuZGFpbHlHcm91cC5jaGlsZHJlblt0aGlzLmRhaWx5R290TnVtXS5nZXRDb21wb25lbnQoY2MuQnV0dG9uKS5pbnRlcmFjdGFibGUgPSBmYWxzZVxyXG4gICAgICAgIEdhbWVBcHAuZGF0YU1hbmFnZXIuZ2xvYmFsRGF0YS5jdXJEYWlseUdvdCA9IHRydWVcclxuICAgICAgICBjYy5zeXMubG9jYWxTdG9yYWdlLnNldEl0ZW0oXCJFYXRDaGlja2VuX2RhaWx5R290U3RhdGVcIiwgdHJ1ZSk7XHJcbiAgICAgICAgdGhpcy5kYWlseUdyb3VwLmNoaWxkcmVuW3RoaXMuZGFpbHlHb3ROdW1dLmNoaWxkcmVuWzFdLnJ1bkFjdGlvbihjYy5zZXF1ZW5jZShjYy5zY2FsZVRvKDAuNSwgMSkuZWFzaW5nKGNjLmVhc2VCYWNrT3V0KCkpLCBjYy5jYWxsRnVuYyhmdW5jdGlvbiAoKSB7XHJcbiAgICAgICAgICAgIHZhciBhcnIxID0gWzEsIDIsIDEsIDIsIDEsIDIsIDFdIC8v54mp5ZOB6KGoXHJcbiAgICAgICAgICAgIHZhciBhcnIyID0gWzUwLCA1LCA1MCwgNSwgMTAwLCA1LCA1MDBdIC8v5pWw6YeP6KGoXHJcbiAgICAgICAgICAgIGlmIChhcnIxW3RoaXMuZGFpbHlHb3ROdW1dID09IDEpIHtcclxuICAgICAgICAgICAgICAgIEdhbWVBcHAudWlNYW5hZ2VyLnNob3dUb2FzdChcIlJlY2VpdmVkIFwiICsgYXJyMlt0aGlzLmRhaWx5R290TnVtXSArIFwiIGNvaW5zXCIpXHJcbiAgICAgICAgICAgICAgICBHYW1lQXBwLmRhdGFNYW5hZ2VyLmFkZENvaW4oYXJyMlt0aGlzLmRhaWx5R290TnVtXSlcclxuICAgICAgICAgICAgfSBlbHNlIGlmIChhcnIxW3RoaXMuZGFpbHlHb3ROdW1dID09IDIpIHtcclxuICAgICAgICAgICAgICAgIEdhbWVBcHAudWlNYW5hZ2VyLnNob3dUb2FzdChcIlJlY2VpdmVkIDxjb2xvcj0jZmFmODBkPlwiICsgR2FtZUFwcC5kYXRhTWFuYWdlci5nZXRTa2luRGF0YUJ5SWQoMjcpLm5hbWUgKyBcIjwvY29sb3I+IHNoYXJkcyB4XCIgKyBhcnIyW3RoaXMuZGFpbHlHb3ROdW1dKTtcclxuICAgICAgICAgICAgICAgIEdhbWVBcHAuZGF0YU1hbmFnZXIuYWRkUGllY2VOdW0oMjcsIGFycjJbdGhpcy5kYWlseUdvdE51bV0pXHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIHRoaXMuZGFpbHlHb3ROdW0rK1xyXG4gICAgICAgICAgICBpZiAodGhpcy5kYWlseUdvdE51bSA9PSA3KSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmRhaWx5R290TnVtID0gMFxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIGNjLnN5cy5sb2NhbFN0b3JhZ2Uuc2V0SXRlbShcIkVhdENoaWNrZW5fZGFpbHlHb3ROdW1cIiwgdGhpcy5kYWlseUdvdE51bSlcclxuXHJcbiAgICAgICAgfS5iaW5kKHRoaXMpLCB0aGlzKSkpXHJcbiAgICB9LFxyXG4gICAgY2xvc2VCdG5DbGljaygpIHtcclxuICAgICAgICBHYW1lQXBwLmF1ZGlvTWFuYWdlci5wbGF5RWZmZWN0KCdjbGljaycpXHJcbiAgICAgICAgdGhpcy5ub2RlLmRlc3Ryb3koKVxyXG4gICAgfSxcclxuXHJcblxyXG4gICAgLy8gdmFyIGRlbGF5ID0gY2MuZGVsYXlUaW1lKDAuMDEpXHJcbiAgICAvLyAgICAgdmFyIGFjdCA9IGNjLmNhbGxGdW5jKGZ1bmN0aW9uICgpIHtcclxuICAgIC8vICAgICB0aGlzLndpblNwcml0ZS5maWxsUmFuZ2UgKz0gMC4wMVxyXG4gICAgLy8gICAgIGlmICh0aGlzLndpblNwcml0ZS5maWxsUmFuZ2UgPj0gMSkge1xyXG4gICAgLy8gICAgICAgICB0aGlzLndpblNwcml0ZS5ub2RlLnN0b3BBbGxBY3Rpb25zKClcclxuICAgIC8vICAgICAgICAgR2FtZUFwcC51aU1hbmFnZXIuc2hvd1BvcHVwKCdSZXN1bHRQb3B1cCcsIGZ1bmN0aW9uIChub2RlKSB7XHJcbiAgICAvLyAgICAgICAgICAgICB2YXIgcG9wdXAgPSBub2RlLmdldENvbXBvbmVudCgnUmVzdWx0UG9wdXAnKVxyXG4gICAgLy8gICAgICAgICAgICAgcG9wdXAuaW5pdCh0cnVlKVxyXG4gICAgLy8gICAgICAgICB9LmJpbmQodGhpcykpXHJcbiAgICAvLyAgICAgfVxyXG4gICAgLy8gfS5iaW5kKHRoaXMpLCB0aGlzKVxyXG4gICAgLy8gICAgIHRoaXMud2luU3ByaXRlLm5vZGUucnVuQWN0aW9uKGNjLnNlcXVlbmNlKGRlbGF5LCBhY3QpLnJlcGVhdEZvcmV2ZXIoKSlcclxufSk7XHJcbiJdfQ==