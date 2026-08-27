const AudioManager = require('AudioManager');
const UIManager = require('UIManager');
const DataManager = require('DataManager');
const EventManager = require('EventManager');
const HttpManager = require('HttpManager');
const GoogleLoginManager = require('GoogleLoginManager');

let GameApp = cc.Class({
    properties: {
        eventManager: EventManager,
        dataManager: DataManager,
        audioManager: AudioManager,
        httpManager: HttpManager,
        googleLoginManager: GoogleLoginManager,
        uiManager: UIManager,
    },

    ctor() {
        this.eventManager = new EventManager();
        this.dataManager = new DataManager();
        this.audioManager = new AudioManager();
        this.httpManager = new HttpManager();
        this.googleLoginManager = new GoogleLoginManager();
        this.uiManager = null;
    },

    Start() {
        // 初始化Google登录
        this.googleLoginManager.init((success) => {
            if (success) {
                console.log('Google Sign-In initialized');
            } else {
                console.error('Failed to initialize Google Sign-In');
            }
        });
    },
});
if (!CC_EDITOR) {
    console.log('初始化GameApp');
    window.GameApp = new GameApp();
    window.GameApp.Start();
}
