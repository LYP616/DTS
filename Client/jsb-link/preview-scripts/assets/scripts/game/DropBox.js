
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/game/DropBox.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '53d079b9kpBmqvST+YSa7z0', 'DropBox');
// scripts/game/DropBox.js

"use strict";

cc.Class({
  "extends": cc.Component,
  properties: {
    boxIndex: 1231231,
    _showToPlayer: false,
    progressBar: cc.ProgressBar,
    _beginOpen: false,
    _hadOpen: false,
    _openTimer: 0,
    _belongTagsArr: [],
    other: null
  },
  onLoad: function onLoad() {
    this._belongTagsArr = [];
  },
  init: function init(_index) {
    // console.log(_index)
    this.boxIndex = _index;
  },
  update: function update(dt) {
    if (this._hadOpen) return;
    if (this._beginOpen) {
      this._openTimer += dt;
      if (this._openTimer >= 5) {
        if (this._hadOpen) return;
        this._hadOpen = true;
        GameApp.eventManager.emit(EventNames.EVENT_NOTYFY_BOX_DISMISS, this.boxIndex.toString());
        if (this._belongTagsArr.length == 0) return;
        if (this._belongTagsArr.indexOf(Tags.player) != -1) {
          GameApp.eventManager.emit(EventNames.EVENT_SHOW_BOXITEM);
        } else {
          // console.log("触发了")
          this.other && this.other.node.getComponent("Enemy").enemyEquipBoxItem();
        }
      }
    } else {
      this._openTimer -= dt;
      if (this._openTimer < 0) {
        this._openTimer = 0;
      }
    }
    this.progressBar.progress = this._openTimer / 5;
  },
  onBeginContact: function onBeginContact(contact, self, other) {
    if (other.tag == Tags.player || other.tag >= Tags.enemy) {
      this._beginOpen = true;
      if (this._belongTagsArr.indexOf(other.tag) == -1) {
        this._belongTagsArr.push(other.tag);
      }
    }
  },
  onEndContact: function onEndContact(contact, self, other) {
    if (other.tag == Tags.player || other.tag >= Tags.enemy) {
      if (this._openTimer >= 5) {
        this.other = other;
        if (this._hadOpen) return;
        this._hadOpen = true;
        GameApp.eventManager.emit(EventNames.EVENT_NOTYFY_BOX_DISMISS, this.boxIndex.toString());
        if (this._belongTagsArr.length == 0) return;
        if (this._belongTagsArr.indexOf(Tags.player) != -1) {
          GameApp.eventManager.emit(EventNames.EVENT_SHOW_BOXITEM);
        } else {
          // console.log("触发了")
          other.node.getComponent("Enemy").enemyEquipBoxItem();
        }
        return;
      }
      if (this._belongTagsArr.indexOf(other.tag) != -1) {
        Tools.removeArray(this._belongTagsArr, other.tag);
      }
      if (this._belongTagsArr.length == 0) {
        this._beginOpen = false;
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZ2FtZVxcRHJvcEJveC5qcyJdLCJuYW1lcyI6WyJjYyIsIkNsYXNzIiwiQ29tcG9uZW50IiwicHJvcGVydGllcyIsImJveEluZGV4IiwiX3Nob3dUb1BsYXllciIsInByb2dyZXNzQmFyIiwiUHJvZ3Jlc3NCYXIiLCJfYmVnaW5PcGVuIiwiX2hhZE9wZW4iLCJfb3BlblRpbWVyIiwiX2JlbG9uZ1RhZ3NBcnIiLCJvdGhlciIsIm9uTG9hZCIsImluaXQiLCJfaW5kZXgiLCJ1cGRhdGUiLCJkdCIsIkdhbWVBcHAiLCJldmVudE1hbmFnZXIiLCJlbWl0IiwiRXZlbnROYW1lcyIsIkVWRU5UX05PVFlGWV9CT1hfRElTTUlTUyIsInRvU3RyaW5nIiwibGVuZ3RoIiwiaW5kZXhPZiIsIlRhZ3MiLCJwbGF5ZXIiLCJFVkVOVF9TSE9XX0JPWElURU0iLCJub2RlIiwiZ2V0Q29tcG9uZW50IiwiZW5lbXlFcXVpcEJveEl0ZW0iLCJwcm9ncmVzcyIsIm9uQmVnaW5Db250YWN0IiwiY29udGFjdCIsInNlbGYiLCJ0YWciLCJlbmVteSIsInB1c2giLCJvbkVuZENvbnRhY3QiLCJUb29scyIsInJlbW92ZUFycmF5Il0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7OztBQUNBQSxFQUFFLENBQUNDLEtBQUssQ0FBQztFQUNMLFdBQVNELEVBQUUsQ0FBQ0UsU0FBUztFQUVyQkMsVUFBVSxFQUFFO0lBQ1JDLFFBQVEsRUFBRSxPQUFPO0lBQ2pCQyxhQUFhLEVBQUUsS0FBSztJQUNwQkMsV0FBVyxFQUFFTixFQUFFLENBQUNPLFdBQVc7SUFDM0JDLFVBQVUsRUFBRSxLQUFLO0lBQ2pCQyxRQUFRLEVBQUUsS0FBSztJQUNmQyxVQUFVLEVBQUUsQ0FBQztJQUNiQyxjQUFjLEVBQUUsRUFBRTtJQUNsQkMsS0FBSyxFQUFFO0VBQ1gsQ0FBQztFQUdEQyxNQUFNLFdBQUFBLE9BQUEsRUFBRztJQUNMLElBQUksQ0FBQ0YsY0FBYyxHQUFHLEVBQUU7RUFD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Q2IsY0FBYyxDQUFDYyxPQUFPLENBQUNDLElBQUksQ0FBQ0MsTUFBTSxDQUFDLElBQUksQ0FBQyxDQUFDLEVBQUU7VUFDaERULE9BQU8sQ0FBQ0MsWUFBWSxDQUFDQyxJQUFJLENBQUNDLFVBQVUsQ0FBQ08sa0JBQWtCLENBQUM7UUFDNUQsQ0FBQyxNQUFNO1VBQ0g7VUFDQWhCLEtBQUssQ0FBQ2lCLElBQUksQ0FBQ0MsWUFBWSxDQUFDLE9BQU8sQ0FBQyxDQUFDQyxpQkFBaUIsRUFBRTtRQUN4RDtRQUNBO01BQ0o7TUFHQSxJQUFJLElBQUksQ0FBQ3BCLGNBQWMsQ0FBQ2MsT0FBTyxDQUFDYixLQUFLLENBQUN3QixHQUFHLENBQUMsSUFBSSxDQUFDLENBQUMsRUFBRTtRQUM5Q0ksS0FBSyxDQUFDQyxXQUFXLENBQUMsSUFBSSxDQUFDOUIsY0FBYyxFQUFFQyxLQUFLLENBQUN3QixHQUFHLENBQUM7TUFDckQ7TUFDQSxJQUFJLElBQUksQ0FBQ3pCLGNBQWMsQ0FBQ2EsTUFBTSxJQUFJLENBQUMsRUFBRTtRQUNqQyxJQUFJLENBQUNoQixVQUFVLEdBQUcsS0FBSztNQUMzQjtJQUNKO0VBQ0o7QUFFSixDQUFDLENBQUMiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbIlxyXG5jYy5DbGFzcyh7XHJcbiAgICBleHRlbmRzOiBjYy5Db21wb25lbnQsXHJcblxyXG4gICAgcHJvcGVydGllczoge1xyXG4gICAgICAgIGJveEluZGV4OiAxMjMxMjMxLFxyXG4gICAgICAgIF9zaG93VG9QbGF5ZXI6IGZhbHNlLFxyXG4gICAgICAgIHByb2dyZXNzQmFyOiBjYy5Qcm9ncmVzc0JhcixcclxuICAgICAgICBfYmVnaW5PcGVuOiBmYWxzZSxcclxuICAgICAgICBfaGFkT3BlbjogZmFsc2UsXHJcbiAgICAgICAgX29wZW5UaW1lcjogMCxcclxuICAgICAgICBfYmVsb25nVGFnc0FycjogW10sXHJcbiAgICAgICAgb3RoZXI6IG51bGwsXHJcbiAgICB9LFxyXG5cclxuXHJcbiAgICBvbkxvYWQoKSB7XHJcbiAgICAgICAgdGhpcy5fYmVsb25nVGFnc0FyciA9IFtdXHJcbiAgICB9LFxyXG4gICAgaW5pdChfaW5kZXgpIHtcclxuICAgICAgICAvLyBjb25zb2xlLmxvZyhfaW5kZXgpXHJcbiAgICAgICAgdGhpcy5ib3hJbmRleCA9IF9pbmRleFxyXG4gICAgfSxcclxuICAgIHVwZGF0ZShkdCkge1xyXG4gICAgICAgIGlmICh0aGlzLl9oYWRPcGVuKSByZXR1cm5cclxuXHJcbiAgICAgICAgaWYgKHRoaXMuX2JlZ2luT3Blbikge1xyXG4gICAgICAgICAgICB0aGlzLl9vcGVuVGltZXIgKz0gZHRcclxuICAgICAgICAgICAgaWYgKHRoaXMuX29wZW5UaW1lciA+PSA1KSB7XHJcbiAgICAgICAgICAgICAgICBpZiAodGhpcy5faGFkT3BlbikgcmV0dXJuXHJcbiAgICAgICAgICAgICAgICB0aGlzLl9oYWRPcGVuID0gdHJ1ZVxyXG4gICAgICAgICAgICAgICAgR2FtZUFwcC5ldmVudE1hbmFnZXIuZW1pdChFdmVudE5hbWVzLkVWRU5UX05PVFlGWV9CT1hfRElTTUlTUywgdGhpcy5ib3hJbmRleC50b1N0cmluZygpKVxyXG4gICAgICAgICAgICAgICAgaWYgKHRoaXMuX2JlbG9uZ1RhZ3NBcnIubGVuZ3RoID09IDApIHJldHVyblxyXG4gICAgICAgICAgICAgICAgaWYgKHRoaXMuX2JlbG9uZ1RhZ3NBcnIuaW5kZXhPZihUYWdzLnBsYXllcikgIT0gLTEpIHtcclxuICAgICAgICAgICAgICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5lbWl0KEV2ZW50TmFtZXMuRVZFTlRfU0hPV19CT1hJVEVNKVxyXG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICAvLyBjb25zb2xlLmxvZyhcIuinpuWPkeS6hlwiKVxyXG4gICAgICAgICAgICAgICAgICAgIHRoaXMub3RoZXIgJiYgdGhpcy5vdGhlci5ub2RlLmdldENvbXBvbmVudChcIkVuZW15XCIpLmVuZW15RXF1aXBCb3hJdGVtKClcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICB0aGlzLl9vcGVuVGltZXIgLT0gZHRcclxuICAgICAgICAgICAgaWYgKHRoaXMuX29wZW5UaW1lciA8IDApIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuX29wZW5UaW1lciA9IDBcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgICAgICB0aGlzLnByb2dyZXNzQmFyLnByb2dyZXNzID0gdGhpcy5fb3BlblRpbWVyIC8gNVxyXG4gICAgfSxcclxuICAgIG9uQmVnaW5Db250YWN0KGNvbnRhY3QsIHNlbGYsIG90aGVyKSB7XHJcbiAgICAgICAgaWYgKG90aGVyLnRhZyA9PSBUYWdzLnBsYXllciB8fCBvdGhlci50YWcgPj0gVGFncy5lbmVteSkge1xyXG4gICAgICAgICAgICB0aGlzLl9iZWdpbk9wZW4gPSB0cnVlXHJcblxyXG4gICAgICAgICAgICBpZiAodGhpcy5fYmVsb25nVGFnc0Fyci5pbmRleE9mKG90aGVyLnRhZykgPT0gLTEpIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuX2JlbG9uZ1RhZ3NBcnIucHVzaChvdGhlci50YWcpXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICB9LFxyXG5cclxuICAgIG9uRW5kQ29udGFjdChjb250YWN0LCBzZWxmLCBvdGhlcikge1xyXG4gICAgICAgIGlmIChvdGhlci50YWcgPT0gVGFncy5wbGF5ZXIgfHwgb3RoZXIudGFnID49IFRhZ3MuZW5lbXkpIHtcclxuICAgICAgICAgICAgaWYgKHRoaXMuX29wZW5UaW1lciA+PSA1KSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLm90aGVyID0gb3RoZXJcclxuICAgICAgICAgICAgICAgIGlmICh0aGlzLl9oYWRPcGVuKSByZXR1cm5cclxuICAgICAgICAgICAgICAgIHRoaXMuX2hhZE9wZW4gPSB0cnVlXHJcbiAgICAgICAgICAgICAgICBHYW1lQXBwLmV2ZW50TWFuYWdlci5lbWl0KEV2ZW50TmFtZXMuRVZFTlRfTk9UWUZZX0JPWF9ESVNNSVNTLCB0aGlzLmJveEluZGV4LnRvU3RyaW5nKCkpXHJcbiAgICAgICAgICAgICAgICBpZiAodGhpcy5fYmVsb25nVGFnc0Fyci5sZW5ndGggPT0gMCkgcmV0dXJuXHJcbiAgICAgICAgICAgICAgICBpZiAodGhpcy5fYmVsb25nVGFnc0Fyci5pbmRleE9mKFRhZ3MucGxheWVyKSAhPSAtMSkge1xyXG4gICAgICAgICAgICAgICAgICAgIEdhbWVBcHAuZXZlbnRNYW5hZ2VyLmVtaXQoRXZlbnROYW1lcy5FVkVOVF9TSE9XX0JPWElURU0pXHJcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgICAgIC8vIGNvbnNvbGUubG9nKFwi6Kem5Y+R5LqGXCIpXHJcbiAgICAgICAgICAgICAgICAgICAgb3RoZXIubm9kZS5nZXRDb21wb25lbnQoXCJFbmVteVwiKS5lbmVteUVxdWlwQm94SXRlbSgpXHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICByZXR1cm5cclxuICAgICAgICAgICAgfVxyXG5cclxuXHJcbiAgICAgICAgICAgIGlmICh0aGlzLl9iZWxvbmdUYWdzQXJyLmluZGV4T2Yob3RoZXIudGFnKSAhPSAtMSkge1xyXG4gICAgICAgICAgICAgICAgVG9vbHMucmVtb3ZlQXJyYXkodGhpcy5fYmVsb25nVGFnc0Fyciwgb3RoZXIudGFnKVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIGlmICh0aGlzLl9iZWxvbmdUYWdzQXJyLmxlbmd0aCA9PSAwKSB7XHJcbiAgICAgICAgICAgICAgICB0aGlzLl9iZWdpbk9wZW4gPSBmYWxzZVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgfSxcclxuXHJcbn0pO1xyXG4iXX0=