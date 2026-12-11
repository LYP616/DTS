
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/game/Joystick.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'a085ato4b5AsrP+bIxB9yZe', 'Joystick');
// scripts/game/Joystick.js

"use strict";

var _JoystickCommon = _interopRequireDefault(require("JoystickCommon"));
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }
cc.Class({
  "extends": cc.Component,
  properties: {
    dot: {
      "default": null,
      type: cc.Node,
      displayName: '杆子',
      tooltip: '摇杆操纵点'
    },
    ring: {
      "default": null,
      type: cc.Node,
      displayName: '底部圈子',
      tooltip: '摇杆背景节点'
    },
    player: {
      "default": null,
      type: cc.Node,
      displayName: '操控角色',
      tooltip: '操控角色'
    },
    joystickType: {
      "default": _JoystickCommon["default"].JoystickType.FIXED,
      type: _JoystickCommon["default"].JoystickType,
      displayName: '触摸类型',
      tooltip: '定死的还是随触摸位置变化的'
    },
    directionType: {
      "default": _JoystickCommon["default"].DirectionType.ALL,
      type: _JoystickCommon["default"].DirectionType,
      displayName: '方向限制',
      tooltip: '四向，八向，万向'
    },
    _stickPos: {
      "default": null,
      type: cc.Node,
      tooltip: '摇杆所在位置'
    },
    _touchLocation: {
      "default": null,
      type: cc.Node,
      tooltip: '触摸位置'
    }
  },
  onLoad: function onLoad() {
    this._radius = this.ring.width / 2;
    this._initTouchEvent();
    // hide joystick when follow
    if (this.joystickType == _JoystickCommon["default"].JoystickType.FOLLOW) {
      this.node.opacity = 0;
    }
  },
  _initTouchEvent: function _initTouchEvent() {
    // set the size of joystick node to control scale
    var self = this;
    self.node.on(cc.Node.EventType.TOUCH_START, self._touchStartEvent, self);
    self.node.on(cc.Node.EventType.TOUCH_MOVE, self._touchMoveEvent, self);
    self.node.on(cc.Node.EventType.TOUCH_END, self._touchEndEvent, self);
    self.node.on(cc.Node.EventType.TOUCH_CANCEL, self._touchEndEvent, self);
  },
  _touchStartEvent: function _touchStartEvent(event) {
    if (this.player == null || this.player == undefined) return;
    // this.player = this.player.getComponent('Player') || this.player.getComponent('ParatrooperPlayer')

    var touchPos = this.node.convertToNodeSpaceAR(event.getLocation());
    if (this.joystickType === _JoystickCommon["default"].JoystickType.FIXED) {
      this._stickPos = this.ring.getPosition();

      // 触摸点与圆圈中心的距离
      var distance = touchPos.sub(this.ring.getPosition()).mag();

      // 手指在圆圈内触摸,控杆跟随触摸点
      if (this._radius > distance) {
        this.dot.setPosition(touchPos);
      }
    } else if (this.joystickType === _JoystickCommon["default"].JoystickType.FOLLOW) {
      // 记录摇杆位置，给 touch move 使用
      this._stickPos = touchPos;
      this.node.opacity = 255;
      this._touchLocation = event.getLocation();

      // 更改摇杆的位置
      this.ring.setPosition(touchPos);
      this.dot.setPosition(touchPos);
    }
  },
  _touchMoveEvent: function _touchMoveEvent(event) {
    if (this.joystickType === _JoystickCommon["default"].JoystickType.FOLLOW) {
      // 如果 touch start 位置和 touch move 相同，禁止移动
      if (this._touchLocation === event.getLocation()) {
        return false;
      }
    }

    // 以圆圈为锚点获取触摸坐标
    var touchPos = this.ring.convertToNodeSpaceAR(event.getLocation());
    var distance = touchPos.mag();

    // 由于摇杆的 postion 是以父节点为锚点，所以定位要加上 touch start 时的位置
    var posX = this._stickPos.x + touchPos.x;
    var posY = this._stickPos.y + touchPos.y;

    // 归一化
    var p = cc.v2(posX, posY).sub(this.ring.getPosition()).normalize();
    if (this._radius > distance) {
      this.dot.setPosition(cc.v2(posX, posY));
      // this.player.setSpeedType(JoystickCommon.SpeedType.NORMAL)
    } else {
      // 控杆永远保持在圈内，并在圈内跟随触摸更新角度
      var x = this._stickPos.x + p.x * this._radius;
      var y = this._stickPos.y + p.y * this._radius;
      this.dot.setPosition(cc.v2(x, y));
      // this.player.setSpeedType(JoystickCommon.SpeedType.FAST)
    }

    if (this.player == null || this.player == undefined) return;
    this.player.setSpeedType(_JoystickCommon["default"].SpeedType.FAST);
    // this.player.moveDir = p
    this.player.setDir(p);
  },
  _touchEndEvent: function _touchEndEvent() {
    this.dot.setPosition(this.ring.getPosition());
    if (this.joystickType == _JoystickCommon["default"].JoystickType.FOLLOW) {
      this.node.opacity = 0;
    }
    if (this.player == null || this.player == undefined) return;
    this.player.setSpeedType(_JoystickCommon["default"].SpeedType.STOP);
  } // methods
  // setPlayerSpeed() {
  //   this.player = this.player.getComponent('Player');
  //   this.player.moveDir = p;
  //   this.player.speedType = JoystickCommon.SpeedType.NORMAL;
  // },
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZ2FtZVxcSm95c3RpY2suanMiXSwibmFtZXMiOlsiX0pveXN0aWNrQ29tbW9uIiwiX2ludGVyb3BSZXF1aXJlRGVmYXVsdCIsInJlcXVpcmUiLCJvYmoiLCJfX2VzTW9kdWxlIiwiY2MiLCJDbGFzcyIsIkNvbXBvbmVudCIsInByb3BlcnRpZXMiLCJkb3QiLCJ0eXBlIiwiTm9kZSIsImRpc3BsYXlOYW1lIiwidG9vbHRpcCIsInJpbmciLCJwbGF5ZXIiLCJqb3lzdGlja1R5cGUiLCJKb3lzdGlja0NvbW1vbiIsIkpveXN0aWNrVHlwZSIsIkZJWEVEIiwiZGlyZWN0aW9uVHlwZSIsIkRpcmVjdGlvblR5cGUiLCJBTEwiLCJfc3RpY2tQb3MiLCJfdG91Y2hMb2NhdGlvbiIsIm9uTG9hZCIsIl9yYWRpdXMiLCJ3aWR0aCIsIl9pbml0VG91Y2hFdmVudCIsIkZPTExPVyIsIm5vZGUiLCJvcGFjaXR5Iiwic2VsZiIsIm9uIiwiRXZlbnRUeXBlIiwiVE9VQ0hfU1RBUlQiLCJfdG91Y2hTdGFydEV2ZW50IiwiVE9VQ0hfTU9WRSIsIl90b3VjaE1vdmVFdmVudCIsIlRPVUNIX0VORCIsIl90b3VjaEVuZEV2ZW50IiwiVE9VQ0hfQ0FOQ0VMIiwiZXZlbnQiLCJ1bmRlZmluZWQiLCJ0b3VjaFBvcyIsImNvbnZlcnRUb05vZGVTcGFjZUFSIiwiZ2V0TG9jYXRpb24iLCJnZXRQb3NpdGlvbiIsImRpc3RhbmNlIiwic3ViIiwibWFnIiwic2V0UG9zaXRpb24iLCJwb3NYIiwieCIsInBvc1kiLCJ5IiwicCIsInYyIiwibm9ybWFsaXplIiwic2V0U3BlZWRUeXBlIiwiU3BlZWRUeXBlIiwiRkFTVCIsInNldERpciIsIlNUT1AiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsSUFBQUEsZUFBQSxHQUFBQyxzQkFBQSxDQUFBQyxPQUFBO0FBQTJDLFNBQUFELHVCQUFBRSxHQUFBLFdBQUFBLEdBQUEsSUFBQUEsR0FBQSxDQUFBQyxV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Q0osQ0FBQyxFQUFFRSxDQUFDLENBQUMsQ0FBQztNQUNqQztJQUNGOztJQUNBLElBQUksSUFBSSxDQUFDeEMsTUFBTSxJQUFJLElBQUksSUFBSSxJQUFJLENBQUNBLE1BQU0sSUFBSTRCLFNBQVMsRUFBRTtJQUNyRCxJQUFJLENBQUM1QixNQUFNLENBQUM0QyxZQUFZLENBQUMxQywwQkFBYyxDQUFDMkMsU0FBUyxDQUFDQyxJQUFJLENBQUM7SUFDdkQ7SUFDQSxJQUFJLENBQUM5QyxNQUFNLENBQUMrQyxNQUFNLENBQUNOLENBQUMsQ0FBQztFQUN2QixDQUFDO0VBRURoQixjQUFjLFdBQUFBLGVBQUEsRUFBRztJQUNmLElBQUksQ0FBQy9CLEdBQUcsQ0FBQzBDLFdBQVcsQ0FBQyxJQUFJLENBQUNyQyxJQUFJLENBQUNpQyxXQUFXLEVBQUUsQ0FBQztJQUM3QyxJQUFJLElBQUksQ0FBQy9CLFlBQVksSUFBSUMsMEJBQWMsQ0FBQ0MsWUFBWSxDQUFDVyxNQUFNLEVBQUU7TUFDM0QsSUFBSSxDQUFDQyxJQUFJLENBQUNDLE9BQU8sR0FBRyxDQUFDO0lBQ3ZCO0lBQ0EsSUFBSSxJQUFJLENBQUNoQixNQUFNLElBQUksSUFBSSxJQUFJLElBQUksQ0FBQ0EsTUFBTSxJQUFJNEIsU0FBUyxFQUFFO0lBQ3JELElBQUksQ0FBQzVCLE1BQU0sQ0FBQzRDLFlBQVksQ0FBQzFDLDBCQUFjLENBQUMyQyxTQUFTLENBQUNHLElBQUksQ0FBQztFQUN6RCxDQUFDLENBRUQ7RUFFQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0FBQ0YsQ0FBQyxDQUFDIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgSm95c3RpY2tDb21tb24gZnJvbSAnSm95c3RpY2tDb21tb24nXHJcblxyXG5jYy5DbGFzcyh7XHJcbiAgZXh0ZW5kczogY2MuQ29tcG9uZW50LFxyXG5cclxuICBwcm9wZXJ0aWVzOiB7XHJcbiAgICBkb3Q6IHtcclxuICAgICAgZGVmYXVsdDogbnVsbCxcclxuICAgICAgdHlwZTogY2MuTm9kZSxcclxuICAgICAgZGlzcGxheU5hbWU6ICfmnYblrZAnLFxyXG4gICAgICB0b29sdGlwOiAn5pGH5p2G5pON57q154K5JyxcclxuICAgIH0sXHJcbiAgICByaW5nOiB7XHJcbiAgICAgIGRlZmF1bHQ6IG51bGwsXHJcbiAgICAgIHR5cGU6IGNjLk5vZGUsXHJcbiAgICAgIGRpc3BsYXlOYW1lOiAn5bqV6YOo5ZyI5a2QJyxcclxuICAgICAgdG9vbHRpcDogJ+aRh+adhuiDjOaZr+iKgueCuScsXHJcbiAgICB9LFxyXG5cclxuICAgIHBsYXllcjoge1xyXG4gICAgICBkZWZhdWx0OiBudWxsLFxyXG4gICAgICB0eXBlOiBjYy5Ob2RlLFxyXG4gICAgICBkaXNwbGF5TmFtZTogJ+aTjeaOp+inkuiJsicsXHJcbiAgICAgIHRvb2x0aXA6ICfmk43mjqfop5LoibInLFxyXG4gICAgfSxcclxuXHJcbiAgICBqb3lzdGlja1R5cGU6IHtcclxuICAgICAgZGVmYXVsdDogSm95c3RpY2tDb21tb24uSm95c3RpY2tUeXBlLkZJWEVELFxyXG4gICAgICB0eXBlOiBKb3lzdGlja0NvbW1vbi5Kb3lzdGlja1R5cGUsXHJcbiAgICAgIGRpc3BsYXlOYW1lOiAn6Kem5pG457G75Z6LJyxcclxuICAgICAgdG9vbHRpcDogJ+Wumuatu+eahOi/mOaYr+maj+inpuaRuOS9jee9ruWPmOWMlueahCcsXHJcbiAgICB9LFxyXG4gICAgZGlyZWN0aW9uVHlwZToge1xyXG4gICAgICBkZWZhdWx0OiBKb3lzdGlja0NvbW1vbi5EaXJlY3Rpb25UeXBlLkFMTCxcclxuICAgICAgdHlwZTogSm95c3RpY2tDb21tb24uRGlyZWN0aW9uVHlwZSxcclxuICAgICAgZGlzcGxheU5hbWU6ICfmlrnlkJHpmZDliLYnLFxyXG4gICAgICB0b29sdGlwOiAn5Zub5ZCR77yM5YWr5ZCR77yM5LiH5ZCRJyxcclxuICAgIH0sXHJcbiAgICBfc3RpY2tQb3M6IHtcclxuICAgICAgZGVmYXVsdDogbnVsbCxcclxuICAgICAgdHlwZTogY2MuTm9kZSxcclxuICAgICAgdG9vbHRpcDogJ+aRh+adhuaJgOWcqOS9jee9ricsXHJcbiAgICB9LFxyXG4gICAgX3RvdWNoTG9jYXRpb246IHtcclxuICAgICAgZGVmYXVsdDogbnVsbCxcclxuICAgICAgdHlwZTogY2MuTm9kZSxcclxuICAgICAgdG9vbHRpcDogJ+inpuaRuOS9jee9ricsXHJcbiAgICB9LFxyXG4gIH0sXHJcblxyXG4gIG9uTG9hZCgpIHtcclxuICAgIHRoaXMuX3JhZGl1cyA9IHRoaXMucmluZy53aWR0aCAvIDI7XHJcbiAgICB0aGlzLl9pbml0VG91Y2hFdmVudCgpO1xyXG4gICAgLy8gaGlkZSBqb3lzdGljayB3aGVuIGZvbGxvd1xyXG4gICAgaWYgKHRoaXMuam95c3RpY2tUeXBlID09IEpveXN0aWNrQ29tbW9uLkpveXN0aWNrVHlwZS5GT0xMT1cpIHtcclxuICAgICAgdGhpcy5ub2RlLm9wYWNpdHkgPSAwO1xyXG4gICAgfVxyXG4gIH0sXHJcblxyXG4gIF9pbml0VG91Y2hFdmVudCgpIHtcclxuICAgIC8vIHNldCB0aGUgc2l6ZSBvZiBqb3lzdGljayBub2RlIHRvIGNvbnRyb2wgc2NhbGVcclxuICAgIGNvbnN0IHNlbGYgPSB0aGlzO1xyXG4gICAgc2VsZi5ub2RlLm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX1NUQVJULCBzZWxmLl90b3VjaFN0YXJ0RXZlbnQsIHNlbGYpO1xyXG4gICAgc2VsZi5ub2RlLm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX01PVkUsIHNlbGYuX3RvdWNoTW92ZUV2ZW50LCBzZWxmKTtcclxuICAgIHNlbGYubm9kZS5vbihjYy5Ob2RlLkV2ZW50VHlwZS5UT1VDSF9FTkQsIHNlbGYuX3RvdWNoRW5kRXZlbnQsIHNlbGYpO1xyXG4gICAgc2VsZi5ub2RlLm9uKGNjLk5vZGUuRXZlbnRUeXBlLlRPVUNIX0NBTkNFTCwgc2VsZi5fdG91Y2hFbmRFdmVudCwgc2VsZik7XHJcbiAgfSxcclxuXHJcbiAgX3RvdWNoU3RhcnRFdmVudChldmVudCkge1xyXG4gICAgaWYgKHRoaXMucGxheWVyID09IG51bGwgfHwgdGhpcy5wbGF5ZXIgPT0gdW5kZWZpbmVkKSByZXR1cm5cclxuICAgIC8vIHRoaXMucGxheWVyID0gdGhpcy5wbGF5ZXIuZ2V0Q29tcG9uZW50KCdQbGF5ZXInKSB8fCB0aGlzLnBsYXllci5nZXRDb21wb25lbnQoJ1BhcmF0cm9vcGVyUGxheWVyJylcclxuXHJcbiAgICBjb25zdCB0b3VjaFBvcyA9IHRoaXMubm9kZS5jb252ZXJ0VG9Ob2RlU3BhY2VBUihldmVudC5nZXRMb2NhdGlvbigpKTtcclxuXHJcbiAgICBpZiAodGhpcy5qb3lzdGlja1R5cGUgPT09IEpveXN0aWNrQ29tbW9uLkpveXN0aWNrVHlwZS5GSVhFRCkge1xyXG4gICAgICB0aGlzLl9zdGlja1BvcyA9IHRoaXMucmluZy5nZXRQb3NpdGlvbigpO1xyXG5cclxuICAgICAgLy8g6Kem5pG454K55LiO5ZyG5ZyI5Lit5b+D55qE6Led56a7XHJcbiAgICAgIGNvbnN0IGRpc3RhbmNlID0gdG91Y2hQb3Muc3ViKHRoaXMucmluZy5nZXRQb3NpdGlvbigpKS5tYWcoKTtcclxuXHJcbiAgICAgIC8vIOaJi+aMh+WcqOWchuWciOWGheinpuaRuCzmjqfmnYbot5/pmo/op6bmkbjngrlcclxuICAgICAgaWYgKHRoaXMuX3JhZGl1cyA+IGRpc3RhbmNlKSB7XHJcbiAgICAgICAgdGhpcy5kb3Quc2V0UG9zaXRpb24odG91Y2hQb3MpO1xyXG4gICAgICB9XHJcblxyXG4gICAgfSBlbHNlIGlmICh0aGlzLmpveXN0aWNrVHlwZSA9PT0gSm95c3RpY2tDb21tb24uSm95c3RpY2tUeXBlLkZPTExPVykge1xyXG5cclxuICAgICAgLy8g6K6w5b2V5pGH5p2G5L2N572u77yM57uZIHRvdWNoIG1vdmUg5L2/55SoXHJcbiAgICAgIHRoaXMuX3N0aWNrUG9zID0gdG91Y2hQb3M7XHJcbiAgICAgIHRoaXMubm9kZS5vcGFjaXR5ID0gMjU1O1xyXG4gICAgICB0aGlzLl90b3VjaExvY2F0aW9uID0gZXZlbnQuZ2V0TG9jYXRpb24oKTtcclxuXHJcbiAgICAgIC8vIOabtOaUueaRh+adhueahOS9jee9rlxyXG4gICAgICB0aGlzLnJpbmcuc2V0UG9zaXRpb24odG91Y2hQb3MpO1xyXG4gICAgICB0aGlzLmRvdC5zZXRQb3NpdGlvbih0b3VjaFBvcyk7XHJcbiAgICB9XHJcbiAgfSxcclxuXHJcbiAgX3RvdWNoTW92ZUV2ZW50KGV2ZW50KSB7XHJcbiAgICBpZiAodGhpcy5qb3lzdGlja1R5cGUgPT09IEpveXN0aWNrQ29tbW9uLkpveXN0aWNrVHlwZS5GT0xMT1cpIHtcclxuICAgICAgLy8g5aaC5p6cIHRvdWNoIHN0YXJ0IOS9jee9ruWSjCB0b3VjaCBtb3ZlIOebuOWQjO+8jOemgeatouenu+WKqFxyXG4gICAgICBpZiAodGhpcy5fdG91Y2hMb2NhdGlvbiA9PT0gZXZlbnQuZ2V0TG9jYXRpb24oKSkge1xyXG4gICAgICAgIHJldHVybiBmYWxzZTtcclxuICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIC8vIOS7peWchuWciOS4uumUmueCueiOt+WPluinpuaRuOWdkOagh1xyXG4gICAgY29uc3QgdG91Y2hQb3MgPSB0aGlzLnJpbmcuY29udmVydFRvTm9kZVNwYWNlQVIoZXZlbnQuZ2V0TG9jYXRpb24oKSk7XHJcbiAgICBjb25zdCBkaXN0YW5jZSA9IHRvdWNoUG9zLm1hZygpO1xyXG5cclxuICAgIC8vIOeUseS6juaRh+adhueahCBwb3N0aW9uIOaYr+S7peeItuiKgueCueS4uumUmueCue+8jOaJgOS7peWumuS9jeimgeWKoOS4iiB0b3VjaCBzdGFydCDml7bnmoTkvY3nva5cclxuICAgIGNvbnN0IHBvc1ggPSB0aGlzLl9zdGlja1Bvcy54ICsgdG91Y2hQb3MueDtcclxuICAgIGNvbnN0IHBvc1kgPSB0aGlzLl9zdGlja1Bvcy55ICsgdG91Y2hQb3MueTtcclxuXHJcbiAgICAvLyDlvZLkuIDljJZcclxuICAgIGNvbnN0IHAgPSBjYy52Mihwb3NYLCBwb3NZKS5zdWIodGhpcy5yaW5nLmdldFBvc2l0aW9uKCkpLm5vcm1hbGl6ZSgpO1xyXG5cclxuICAgIGlmICh0aGlzLl9yYWRpdXMgPiBkaXN0YW5jZSkge1xyXG4gICAgICB0aGlzLmRvdC5zZXRQb3NpdGlvbihjYy52Mihwb3NYLCBwb3NZKSk7XHJcbiAgICAgIC8vIHRoaXMucGxheWVyLnNldFNwZWVkVHlwZShKb3lzdGlja0NvbW1vbi5TcGVlZFR5cGUuTk9STUFMKVxyXG4gICAgfSBlbHNlIHtcclxuICAgICAgLy8g5o6n5p2G5rC46L+c5L+d5oyB5Zyo5ZyI5YaF77yM5bm25Zyo5ZyI5YaF6Lef6ZqP6Kem5pG45pu05paw6KeS5bqmXHJcbiAgICAgIGNvbnN0IHggPSB0aGlzLl9zdGlja1Bvcy54ICsgcC54ICogdGhpcy5fcmFkaXVzO1xyXG4gICAgICBjb25zdCB5ID0gdGhpcy5fc3RpY2tQb3MueSArIHAueSAqIHRoaXMuX3JhZGl1cztcclxuICAgICAgdGhpcy5kb3Quc2V0UG9zaXRpb24oY2MudjIoeCwgeSkpO1xyXG4gICAgICAvLyB0aGlzLnBsYXllci5zZXRTcGVlZFR5cGUoSm95c3RpY2tDb21tb24uU3BlZWRUeXBlLkZBU1QpXHJcbiAgICB9XHJcbiAgICBpZiAodGhpcy5wbGF5ZXIgPT0gbnVsbCB8fCB0aGlzLnBsYXllciA9PSB1bmRlZmluZWQpIHJldHVyblxyXG4gICAgdGhpcy5wbGF5ZXIuc2V0U3BlZWRUeXBlKEpveXN0aWNrQ29tbW9uLlNwZWVkVHlwZS5GQVNUKVxyXG4gICAgLy8gdGhpcy5wbGF5ZXIubW92ZURpciA9IHBcclxuICAgIHRoaXMucGxheWVyLnNldERpcihwKVxyXG4gIH0sXHJcblxyXG4gIF90b3VjaEVuZEV2ZW50KCkge1xyXG4gICAgdGhpcy5kb3Quc2V0UG9zaXRpb24odGhpcy5yaW5nLmdldFBvc2l0aW9uKCkpO1xyXG4gICAgaWYgKHRoaXMuam95c3RpY2tUeXBlID09IEpveXN0aWNrQ29tbW9uLkpveXN0aWNrVHlwZS5GT0xMT1cpIHtcclxuICAgICAgdGhpcy5ub2RlLm9wYWNpdHkgPSAwO1xyXG4gICAgfVxyXG4gICAgaWYgKHRoaXMucGxheWVyID09IG51bGwgfHwgdGhpcy5wbGF5ZXIgPT0gdW5kZWZpbmVkKSByZXR1cm5cclxuICAgIHRoaXMucGxheWVyLnNldFNwZWVkVHlwZShKb3lzdGlja0NvbW1vbi5TcGVlZFR5cGUuU1RPUClcclxuICB9LFxyXG5cclxuICAvLyBtZXRob2RzXHJcblxyXG4gIC8vIHNldFBsYXllclNwZWVkKCkge1xyXG4gIC8vICAgdGhpcy5wbGF5ZXIgPSB0aGlzLnBsYXllci5nZXRDb21wb25lbnQoJ1BsYXllcicpO1xyXG4gIC8vICAgdGhpcy5wbGF5ZXIubW92ZURpciA9IHA7XHJcbiAgLy8gICB0aGlzLnBsYXllci5zcGVlZFR5cGUgPSBKb3lzdGlja0NvbW1vbi5TcGVlZFR5cGUuTk9STUFMO1xyXG4gIC8vIH0sXHJcbn0pO1xyXG4iXX0=