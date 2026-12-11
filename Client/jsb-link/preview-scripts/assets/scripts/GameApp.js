
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/GameApp.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'd852dPR0w5Ho5tjM6fqnxy9', 'GameApp');
// scripts/GameApp.js

"use strict";

var AudioManager = require('AudioManager');
var UIManager = require('UIManager');
var DataManager = require('DataManager');
var EventManager = require('EventManager');
var HttpManager = require('HttpManager');
var GoogleLoginManager = require('GoogleLoginManager');
var GameApp = cc.Class({
  properties: {
    eventManager: EventManager,
    dataManager: DataManager,
    audioManager: AudioManager,
    httpManager: HttpManager,
    googleLoginManager: GoogleLoginManager,
    uiManager: UIManager
  },
  ctor: function ctor() {
    this.eventManager = new EventManager();
    this.dataManager = new DataManager();
    this.audioManager = new AudioManager();
    this.httpManager = new HttpManager();
    this.googleLoginManager = new GoogleLoginManager();
    this.uiManager = null;
  },
  Start: function Start() {
    // 初始化Google登录
    this.googleLoginManager.init(function (success) {
      if (success) {
        console.log('Google Sign-In initialized');
      } else {
        console.error('Failed to initialize Google Sign-In');
      }
    });
  }
});
if (!CC_EDITOR) {
  console.log('初始化GameApp');
  window.GameApp = new GameApp();
  window.GameApp.Start();
}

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcR2FtZUFwcC5qcyJdLCJuYW1lcyI6WyJBdWRpb01hbmFnZXIiLCJyZXF1aXJlIiwiVUlNYW5hZ2VyIiwiRGF0YU1hbmFnZXIiLCJFdmVudE1hbmFnZXIiLCJIdHRwTWFuYWdlciIsIkdvb2dsZUxvZ2luTWFuYWdlciIsIkdhbWVBcHAiLCJjYyIsIkNsYXNzIiwicHJvcGVydGllcyIsImV2ZW50TWFuYWdlciIsImRhdGFNYW5hZ2VyIiwiYXVkaW9NYW5hZ2VyIiwiaHR0cE1hbmFnZXIiLCJnb29nbGVMb2dpbk1hbmFnZXIiLCJ1aU1hbmFnZXIiLCJjdG9yIiwiU3RhcnQiLCJpbml0Iiwic3VjY2VzcyIsImNvbnNvbGUiLCJsb2ciLCJlcnJvciIsIkNDX0VESVRPUiIsIndpbmRvdyJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxJQUFNQSxZQUFZLEdBQUdDLE9BQU8sQ0FBQyxjQUFjLENBQUM7QUFDNUMsSUFBTUMsU0FBUyxHQUFHRCxPQUFPLENBQUMsV0FBVyxDQUFDO0FBQ3RDLElBQU1FLFdBQVcsR0FBR0YsT0FBTyxDQUFDLGFBQWEsQ0FBQztBQUMxQyxJQUFNRyxZQUFZLEdBQUdILE9BQU8sQ0FBQyxjQUFjLENBQUM7QUFDNUMsSUFBTUksV0FBVyxHQUFHSixPQUFPLENBQUMsYUFBYSxDQUFDO0FBQzFDLElBQU1LLGtCQUFrQixHQUFHTCxPQUFPLENBQUMsb0JBQW9CLENBQUM7QUFFeEQsSUFBSU0sT0FBTyxHQUFHQyxFQUFFLENBQUNDLEtBQUssQ0FBQztFQUNuQkMsVUFBVSxFQUFFO0lBQ1JDLFlBQVksRUFBRVAsWUFBWTtJQUMxQlEsV0FBVyxFQUFFVCxXQUFXO0lBQ3hCVSxZQUFZLEVBQUViLFlBQVk7SUFDMUJjLFdBQVcsRUFBRVQsV0FBVztJQUN4QlUsa0JBQWtCLEVBQUVULGtCQUFrQjtJQUN0Q1UsU0FBUyxFQUFFZDtFQUNmLENBQUM7RUFFRGUsSUFBSSxXQUFBQSxLQUFBLEVBQUc7SUFDSCxJQUFJLENBQUNOLFlBQVksR0FBRyxJQUFJUCxZQUFZLEVBQUU7SUFDdEMsSUFBSSxDQUFDUSxXQUFXLEdBQUcsSUFBSVQsV0FBVyxFQUFFO0lBQ3BDLElBQUksQ0FBQ1UsWUFBWSxHQUFHLElBQUliLFlBQVksRUFBRTtJQUN0QyxJQUFJLENBQUNjLFdBQVcsR0FBRyxJQUFJVCxXQUFXLEVBQUU7SUFDcEMsSUFBSSxDQUFDVSxrQkFBa0IsR0FBRyxJQUFJVCxrQkFBa0IsRUFBRTtJQUNsRCxJQUFJLENBQUNVLFNBQVMsR0FBRyxJQUFJO0VBQ3pCLENBQUM7RUFFREUsS0FBSyxXQUFBQSxNQUFBLEVBQUc7SUFDSjtJQUNBLElBQUksQ0FBQ0gsa0JBQWtCLENBQUNJLElBQUksQ0FBQyxVQUFDQyxPQUFPLEVBQUs7TUFDdEMsSUFBSUEsT0FBTyxFQUFFO1FBQ1RDLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLDRCQUE0QixDQUFDO01BQzdDLENBQUMsTUFBTTtRQUNIRCxPQUFPLENBQUNFLEtBQUssQ0FBQyxxQ0FBcUMsQ0FBQztNQUN4RDtJQUNKLENBQUMsQ0FBQztFQUNOO0FBQ0osQ0FBQyxDQUFDO0FBQ0YsSUFBSSxDQUFDQyxTQUFTLEVBQUU7RUFDWkgsT0FBTyxDQUFDQyxHQUFHLENBQUMsWUFBWSxDQUFDO0VBQ3pCRyxNQUFNLENBQUNsQixPQUFPLEdBQUcsSUFBSUEsT0FBTyxFQUFFO0VBQzlCa0IsTUFBTSxDQUFDbEIsT0FBTyxDQUFDVyxLQUFLLEVBQUU7QUFDMUIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImNvbnN0IEF1ZGlvTWFuYWdlciA9IHJlcXVpcmUoJ0F1ZGlvTWFuYWdlcicpO1xyXG5jb25zdCBVSU1hbmFnZXIgPSByZXF1aXJlKCdVSU1hbmFnZXInKTtcclxuY29uc3QgRGF0YU1hbmFnZXIgPSByZXF1aXJlKCdEYXRhTWFuYWdlcicpO1xyXG5jb25zdCBFdmVudE1hbmFnZXIgPSByZXF1aXJlKCdFdmVudE1hbmFnZXInKTtcclxuY29uc3QgSHR0cE1hbmFnZXIgPSByZXF1aXJlKCdIdHRwTWFuYWdlcicpO1xyXG5jb25zdCBHb29nbGVMb2dpbk1hbmFnZXIgPSByZXF1aXJlKCdHb29nbGVMb2dpbk1hbmFnZXInKTtcclxuXHJcbmxldCBHYW1lQXBwID0gY2MuQ2xhc3Moe1xyXG4gICAgcHJvcGVydGllczoge1xyXG4gICAgICAgIGV2ZW50TWFuYWdlcjogRXZlbnRNYW5hZ2VyLFxyXG4gICAgICAgIGRhdGFNYW5hZ2VyOiBEYXRhTWFuYWdlcixcclxuICAgICAgICBhdWRpb01hbmFnZXI6IEF1ZGlvTWFuYWdlcixcclxuICAgICAgICBodHRwTWFuYWdlcjogSHR0cE1hbmFnZXIsXHJcbiAgICAgICAgZ29vZ2xlTG9naW5NYW5hZ2VyOiBHb29nbGVMb2dpbk1hbmFnZXIsXHJcbiAgICAgICAgdWlNYW5hZ2VyOiBVSU1hbmFnZXIsXHJcbiAgICB9LFxyXG5cclxuICAgIGN0b3IoKSB7XHJcbiAgICAgICAgdGhpcy5ldmVudE1hbmFnZXIgPSBuZXcgRXZlbnRNYW5hZ2VyKCk7XHJcbiAgICAgICAgdGhpcy5kYXRhTWFuYWdlciA9IG5ldyBEYXRhTWFuYWdlcigpO1xyXG4gICAgICAgIHRoaXMuYXVkaW9NYW5hZ2VyID0gbmV3IEF1ZGlvTWFuYWdlcigpO1xyXG4gICAgICAgIHRoaXMuaHR0cE1hbmFnZXIgPSBuZXcgSHR0cE1hbmFnZXIoKTtcclxuICAgICAgICB0aGlzLmdvb2dsZUxvZ2luTWFuYWdlciA9IG5ldyBHb29nbGVMb2dpbk1hbmFnZXIoKTtcclxuICAgICAgICB0aGlzLnVpTWFuYWdlciA9IG51bGw7XHJcbiAgICB9LFxyXG5cclxuICAgIFN0YXJ0KCkge1xyXG4gICAgICAgIC8vIOWIneWni+WMlkdvb2dsZeeZu+W9lVxyXG4gICAgICAgIHRoaXMuZ29vZ2xlTG9naW5NYW5hZ2VyLmluaXQoKHN1Y2Nlc3MpID0+IHtcclxuICAgICAgICAgICAgaWYgKHN1Y2Nlc3MpIHtcclxuICAgICAgICAgICAgICAgIGNvbnNvbGUubG9nKCdHb29nbGUgU2lnbi1JbiBpbml0aWFsaXplZCcpO1xyXG4gICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgY29uc29sZS5lcnJvcignRmFpbGVkIHRvIGluaXRpYWxpemUgR29vZ2xlIFNpZ24tSW4nKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0pO1xyXG4gICAgfSxcclxufSk7XHJcbmlmICghQ0NfRURJVE9SKSB7XHJcbiAgICBjb25zb2xlLmxvZygn5Yid5aeL5YyWR2FtZUFwcCcpO1xyXG4gICAgd2luZG93LkdhbWVBcHAgPSBuZXcgR2FtZUFwcCgpO1xyXG4gICAgd2luZG93LkdhbWVBcHAuU3RhcnQoKTtcclxufVxyXG4iXX0=