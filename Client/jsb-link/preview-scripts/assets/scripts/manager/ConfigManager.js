
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/manager/ConfigManager.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '1bd72n2n1JOz4R303K0b7TD', 'ConfigManager');
// scripts/manager/ConfigManager.js

"use strict";

var paths = {
  "Skin": 'data/skins.json'
};
var ConfigManager = {
  allConfigs: {},
  loadConfig: function loadConfig(_name, _call) {
    var path = paths[_name];
    cc.loader.loadRes(path, function (err, res) {
      if (err) {
        console.log("加载出错了");
        console.error(err.message || err);
        return;
      }
      var tempData = res;
      this.allConfigs[_name] = tempData;
      _call && _call();
      // console.log(JSON.parse(JSON.stringify(res)));
    }.bind(this));
  },
  loadAllConfig: function loadAllConfig(_call) {
    for (var key in paths) {
      if (paths.hasOwnProperty(key)) {
        // const element = paths[key];
        this.loadConfig(key, _call);
      }
    }
  },
  getAllConfig: function getAllConfig() {
    return this.allConfigs;
  }
};
module.exports = ConfigManager;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbWFuYWdlclxcQ29uZmlnTWFuYWdlci5qcyJdLCJuYW1lcyI6WyJwYXRocyIsIkNvbmZpZ01hbmFnZXIiLCJhbGxDb25maWdzIiwibG9hZENvbmZpZyIsIl9uYW1lIiwiX2NhbGwiLCJwYXRoIiwiY2MiLCJsb2FkZXIiLCJsb2FkUmVzIiwiZXJyIiwicmVzIiwiY29uc29sZSIsImxvZyIsImVycm9yIiwibWVzc2FnZSIsInRlbXBEYXRhIiwiYmluZCIsImxvYWRBbGxDb25maWciLCJrZXkiLCJoYXNPd25Qcm9wZXJ0eSIsImdldEFsbENvbmZpZyIsIm1vZHVsZSIsImV4cG9ydHMiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsSUFBTUEsS0FBSyxHQUFHO0VBQ1YsTUFBTSxFQUFFO0FBQ1osQ0FBQztBQUVELElBQUlDLGFBQWEsR0FBRztFQUNoQkMsVUFBVSxFQUFFLENBQUMsQ0FBQztFQUNkQyxVQUFVLEVBQUUsU0FBQUEsV0FBVUMsS0FBSyxFQUFFQyxLQUFLLEVBQUU7SUFFaEMsSUFBSUMsSUFBSSxHQUFHTixLQUFLLENBQUNJLEtBQUssQ0FBQztJQUN2QkcsRUFBRSxDQUFDQyxNQUFNLENBQUNDLE9BQU8sQ0FBQ0gsSUFBSSxFQUFFLFVBQVVJLEdBQUcsRUFBRUMsR0FBRyxFQUFFO01BQ3hDLElBQUlELEdBQUcsRUFBRTtRQUNMRSxPQUFPLENBQUNDLEdBQUcsQ0FBQyxPQUFPLENBQUM7UUFDcEJELE9BQU8sQ0FBQ0UsS0FBSyxDQUFDSixHQUFHLENBQUNLLE9BQU8sSUFBSUwsR0FBRyxDQUFDO1FBQ2pDO01BQ0o7TUFDQSxJQUFJTSxRQUFRLEdBQUdMLEdBQUc7TUFFbEIsSUFBSSxDQUFDVCxVQUFVLENBQUNFLEtBQUssQ0FBQyxHQUFHWSxRQUFRO01BQ2pDWCxLQUFLLElBQUlBLEtBQUssRUFBRTtNQUNoQjtJQUNKLENBQUMsQ0FBQ1ksSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDO0VBQ2pCLENBQUM7RUFDREMsYUFBYSxFQUFFLFNBQUFBLGNBQVViLEtBQUssRUFBRTtJQUM1QixLQUFLLElBQU1jLEdBQUcsSUFBSW5CLEtBQUssRUFBRTtNQUNyQixJQUFJQSxLQUFLLENBQUNvQixjQUFjLENBQUNELEdBQUcsQ0FBQyxFQUFFO1FBQzNCO1FBQ0EsSUFBSSxDQUFDaEIsVUFBVSxDQUFDZ0IsR0FBRyxFQUFFZCxLQUFLLENBQUM7TUFDL0I7SUFDSjtFQUNKLENBQUM7RUFDRGdCLFlBQVksRUFBRSxTQUFBQSxhQUFBLEVBQVk7SUFDdEIsT0FBTyxJQUFJLENBQUNuQixVQUFVO0VBQzFCO0FBRUosQ0FBQztBQUNEb0IsTUFBTSxDQUFDQyxPQUFPLEdBQUd0QixhQUFhIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJjb25zdCBwYXRocyA9IHtcclxuICAgIFwiU2tpblwiOiAnZGF0YS9za2lucy5qc29uJyxcclxufTtcclxuXHJcbnZhciBDb25maWdNYW5hZ2VyID0ge1xyXG4gICAgYWxsQ29uZmlnczoge30sXHJcbiAgICBsb2FkQ29uZmlnOiBmdW5jdGlvbiAoX25hbWUsIF9jYWxsKSB7XHJcblxyXG4gICAgICAgIHZhciBwYXRoID0gcGF0aHNbX25hbWVdO1xyXG4gICAgICAgIGNjLmxvYWRlci5sb2FkUmVzKHBhdGgsIGZ1bmN0aW9uIChlcnIsIHJlcykge1xyXG4gICAgICAgICAgICBpZiAoZXJyKSB7XHJcbiAgICAgICAgICAgICAgICBjb25zb2xlLmxvZyhcIuWKoOi9veWHuumUmeS6hlwiKVxyXG4gICAgICAgICAgICAgICAgY29uc29sZS5lcnJvcihlcnIubWVzc2FnZSB8fCBlcnIpO1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIHZhciB0ZW1wRGF0YSA9IHJlcztcclxuXHJcbiAgICAgICAgICAgIHRoaXMuYWxsQ29uZmlnc1tfbmFtZV0gPSB0ZW1wRGF0YTtcclxuICAgICAgICAgICAgX2NhbGwgJiYgX2NhbGwoKVxyXG4gICAgICAgICAgICAvLyBjb25zb2xlLmxvZyhKU09OLnBhcnNlKEpTT04uc3RyaW5naWZ5KHJlcykpKTtcclxuICAgICAgICB9LmJpbmQodGhpcykpO1xyXG4gICAgfSxcclxuICAgIGxvYWRBbGxDb25maWc6IGZ1bmN0aW9uIChfY2FsbCkge1xyXG4gICAgICAgIGZvciAoY29uc3Qga2V5IGluIHBhdGhzKSB7XHJcbiAgICAgICAgICAgIGlmIChwYXRocy5oYXNPd25Qcm9wZXJ0eShrZXkpKSB7XHJcbiAgICAgICAgICAgICAgICAvLyBjb25zdCBlbGVtZW50ID0gcGF0aHNba2V5XTtcclxuICAgICAgICAgICAgICAgIHRoaXMubG9hZENvbmZpZyhrZXksIF9jYWxsKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgIH0sXHJcbiAgICBnZXRBbGxDb25maWc6IGZ1bmN0aW9uICgpIHtcclxuICAgICAgICByZXR1cm4gdGhpcy5hbGxDb25maWdzO1xyXG4gICAgfSxcclxuXHJcbn07XHJcbm1vZHVsZS5leHBvcnRzID0gQ29uZmlnTWFuYWdlcjsiXX0=