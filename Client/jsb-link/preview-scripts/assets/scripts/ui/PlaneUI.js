
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/ui/PlaneUI.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '31f24zVlipJbrVcAJ0zIaIp', 'PlaneUI');
// scripts/ui/PlaneUI.js

"use strict";

cc.Class({
  "extends": cc.Component,
  properties: {
    planeNode: cc.Node,
    mapNode: cc.Node,
    _chooseType: 0,
    //0是左对角,1是右对角
    _speedUp: false
  },
  onLoad: function onLoad() {},
  init: function init(_speedUp) {
    this._speedUp = _speedUp;
    var angleArr = [-135, 135, 45, -45];
    var posIndex = Tools.randomNum(0, 3);
    this._chooseType = posIndex % 2;
    this.planeNode.setPosition(this.node.children[0].convertToNodeSpaceAR(this.mapNode.children[posIndex].convertToWorldSpaceAR(cc.v2(0, 0))));
    this.planeNode.angle = angleArr[posIndex];
    switch (posIndex) {
      case 0:
        this.planeNode.runAction(cc.moveTo(5, this.mapNode.children[2].position));
        break;
      case 1:
        this.planeNode.runAction(cc.moveTo(5, this.mapNode.children[3].position));
        break;
      case 2:
        this.planeNode.runAction(cc.moveTo(5, this.mapNode.children[0].position));
        break;
      case 3:
        this.planeNode.runAction(cc.moveTo(5, this.mapNode.children[1].position));
        break;
    }
    GameApp.audioManager.playEffect('plane', 1, 2);
  },
  // update (dt) {},
  jumpBtnClick: function jumpBtnClick() {
    var _this = this;
    GameApp.audioManager.playEffect('click');
    this.planeNode.stopAllActions();
    GameApp.uiManager.showUI('GameUI', function (node) {
      var allL = 0;
      var curL = 0;
      // var tempChooseType = this._chooseType % 2
      if (_this._chooseType == 0) {
        allL = cc.v2(_this.mapNode.children[0].position).sub(_this.mapNode.children[2].position).mag();
        curL = cc.v2(_this.planeNode.position).sub(_this.mapNode.children[0].position).mag();
      } else {
        allL = cc.v2(_this.mapNode.children[1].position).sub(_this.mapNode.children[3].position).mag();
        curL = cc.v2(_this.planeNode.position).sub(_this.mapNode.children[3].position).mag();
      }
      var bili = curL / allL;
      node.getComponent("GameUI").init(_this._chooseType, bili, _this._speedUp);
    });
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcdWlcXFBsYW5lVUkuanMiXSwibmFtZXMiOlsiY2MiLCJDbGFzcyIsIkNvbXBvbmVudCIsInByb3BlcnRpZXMiLCJwbGFuZU5vZGUiLCJOb2RlIiwibWFwTm9kZSIsIl9jaG9vc2VUeXBlIiwiX3NwZWVkVXAiLCJvbkxvYWQiLCJpbml0IiwiYW5nbGVBcnIiLCJwb3NJbmRleCIsIlRvb2xzIiwicmFuZG9tTnVtIiwic2V0UG9zaXRpb24iLCJub2RlIiwiY2hpbGRyZW4iLCJjb252ZXJ0VG9Ob2RlU3BhY2VBUiIsImNvbnZlcnRUb1dvcmxkU3BhY2VBUiIsInYyIiwiYW5nbGUiLCJydW5BY3Rpb24iLCJtb3ZlVG8iLCJwb3NpdGlvbiIsIkdhbWVBcHAiLCJhdWRpb01hbmFnZXIiLCJwbGF5RWZmZWN0IiwianVtcEJ0bkNsaWNrIiwiX3RoaXMiLCJzdG9wQWxsQWN0aW9ucyIsInVpTWFuYWdlciIsInNob3dVSSIsImFsbEwiLCJjdXJMIiwic3ViIiwibWFnIiwiYmlsaSIsImdldENvbXBvbmVudCJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFDQUEsRUFBRSxDQUFDQyxLQUFLLENBQUM7RUFDTCxXQUFTRCxFQUFFLENBQUNFLFNBQVM7RUFFckJDLFVBQVUsRUFBRTtJQUNSQyxTQUFTLEVBQUVKLEVBQUUsQ0FBQ0ssSUFBSTtJQUNsQkMsT0FBTyxFQUFFTixFQUFFLENBQUNLLElBQUk7SUFDaEJFLFdBQVcsRUFBRSxDQUFDO0lBQUU7SUFDaEJDLFFBQVEsRUFBRTtFQUNkLENBQUM7RUFFREMsTUFBTSxXQUFBQSxPQUFBLEVBQUcsQ0FFVCxDQUFDO0VBQ0RDLElBQUksV0FBQUEsS0FBQ0YsUUFBUSxFQUFFO0lBQ1gsSUFBSSxDQUFDQSxRQUFRLEdBQUdBLFFBQVE7SUFDeEIsSUFBSUcsUUFBUSxHQUFHLENBQUMsQ0FBQyxHQUFHLEVBQUUsR0FBRyxFQUFFLEVBQUUsRUFBRSxDQUFDLEVBQUUsQ0FBQztJQUNuQyxJQUFJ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SSxHQUFHakMsRUFBRSxDQUFDb0IsRUFBRSxDQUFDUyxLQUFJLENBQUN2QixPQUFPLENBQUNXLFFBQVEsQ0FBQyxDQUFDLENBQUMsQ0FBQ08sUUFBUSxDQUFDLENBQUNXLEdBQUcsQ0FBQ04sS0FBSSxDQUFDdkIsT0FBTyxDQUFDVyxRQUFRLENBQUMsQ0FBQyxDQUFDLENBQUNPLFFBQVEsQ0FBQyxDQUFDWSxHQUFHLEVBQUU7UUFDNUZGLElBQUksR0FBR2xDLEVBQUUsQ0FBQ29CLEVBQUUsQ0FBQ1MsS0FBSSxDQUFDekIsU0FBUyxDQUFDb0IsUUFBUSxDQUFDLENBQUNXLEdBQUcsQ0FBQ04sS0FBSSxDQUFDdkIsT0FBTyxDQUFDVyxRQUFRLENBQUMsQ0FBQyxDQUFDLENBQUNPLFFBQVEsQ0FBQyxDQUFDWSxHQUFHLEVBQUU7TUFDdEY7TUFDQSxJQUFJQyxJQUFJLEdBQUdILElBQUksR0FBR0QsSUFBSTtNQUN0QmpCLElBQUksQ0FBQ3NCLFlBQVksQ0FBQyxRQUFRLENBQUMsQ0FBQzVCLElBQUksQ0FBQ21CLEtBQUksQ0FBQ3RCLFdBQVcsRUFBRThCLElBQUksRUFBRVIsS0FBSSxDQUFDckIsUUFBUSxDQUFDO0lBQzNFLENBQUMsQ0FBQztFQUNOO0FBRUosQ0FBQyxDQUFDIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJcclxuY2MuQ2xhc3Moe1xyXG4gICAgZXh0ZW5kczogY2MuQ29tcG9uZW50LFxyXG5cclxuICAgIHByb3BlcnRpZXM6IHtcclxuICAgICAgICBwbGFuZU5vZGU6IGNjLk5vZGUsXHJcbiAgICAgICAgbWFwTm9kZTogY2MuTm9kZSxcclxuICAgICAgICBfY2hvb3NlVHlwZTogMCwgLy8w5piv5bem5a+56KeSLDHmmK/lj7Plr7nop5JcclxuICAgICAgICBfc3BlZWRVcDogZmFsc2UsXHJcbiAgICB9LFxyXG5cclxuICAgIG9uTG9hZCgpIHtcclxuXHJcbiAgICB9LFxyXG4gICAgaW5pdChfc3BlZWRVcCkge1xyXG4gICAgICAgIHRoaXMuX3NwZWVkVXAgPSBfc3BlZWRVcFxyXG4gICAgICAgIHZhciBhbmdsZUFyciA9IFstMTM1LCAxMzUsIDQ1LCAtNDVdXHJcbiAgICAgICAgdmFyIHBvc0luZGV4ID0gVG9vbHMucmFuZG9tTnVtKDAsIDMpXHJcbiAgICAgICAgdGhpcy5fY2hvb3NlVHlwZSA9IHBvc0luZGV4ICUgMlxyXG4gICAgICAgIHRoaXMucGxhbmVOb2RlLnNldFBvc2l0aW9uKHRoaXMubm9kZS5jaGlsZHJlblswXS5jb252ZXJ0VG9Ob2RlU3BhY2VBUih0aGlzLm1hcE5vZGUuY2hpbGRyZW5bcG9zSW5kZXhdLmNvbnZlcnRUb1dvcmxkU3BhY2VBUihjYy52MigwLCAwKSkpKVxyXG4gICAgICAgIHRoaXMucGxhbmVOb2RlLmFuZ2xlID0gYW5nbGVBcnJbcG9zSW5kZXhdXHJcbiAgICAgICAgc3dpdGNoIChwb3NJbmRleCkge1xyXG4gICAgICAgICAgICBjYXNlIDA6IHRoaXMucGxhbmVOb2RlLnJ1bkFjdGlvbihjYy5tb3ZlVG8oNSwgdGhpcy5tYXBOb2RlLmNoaWxkcmVuWzJdLnBvc2l0aW9uKSk7IGJyZWFrO1xyXG4gICAgICAgICAgICBjYXNlIDE6IHRoaXMucGxhbmVOb2RlLnJ1bkFjdGlvbihjYy5tb3ZlVG8oNSwgdGhpcy5tYXBOb2RlLmNoaWxkcmVuWzNdLnBvc2l0aW9uKSk7IGJyZWFrO1xyXG4gICAgICAgICAgICBjYXNlIDI6IHRoaXMucGxhbmVOb2RlLnJ1bkFjdGlvbihjYy5tb3ZlVG8oNSwgdGhpcy5tYXBOb2RlLmNoaWxkcmVuWzBdLnBvc2l0aW9uKSk7IGJyZWFrO1xyXG4gICAgICAgICAgICBjYXNlIDM6IHRoaXMucGxhbmVOb2RlLnJ1bkFjdGlvbihjYy5tb3ZlVG8oNSwgdGhpcy5tYXBOb2RlLmNoaWxkcmVuWzFdLnBvc2l0aW9uKSk7IGJyZWFrO1xyXG4gICAgICAgIH1cclxuICAgICAgICBHYW1lQXBwLmF1ZGlvTWFuYWdlci5wbGF5RWZmZWN0KCdwbGFuZScsIDEsIDIpXHJcbiAgICB9LFxyXG4gICAgLy8gdXBkYXRlIChkdCkge30sXHJcbiAgICBqdW1wQnRuQ2xpY2soKSB7XHJcbiAgICAgICAgR2FtZUFwcC5hdWRpb01hbmFnZXIucGxheUVmZmVjdCgnY2xpY2snKVxyXG4gICAgICAgIHRoaXMucGxhbmVOb2RlLnN0b3BBbGxBY3Rpb25zKClcclxuICAgICAgICBHYW1lQXBwLnVpTWFuYWdlci5zaG93VUkoJ0dhbWVVSScsIChub2RlKSA9PiB7XHJcbiAgICAgICAgICAgIHZhciBhbGxMID0gMFxyXG4gICAgICAgICAgICB2YXIgY3VyTCA9IDBcclxuICAgICAgICAgICAgLy8gdmFyIHRlbXBDaG9vc2VUeXBlID0gdGhpcy5fY2hvb3NlVHlwZSAlIDJcclxuICAgICAgICAgICAgaWYgKHRoaXMuX2Nob29zZVR5cGUgPT0gMCkge1xyXG4gICAgICAgICAgICAgICAgYWxsTCA9IGNjLnYyKHRoaXMubWFwTm9kZS5jaGlsZHJlblswXS5wb3NpdGlvbikuc3ViKHRoaXMubWFwTm9kZS5jaGlsZHJlblsyXS5wb3NpdGlvbikubWFnKClcclxuICAgICAgICAgICAgICAgIGN1ckwgPSBjYy52Mih0aGlzLnBsYW5lTm9kZS5wb3NpdGlvbikuc3ViKHRoaXMubWFwTm9kZS5jaGlsZHJlblswXS5wb3NpdGlvbikubWFnKClcclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIGFsbEwgPSBjYy52Mih0aGlzLm1hcE5vZGUuY2hpbGRyZW5bMV0ucG9zaXRpb24pLnN1Yih0aGlzLm1hcE5vZGUuY2hpbGRyZW5bM10ucG9zaXRpb24pLm1hZygpXHJcbiAgICAgICAgICAgICAgICBjdXJMID0gY2MudjIodGhpcy5wbGFuZU5vZGUucG9zaXRpb24pLnN1Yih0aGlzLm1hcE5vZGUuY2hpbGRyZW5bM10ucG9zaXRpb24pLm1hZygpXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgdmFyIGJpbGkgPSBjdXJMIC8gYWxsTFxyXG4gICAgICAgICAgICBub2RlLmdldENvbXBvbmVudChcIkdhbWVVSVwiKS5pbml0KHRoaXMuX2Nob29zZVR5cGUsIGJpbGksIHRoaXMuX3NwZWVkVXApXHJcbiAgICAgICAgfSlcclxuICAgIH0sXHJcblxyXG59KTtcclxuIl19