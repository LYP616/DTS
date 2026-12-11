
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/game/ParatrooperPlayer.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '248fc4jZoZIZJMVVhMKdpCk', 'ParatrooperPlayer');
// scripts/game/ParatrooperPlayer.js

"use strict";

var _JoystickCommon = require("JoystickCommon");
cc.Class({
  "extends": cc.Component,
  properties: {
    // from joystick
    moveDir: {
      "default": cc.v2(1, 0),
      displayName: 'Move Dir',
      tooltip: '移动方向'
    },
    _speedType: {
      "default": _JoystickCommon.SpeedType.STOP,
      displayName: 'Speed Type',
      type: _JoystickCommon.SpeedType,
      tooltip: '速度级别'
    },
    // from self
    _moveSpeed: {
      "default": 0,
      displayName: 'Move Speed',
      tooltip: '移动速度'
    },
    stopSpeed: {
      "default": 0,
      type: cc.Integer,
      tooltip: '停止时速度'
    },
    fastSpeed: {
      "default": 100,
      type: cc.Integer,
      tooltip: '最快速度'
    },
    _borderGroup: []
  },
  onLoad: function onLoad() {},
  onEnable: function onEnable() {},
  onDisable: function onDisable() {},
  onDestroy: function onDestroy() {},
  init: function init(_bg) {
    this._borderGroup = _bg;
  },
  // methods
  move: function move() {
    var newPos = this.node.position.add(this.moveDir.mul(this._moveSpeed / 60));
    if (newPos.x < this._borderGroup[0].x) {
      newPos.x = this._borderGroup[0].x;
    }
    if (newPos.x > this._borderGroup[1].x) {
      newPos.x = this._borderGroup[1].x;
    }
    if (newPos.y > this._borderGroup[0].y) {
      newPos.y = this._borderGroup[0].y;
    }
    if (newPos.y < this._borderGroup[2].y) {
      newPos.y = this._borderGroup[2].y;
    }
    this.node.setPosition(newPos);
  },
  setSpeedType: function setSpeedType(_type) {
    if (this._isDie) return;
    if (this._speedType != _type) {
      this._speedType = _type;
    }
  },
  setDir: function setDir(_dir) {
    this.moveDir = _dir;
  },
  update: function update(dt) {
    switch (this._speedType) {
      case _JoystickCommon.SpeedType.STOP:
        this._moveSpeed = this.stopSpeed;
        break;
      case _JoystickCommon.SpeedType.NORMAL:
        this._moveSpeed = this.fastSpeed;
        break;
      case _JoystickCommon.SpeedType.FAST:
        this._moveSpeed = this.fastSpeed;
        break;
      default:
        break;
    }
    this.move();
  },
  lateUpdate: function lateUpdate(dt) {
    // this.mainC.node.setPosition(this.player.position)
    // this.testC.node.setPosition(this.player.position)
    GameApp.uiManager.mapCamera.node.setPosition(this.node.position);
    // this.mipmapCamera.node.setPosition(this.node.position)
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZ2FtZVxcUGFyYXRyb29wZXJQbGF5ZXIuanMiXSwibmFtZXMiOlsiX0pveXN0aWNrQ29tbW9uIiwicmVxdWlyZSIsImNjIiwiQ2xhc3MiLCJDb21wb25lbnQiLCJwcm9wZXJ0aWVzIiwibW92ZURpciIsInYyIiwiZGlzcGxheU5hbWUiLCJ0b29sdGlwIiwiX3NwZWVkVHlwZSIsIlNwZWVkVHlwZSIsIlNUT1AiLCJ0eXBlIiwiX21vdmVTcGVlZCIsInN0b3BTcGVlZCIsIkludGVnZXIiLCJmYXN0U3BlZWQiLCJfYm9yZGVyR3JvdXAiLCJvbkxvYWQiLCJvbkVuYWJsZSIsIm9uRGlzYWJsZSIsIm9uRGVzdHJveSIsImluaXQiLCJfYmciLCJtb3ZlIiwibmV3UG9zIiwibm9kZSIsInBvc2l0aW9uIiwiYWRkIiwibXVsIiwieCIsInkiLCJzZXRQb3NpdGlvbiIsInNldFNwZWVkVHlwZSIsIl90eXBlIiwiX2lzRGllIiwic2V0RGlyIiwiX2RpciIsInVwZGF0ZSIsImR0IiwiTk9STUFMIiwiRkFTVCIsImxhdGVVcGRhdGUiLCJHYW1lQXBwIiwidWlNYW5hZ2VyIiwibWFwQ2FtZXJhIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLElBQUFBLGVBQUEsR0FBQUMsT0FBQTtBQUVBQyxFQUFFLENBQUNDLEtBQUssQ0FBQztFQUNMLFdBQVNELEVBQUUsQ0FBQ0UsU0FBUztFQUNyQkMsVUFBVSxFQUFFO0lBRVI7SUFDQUMsT0FBTyxFQUFFO01BQ0wsV0FBU0osRUFBRSxDQUFDSyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQztNQUNwQkMsV0FBVyxFQUFFLFVBQVU7TUFDdkJDLE9BQU8sRUFBRTtJQUNiLENBQUM7SUFDREMsVUFBVSxFQUFFO01BQ1IsV0FBU0MseUJBQVMsQ0FBQ0MsSUFBSTtNQUN2QkosV0FBVyxFQUFFLFlBQVk7TUFDekJLLElBQUksRUFBRUYseUJBQVM7TUFDZkYsT0FBTyxFQUFFO0lBQ2IsQ0FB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QUFJLENBQUNHLFNBQVM7UUFDaEM7TUFDSixLQUFLTix5QkFBUyxDQUFDK0IsSUFBSTtRQUNmLElBQUksQ0FBQzVCLFVBQVUsR0FBRyxJQUFJLENBQUNHLFNBQVM7UUFDaEM7TUFDSjtRQUNJO0lBQU07SUFFZCxJQUFJLENBQUNRLElBQUksRUFBRTtFQUVmLENBQUM7RUFDRGtCLFVBQVUsV0FBQUEsV0FBQ0gsRUFBRSxFQUFFO0lBQ1g7SUFDQTtJQUNBSSxPQUFPLENBQUNDLFNBQVMsQ0FBQ0MsU0FBUyxDQUFDbkIsSUFBSSxDQUFDTSxXQUFXLENBQUMsSUFBSSxDQUFDTixJQUFJLENBQUNDLFFBQVEsQ0FBQztJQUNoRTtFQUNKO0FBRUosQ0FBQyxDQUFDIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBTcGVlZFR5cGUgfSBmcm9tICdKb3lzdGlja0NvbW1vbidcclxuXHJcbmNjLkNsYXNzKHtcclxuICAgIGV4dGVuZHM6IGNjLkNvbXBvbmVudCxcclxuICAgIHByb3BlcnRpZXM6IHtcclxuXHJcbiAgICAgICAgLy8gZnJvbSBqb3lzdGlja1xyXG4gICAgICAgIG1vdmVEaXI6IHtcclxuICAgICAgICAgICAgZGVmYXVsdDogY2MudjIoMSwgMCksXHJcbiAgICAgICAgICAgIGRpc3BsYXlOYW1lOiAnTW92ZSBEaXInLFxyXG4gICAgICAgICAgICB0b29sdGlwOiAn56e75Yqo5pa55ZCRJyxcclxuICAgICAgICB9LFxyXG4gICAgICAgIF9zcGVlZFR5cGU6IHtcclxuICAgICAgICAgICAgZGVmYXVsdDogU3BlZWRUeXBlLlNUT1AsXHJcbiAgICAgICAgICAgIGRpc3BsYXlOYW1lOiAnU3BlZWQgVHlwZScsXHJcbiAgICAgICAgICAgIHR5cGU6IFNwZWVkVHlwZSxcclxuICAgICAgICAgICAgdG9vbHRpcDogJ+mAn+W6pue6p+WIqydcclxuICAgICAgICB9LFxyXG5cclxuICAgICAgICAvLyBmcm9tIHNlbGZcclxuICAgICAgICBfbW92ZVNwZWVkOiB7XHJcbiAgICAgICAgICAgIGRlZmF1bHQ6IDAsXHJcbiAgICAgICAgICAgIGRpc3BsYXlOYW1lOiAnTW92ZSBTcGVlZCcsXHJcbiAgICAgICAgICAgIHRvb2x0aXA6ICfnp7vliqjpgJ/luqYnXHJcbiAgICAgICAgfSxcclxuXHJcbiAgICAgICAgc3RvcFNwZWVkOiB7XHJcbiAgICAgICAgICAgIGRlZmF1bHQ6IDAsXHJcbiAgICAgICAgICAgIHR5cGU6IGNjLkludGVnZXIsXHJcbiAgICAgICAgICAgIHRvb2x0aXA6ICflgZzmraLml7bpgJ/luqYnXHJcbiAgICAgICAgfSxcclxuICAgICAgICBmYXN0U3BlZWQ6IHtcclxuICAgICAgICAgICAgZGVmYXVsdDogMTAwLFxyXG4gICAgICAgICAgICB0eXBlOiBjYy5JbnRlZ2VyLFxyXG4gICAgICAgICAgICB0b29sdGlwOiAn5pyA5b+r6YCf5bqmJ1xyXG4gICAgICAgIH0sXHJcbiAgICAgICAgX2JvcmRlckdyb3VwOiBbXVxyXG4gICAgfSxcclxuICAgIG9uTG9hZCgpIHtcclxuICAgIH0sXHJcbiAgICBvbkVuYWJsZSgpIHtcclxuXHJcbiAgICB9LFxyXG4gICAgb25EaXNhYmxlKCkge1xyXG5cclxuICAgIH0sXHJcbiAgICBvbkRlc3Ryb3koKSB7XHJcblxyXG4gICAgfSxcclxuICAgIGluaXQoX2JnKSB7XHJcbiAgICAgICAgdGhpcy5fYm9yZGVyR3JvdXAgPSBfYmdcclxuICAgIH0sXHJcbiAgICAvLyBtZXRob2RzXHJcbiAgICBtb3ZlKCkge1xyXG4gICAgICAgIGxldCBuZXdQb3MgPSB0aGlzLm5vZGUucG9zaXRpb24uYWRkKHRoaXMubW92ZURpci5tdWwodGhpcy5fbW92ZVNwZWVkIC8gNjApKTtcclxuICAgICAgICBpZiAobmV3UG9zLnggPCB0aGlzLl9ib3JkZXJHcm91cFswXS54KSB7XHJcbiAgICAgICAgICAgIG5ld1Bvcy54ID0gdGhpcy5fYm9yZGVyR3JvdXBbMF0ueFxyXG4gICAgICAgIH1cclxuICAgICAgICBpZiAobmV3UG9zLnggPiB0aGlzLl9ib3JkZXJHcm91cFsxXS54KSB7XHJcbiAgICAgICAgICAgIG5ld1Bvcy54ID0gdGhpcy5fYm9yZGVyR3JvdXBbMV0ueFxyXG4gICAgICAgIH1cclxuICAgICAgICBpZiAobmV3UG9zLnkgPiB0aGlzLl9ib3JkZXJHcm91cFswXS55KSB7XHJcbiAgICAgICAgICAgIG5ld1Bvcy55ID0gdGhpcy5fYm9yZGVyR3JvdXBbMF0ueVxyXG4gICAgICAgIH1cclxuICAgICAgICBpZiAobmV3UG9zLnkgPCB0aGlzLl9ib3JkZXJHcm91cFsyXS55KSB7XHJcbiAgICAgICAgICAgIG5ld1Bvcy55ID0gdGhpcy5fYm9yZGVyR3JvdXBbMl0ueVxyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLm5vZGUuc2V0UG9zaXRpb24obmV3UG9zKTtcclxuICAgIH0sXHJcbiAgICBzZXRTcGVlZFR5cGUoX3R5cGUpIHtcclxuICAgICAgICBpZiAodGhpcy5faXNEaWUpIHJldHVybjtcclxuICAgICAgICBpZiAodGhpcy5fc3BlZWRUeXBlICE9IF90eXBlKSB7XHJcbiAgICAgICAgICAgIHRoaXMuX3NwZWVkVHlwZSA9IF90eXBlXHJcbiAgICAgICAgfVxyXG4gICAgfSxcclxuICAgIHNldERpcihfZGlyKSB7XHJcbiAgICAgICAgdGhpcy5tb3ZlRGlyID0gX2RpclxyXG4gICAgfSxcclxuICAgIHVwZGF0ZShkdCkge1xyXG4gICAgICAgIHN3aXRjaCAodGhpcy5fc3BlZWRUeXBlKSB7XHJcbiAgICAgICAgICAgIGNhc2UgU3BlZWRUeXBlLlNUT1A6XHJcbiAgICAgICAgICAgICAgICB0aGlzLl9tb3ZlU3BlZWQgPSB0aGlzLnN0b3BTcGVlZDtcclxuICAgICAgICAgICAgICAgIGJyZWFrO1xyXG4gICAgICAgICAgICBjYXNlIFNwZWVkVHlwZS5OT1JNQUw6XHJcbiAgICAgICAgICAgICAgICB0aGlzLl9tb3ZlU3BlZWQgPSB0aGlzLmZhc3RTcGVlZFxyXG4gICAgICAgICAgICAgICAgYnJlYWs7XHJcbiAgICAgICAgICAgIGNhc2UgU3BlZWRUeXBlLkZBU1Q6XHJcbiAgICAgICAgICAgICAgICB0aGlzLl9tb3ZlU3BlZWQgPSB0aGlzLmZhc3RTcGVlZFxyXG4gICAgICAgICAgICAgICAgYnJlYWs7XHJcbiAgICAgICAgICAgIGRlZmF1bHQ6XHJcbiAgICAgICAgICAgICAgICBicmVhaztcclxuICAgICAgICB9XHJcbiAgICAgICAgdGhpcy5tb3ZlKCk7XHJcblxyXG4gICAgfSxcclxuICAgIGxhdGVVcGRhdGUoZHQpIHtcclxuICAgICAgICAvLyB0aGlzLm1haW5DLm5vZGUuc2V0UG9zaXRpb24odGhpcy5wbGF5ZXIucG9zaXRpb24pXHJcbiAgICAgICAgLy8gdGhpcy50ZXN0Qy5ub2RlLnNldFBvc2l0aW9uKHRoaXMucGxheWVyLnBvc2l0aW9uKVxyXG4gICAgICAgIEdhbWVBcHAudWlNYW5hZ2VyLm1hcENhbWVyYS5ub2RlLnNldFBvc2l0aW9uKHRoaXMubm9kZS5wb3NpdGlvbilcclxuICAgICAgICAvLyB0aGlzLm1pcG1hcENhbWVyYS5ub2RlLnNldFBvc2l0aW9uKHRoaXMubm9kZS5wb3NpdGlvbilcclxuICAgIH0sXHJcblxyXG59KTtcclxuIl19