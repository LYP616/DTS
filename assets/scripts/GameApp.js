const AudioManager = require('AudioManager');
const UIManager = require('UIManager');
const DataManager = require('DataManager');
const EventManager = require('EventManager');

let GameApp = cc.Class({
    properties: {
        eventManager: EventManager,
        dataManager: DataManager,
        audioManager: AudioManager,
        // httpManager: HttpManager,
        // socketManager: SocketManager,
        uiManager: UIManager,

    },

    ctor() {
        this.eventManager = new EventManager();
        this.dataManager = new DataManager();
        this.audioManager = new AudioManager();
        // this.httpManager = new HttpManager();
        // this.socketManager = new SocketManager();
        this.uiManager = null;
        // this.protocol = require("Protocol");
    },

    Start() {
        // this.protocol.Initialize();
        cc.debug.setDisplayStats(false);
    },
});
if (!CC_EDITOR) {
    console.log('Initializing GameApp');
    window.GameApp = new GameApp();
    window.GameApp.Start();
}
