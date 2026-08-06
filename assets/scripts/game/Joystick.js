import JoystickCommon from 'JoystickCommon'

cc.Class({
  extends: cc.Component,

  properties: {
    dot: {
      default: null,
      type: cc.Node,
      displayName: 'Stick',
      tooltip: 'Joystick Control Point',
    },
    ring: {
      default: null,
      type: cc.Node,
      displayName: 'Bottom Ring',
      tooltip: 'Joystick Background Node',
    },

    player: {
      default: null,
      type: cc.Node,
      displayName: 'Controlled Character',
      tooltip: 'Controlled Character',
    },

    joystickType: {
      default: JoystickCommon.JoystickType.FIXED,
      type: JoystickCommon.JoystickType,
      displayName: 'Touch Type',
      tooltip: 'Fixed or changes with touch position',
    },
    directionType: {
      default: JoystickCommon.DirectionType.ALL,
      type: JoystickCommon.DirectionType,
      displayName: 'Direction Limit',
      tooltip: 'Four-direction, eight-direction, or omnidirectional',
    },
    _stickPos: {
      default: null,
      type: cc.Node,
      tooltip: 'Joystick position',
    },
    _touchLocation: {
      default: null,
      type: cc.Node,
      tooltip: 'Touch location',
    },
  },

  onLoad() {
    this._radius = this.ring.width / 2;
    this._initTouchEvent();
    // hide joystick when follow
    if (this.joystickType == JoystickCommon.JoystickType.FOLLOW) {
      this.node.opacity = 0;
    }
  },

  _initTouchEvent() {
    // set the size of joystick node to control scale
    const self = this;
    self.node.on(cc.Node.EventType.TOUCH_START, self._touchStartEvent, self);
    self.node.on(cc.Node.EventType.TOUCH_MOVE, self._touchMoveEvent, self);
    self.node.on(cc.Node.EventType.TOUCH_END, self._touchEndEvent, self);
    self.node.on(cc.Node.EventType.TOUCH_CANCEL, self._touchEndEvent, self);
  },

  _touchStartEvent(event) {
    if (this.player == null || this.player == undefined) return
    // this.player = this.player.getComponent('Player') || this.player.getComponent('ParatrooperPlayer')

    const touchPos = this.node.convertToNodeSpaceAR(event.getLocation());

    if (this.joystickType === JoystickCommon.JoystickType.FIXED) {
      this._stickPos = this.ring.getPosition();

      // Distance between touch point and circle center
      const distance = touchPos.sub(this.ring.getPosition()).mag();

      // Finger touches within the circle, stick follows touch point
      if (this._radius > distance) {
        this.dot.setPosition(touchPos);
      }

    } else if (this.joystickType === JoystickCommon.JoystickType.FOLLOW) {

      // Record joystick position for touch move
      this._stickPos = touchPos;
      this.node.opacity = 255;
      this._touchLocation = event.getLocation();

      // Change joystick position
      this.ring.setPosition(touchPos);
      this.dot.setPosition(touchPos);
    }
  },

  _touchMoveEvent(event) {
    if (this.joystickType === JoystickCommon.JoystickType.FOLLOW) {
      // If touch start position is the same as touch move position, disable movement
      if (this._touchLocation === event.getLocation()) {
        return false;
      }
    }

    // Get touch coordinates with the circle as anchor
    const touchPos = this.ring.convertToNodeSpaceAR(event.getLocation());
    const distance = touchPos.mag();

    // Since the joystick's position uses the parent node as anchor, positioning needs to add the touch start position
    const posX = this._stickPos.x + touchPos.x;
    const posY = this._stickPos.y + touchPos.y;

    // Normalize
    const p = cc.v2(posX, posY).sub(this.ring.getPosition()).normalize();

    if (this._radius > distance) {
      this.dot.setPosition(cc.v2(posX, posY));
      // this.player.setSpeedType(JoystickCommon.SpeedType.NORMAL)
    } else {
      // The stick always stays within the circle and updates the angle following the touch within the circle
      const x = this._stickPos.x + p.x * this._radius;
      const y = this._stickPos.y + p.y * this._radius;
      this.dot.setPosition(cc.v2(x, y));
      // this.player.setSpeedType(JoystickCommon.SpeedType.FAST)
    }
    if (this.player == null || this.player == undefined) return
    this.player.setSpeedType(JoystickCommon.SpeedType.FAST)
    // this.player.moveDir = p
    this.player.setDir(p)
  },

  _touchEndEvent() {
    this.dot.setPosition(this.ring.getPosition());
    if (this.joystickType == JoystickCommon.JoystickType.FOLLOW) {
      this.node.opacity = 0;
    }
    if (this.player == null || this.player == undefined) return
    this.player.setSpeedType(JoystickCommon.SpeedType.STOP)
  },

  // methods

  // setPlayerSpeed() {
  //   this.player = this.player.getComponent('Player');
  //   this.player.moveDir = p;
  //   this.player.speedType = JoystickCommon.SpeedType.NORMAL;
  // },
});
