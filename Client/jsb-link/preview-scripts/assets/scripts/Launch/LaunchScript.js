
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Launch/LaunchScript.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '3bba0wL+YtCjqothlcKDRgB', 'LaunchScript');
// scripts/Launch/LaunchScript.js

"use strict";

cc.Class({
  "extends": cc.Component,
  properties: {
    Player: {
      "default": null,
      type: sp.Skeleton,
      displayName: '玩家动画'
    }
  },
  //需要更多精品unity cocos laya 代码联系 BatchMichaelbXKxyJ@gmail.com
  //电报群免费送9个cocos https://t.me/cocoscreatorcode
  start: function start() {
    this.loadSkeletonDataResources();
  },
  loadSkeletonDataResources: function loadSkeletonDataResources() {
    // cc.loader.loadResDir("spine", sp.SkeletonData, function (err, assets) {
    //     if (!err) {
    //         cc.SkeletonData = assets;
    //         //console.log('加载动画文件成功:', cc.SkeletonData);
    //         let data = this.getSkeletonDataByName('player');
    //         console.log('玩家动画:', data);
    //         //this.Player.skeletonData = this.PlayerSkeletonData;
    //         this.Player.skeletonData = data;
    //         this.Player.setSkin("cook");
    //         this.Player.setAnimation(0, "await", true);
    //     }
    // }.bind(this));
  },
  getSkeletonDataByName: function getSkeletonDataByName(data) {
    for (var i = 0; i < cc.SkeletonData.length; i++) {
      var skeletonData = cc.SkeletonData[i];
      var name = skeletonData.name;
      if (name === data) {
        return skeletonData;
      }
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcTGF1bmNoXFxMYXVuY2hTY3JpcHQuanMiXSwibmFtZXMiOlsiY2MiLCJDbGFzcyIsIkNvbXBvbmVudCIsInByb3BlcnRpZXMiLCJQbGF5ZXIiLCJ0eXBlIiwic3AiLCJTa2VsZXRvbiIsImRpc3BsYXlOYW1lIiwic3RhcnQiLCJsb2FkU2tlbGV0b25EYXRhUmVzb3VyY2VzIiwiZ2V0U2tlbGV0b25EYXRhQnlOYW1lIiwiZGF0YSIsImkiLCJTa2VsZXRvbkRhdGEiLCJsZW5ndGgiLCJza2VsZXRvbkRhdGEiLCJuYW1lIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7OztBQUFBQSxFQUFFLENBQUNDLEtBQUssQ0FBQztFQUNMLFdBQVNELEVBQUUsQ0FBQ0UsU0FBUztFQUVyQkMsVUFBVSxFQUFFO0lBQ1JDLE1BQU0sRUFBRTtNQUNKLFdBQVMsSUFBSTtNQUNiQyxJQUFJLEVBQUVDLEVBQUUsQ0FBQ0MsUUFBUTtNQUNqQkMsV0FBVyxFQUFFO0lBQ2pCO0VBQ0osQ0FBQztFQUNMO0VBQ0E7RUFFSUMsS0FBSyxXQUFBQSxNQUFBLEVBQUc7SUFDSixJQUFJLENBQUNDLHlCQUF5QixFQUFFO0VBQ3BDLENBQUM7RUFFREEseUJBQXlCLFdBQUFBLDBCQUFBLEVBQUc7SUFDeEI7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0VBQUEsQ0FDSDtFQUVEQyxxQkFBcUIsV0FBQUEsc0JBQUNDLElBQUksRUFBRTtJQUN4QixLQUFLLElBQUlDLENBQUMsR0FBRyxDQUFDLEVBQUVBLENBQUMsR0FBR2IsRUFBRSxDQUFDYyxZQUFZLENBQUNDLE1BQU0sRUFBRUYsQ0FBQyxFQUFFLEVBQUU7TUFDN0MsSUFBSUcsWUFBWSxHQUFHaEIsRUFBRSxDQUFDYyxZQUFZLENBQUNELENBQUMsQ0FBQztNQUNyQyxJQUFJSSxJQUFJLEdBQUdELFlBQVksQ0FBQ0MsSUFBSTtNQUM1QixJQUFJQSxJQUFJLEtBQUtMLElBQUksRUFBRTtRQUNmLE9BQU9JLFlBQVk7TUFDdkI7SUFDSjtFQUNKO0FBQ0osQ0FBQyxDQUFDIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJjYy5DbGFzcyh7XHJcbiAgICBleHRlbmRzOiBjYy5Db21wb25lbnQsXHJcblxyXG4gICAgcHJvcGVydGllczoge1xyXG4gICAgICAgIFBsYXllcjoge1xyXG4gICAgICAgICAgICBkZWZhdWx0OiBudWxsLFxyXG4gICAgICAgICAgICB0eXBlOiBzcC5Ta2VsZXRvbixcclxuICAgICAgICAgICAgZGlzcGxheU5hbWU6ICfnjqnlrrbliqjnlLsnXHJcbiAgICAgICAgfVxyXG4gICAgfSxcclxuLy/pnIDopoHmm7TlpJrnsr7lk4F1bml0eSBjb2NvcyBsYXlhIOS7o+eggeiBlOezuyBCYXRjaE1pY2hhZWxiWEt4eUpAZ21haWwuY29tXHJcbi8v55S15oql576k5YWN6LS56YCBOeS4qmNvY29zIGh0dHBzOi8vdC5tZS9jb2Nvc2NyZWF0b3Jjb2RlXHJcblxyXG4gICAgc3RhcnQoKSB7XHJcbiAgICAgICAgdGhpcy5sb2FkU2tlbGV0b25EYXRhUmVzb3VyY2VzKCk7XHJcbiAgICB9LFxyXG5cclxuICAgIGxvYWRTa2VsZXRvbkRhdGFSZXNvdXJjZXMoKSB7XHJcbiAgICAgICAgLy8gY2MubG9hZGVyLmxvYWRSZXNEaXIoXCJzcGluZVwiLCBzcC5Ta2VsZXRvbkRhdGEsIGZ1bmN0aW9uIChlcnIsIGFzc2V0cykge1xyXG4gICAgICAgIC8vICAgICBpZiAoIWVycikge1xyXG4gICAgICAgIC8vICAgICAgICAgY2MuU2tlbGV0b25EYXRhID0gYXNzZXRzO1xyXG4gICAgICAgIC8vICAgICAgICAgLy9jb25zb2xlLmxvZygn5Yqg6L295Yqo55S75paH5Lu25oiQ5YqfOicsIGNjLlNrZWxldG9uRGF0YSk7XHJcbiAgICAgICAgLy8gICAgICAgICBsZXQgZGF0YSA9IHRoaXMuZ2V0U2tlbGV0b25EYXRhQnlOYW1lKCdwbGF5ZXInKTtcclxuICAgICAgICAvLyAgICAgICAgIGNvbnNvbGUubG9nKCfnjqnlrrbliqjnlLs6JywgZGF0YSk7XHJcbiAgICAgICAgLy8gICAgICAgICAvL3RoaXMuUGxheWVyLnNrZWxldG9uRGF0YSA9IHRoaXMuUGxheWVyU2tlbGV0b25EYXRhO1xyXG4gICAgICAgIC8vICAgICAgICAgdGhpcy5QbGF5ZXIuc2tlbGV0b25EYXRhID0gZGF0YTtcclxuICAgICAgICAvLyAgICAgICAgIHRoaXMuUGxheWVyLnNldFNraW4oXCJjb29rXCIpO1xyXG4gICAgICAgIC8vICAgICAgICAgdGhpcy5QbGF5ZXIuc2V0QW5pbWF0aW9uKDAsIFwiYXdhaXRcIiwgdHJ1ZSk7XHJcbiAgICAgICAgLy8gICAgIH1cclxuICAgICAgICAvLyB9LmJpbmQodGhpcykpO1xyXG4gICAgfSxcclxuXHJcbiAgICBnZXRTa2VsZXRvbkRhdGFCeU5hbWUoZGF0YSkge1xyXG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY2MuU2tlbGV0b25EYXRhLmxlbmd0aDsgaSsrKSB7XHJcbiAgICAgICAgICAgIGxldCBza2VsZXRvbkRhdGEgPSBjYy5Ta2VsZXRvbkRhdGFbaV07XHJcbiAgICAgICAgICAgIGxldCBuYW1lID0gc2tlbGV0b25EYXRhLm5hbWU7XHJcbiAgICAgICAgICAgIGlmIChuYW1lID09PSBkYXRhKSB7XHJcbiAgICAgICAgICAgICAgICByZXR1cm4gc2tlbGV0b25EYXRhO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG59KTtcclxuIl19