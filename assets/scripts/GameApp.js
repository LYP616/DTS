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
        // cc.debug.setDisplayStats(false);   // Close the fps panel in the bottom-left corner when Creator debugging
        // var manager = cc.director.getCollisionManager();  // Get collision detection class
        // manager.enabled = true   //Enable collision detection
        // manager.enabledDebugDraw = true //Show collision detection area
    },
});
if (!CC_EDITOR) {
    console.log('Initializing GameApp');
    window.GameApp = new GameApp();
    window.GameApp.Start();
}
