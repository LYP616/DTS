
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/game/ParatrooperEnemy.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'bf863F2RelJYKW79OD4Wy5c', 'ParatrooperEnemy');
// scripts/game/ParatrooperEnemy.js

"use strict";

cc.Class({
  "extends": cc.Component,
  properties: {
    _borderGroup: []
  },
  init: function init(_bg) {
    this._borderGroup = _bg;
  },
  update: function update() {
    var newPos = this.node.position;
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZ2FtZVxcUGFyYXRyb29wZXJFbmVteS5qcyJdLCJuYW1lcyI6WyJjYyIsIkNsYXNzIiwiQ29tcG9uZW50IiwicHJvcGVydGllcyIsIl9ib3JkZXJHcm91cCIsImluaXQiLCJfYmciLCJ1cGRhdGUiLCJuZXdQb3MiLCJub2RlIiwicG9zaXRpb24iLCJ4IiwieSIsInNldFBvc2l0aW9uIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7OztBQUNBQSxFQUFFLENBQUNDLEtBQUssQ0FBQztFQUNMLFdBQVNELEVBQUUsQ0FBQ0UsU0FBUztFQUVyQkMsVUFBVSxFQUFFO0lBQ1JDLFlBQVksRUFBRTtFQUNsQixDQUFDO0VBRURDLElBQUksV0FBQUEsS0FBQ0MsR0FBRyxFQUFFO0lBQ04sSUFBSSxDQUFDRixZQUFZLEdBQUdFLEdBQUc7RUFDM0IsQ0FBQztFQUNEQyxNQUFNLFdBQUFBLE9BQUEsRUFBRztJQUNMLElBQUlDLE1BQU0sR0FBRyxJQUFJLENBQUNDLElBQUksQ0FBQ0MsUUFBUTtJQUMvQixJQUFJRixNQUFNLENBQUNHLENBQUMsR0FBRyxJQUFJLENBQUNQLFlBQVksQ0FBQyxDQUFDLENBQUMsQ0FBQ08sQ0FBQyxFQUFFO01BQ25DSCxNQUFNLENBQUNHLENBQUMsR0FBRyxJQUFJLENBQUNQLFlBQVksQ0FBQyxDQUFDLENBQUMsQ0FBQ08sQ0FBQztJQUNyQztJQUNBLElBQUlILE1BQU0sQ0FBQ0csQ0FBQyxHQUFHLElBQUksQ0FBQ1AsWUFBWSxDQUFDLENBQUMsQ0FBQyxDQUFDTyxDQUFDLEVBQUU7TUFDbkNILE1BQU0sQ0FBQ0csQ0FBQyxHQUFHLElBQUksQ0FBQ1AsWUFBWSxDQUFDLENBQUMsQ0FBQyxDQUFDTyxDQUFDO0lBQ3JDO0lBQ0EsSUFBSUgsTUFBTSxDQUFDSSxDQUFDLEdBQUcsSUFBSSxDQUFDUixZQUFZLENBQUMsQ0FBQyxDQUFDLENBQUNRLENBQUMsRUFBRTtNQUNuQ0osTUFBTSxDQUFDSSxDQUFDLEdBQUcsSUFBSSxDQUFDUixZQUFZLENBQUMsQ0FBQyxDQUFDLENBQUNRLENBQUM7SUFDckM7SUFDQSxJQUFJSixNQUFNLENBQUNJLENBQUMsR0FBRyxJQUFJLENBQUNSLFlBQVksQ0FBQyxDQUFDLENBQUMsQ0FBQ1EsQ0FBQyxFQUFFO01BQ25DSixNQUFNLENBQUNJLENBQUMsR0FBRyxJQUFJLENBQUNSLFlBQVksQ0FBQyxDQUFDLENBQUMsQ0FBQ1EsQ0FBQztJQUNyQztJQUNBLElBQUksQ0FBQ0gsSUFBSSxDQUFDSSxXQUFXLENBQUNMLE1BQU0sQ0FBQztFQUNqQztBQUNKLENBQUMsQ0FBQyIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiXHJcbmNjLkNsYXNzKHtcclxuICAgIGV4dGVuZHM6IGNjLkNvbXBvbmVudCxcclxuXHJcbiAgICBwcm9wZXJ0aWVzOiB7XHJcbiAgICAgICAgX2JvcmRlckdyb3VwOiBbXVxyXG4gICAgfSxcclxuXHJcbiAgICBpbml0KF9iZykge1xyXG4gICAgICAgIHRoaXMuX2JvcmRlckdyb3VwID0gX2JnXHJcbiAgICB9LFxyXG4gICAgdXBkYXRlKCkge1xyXG4gICAgICAgIGxldCBuZXdQb3MgPSB0aGlzLm5vZGUucG9zaXRpb25cclxuICAgICAgICBpZiAobmV3UG9zLnggPCB0aGlzLl9ib3JkZXJHcm91cFswXS54KSB7XHJcbiAgICAgICAgICAgIG5ld1Bvcy54ID0gdGhpcy5fYm9yZGVyR3JvdXBbMF0ueFxyXG4gICAgICAgIH1cclxuICAgICAgICBpZiAobmV3UG9zLnggPiB0aGlzLl9ib3JkZXJHcm91cFsxXS54KSB7XHJcbiAgICAgICAgICAgIG5ld1Bvcy54ID0gdGhpcy5fYm9yZGVyR3JvdXBbMV0ueFxyXG4gICAgICAgIH1cclxuICAgICAgICBpZiAobmV3UG9zLnkgPiB0aGlzLl9ib3JkZXJHcm91cFswXS55KSB7XHJcbiAgICAgICAgICAgIG5ld1Bvcy55ID0gdGhpcy5fYm9yZGVyR3JvdXBbMF0ueVxyXG4gICAgICAgIH1cclxuICAgICAgICBpZiAobmV3UG9zLnkgPCB0aGlzLl9ib3JkZXJHcm91cFsyXS55KSB7XHJcbiAgICAgICAgICAgIG5ld1Bvcy55ID0gdGhpcy5fYm9yZGVyR3JvdXBbMl0ueVxyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLm5vZGUuc2V0UG9zaXRpb24obmV3UG9zKTtcclxuICAgIH0sXHJcbn0pO1xyXG4iXX0=