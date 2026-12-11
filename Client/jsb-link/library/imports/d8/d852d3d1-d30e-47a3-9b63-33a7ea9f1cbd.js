"use strict";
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