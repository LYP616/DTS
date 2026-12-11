
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/game/GroundItem.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '3ac97Fj4dlJab4T+HVu8epF', 'GroundItem');
// scripts/game/GroundItem.js

"use strict";

cc.Class({
  "extends": cc.Component,
  properties: {
    itemType: {
      "default": {}
    }
  },
  onLoad: function onLoad() {
    this.getComponent(cc.PhysicsBoxCollider).tag = Tags.item;
    this.doAnim();
  },
  doAnim: function doAnim() {
    this.node.children[0].runAction(cc.sequence(cc.fadeOut(0.6), cc.fadeIn(0.3)).repeatForever());
    this.node.children[1].runAction(cc.sequence(cc.moveBy(0.5, cc.v2(0, 10)), cc.moveBy(0.5, cc.v2(0, -10))).repeatForever());
  },
  init: function init(_param, _spriteFrame) {
    _param && (this.itemType = _param);
    // if (true) {
    if (this.itemType._type == ItemType.weapon) {
      this.node.children[2].active = false;
      this.node.children[1].getComponent(cc.Sprite).spriteFrame = GameApp.uiManager.commonAtlas.getSpriteFrame("item_weapon_" + GameApp.dataManager.jsonData.WeaponData[_param._kind].skinname);
    } else {
      this.node.children[2].getComponent(cc.Label).string = GameApp.dataManager.jsonData.WeaponData[this.itemType._kind].name;
      this.node.children[2].active = true;
      this.node.children[1].getComponent(cc.Sprite).spriteFrame = GameApp.uiManager.commonAtlas.getSpriteFrame("item_equip_1_valid");
    }
  } // setItemIcon(id) {
  //     var self = this
  //     cc.loader.loadRes("texture/skin_piece/card_p_" + id, cc.SpriteFrame, function (err, spriteFrame) {
  //         self.methodBtnGroup[2].children[0].getComponent(cc.Sprite).spriteFrame = spriteFrame
  //     });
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcZ2FtZVxcR3JvdW5kSXRlbS5qcyJdLCJuYW1lcyI6WyJjYyIsIkNsYXNzIiwiQ29tcG9uZW50IiwicHJvcGVydGllcyIsIml0ZW1UeXBlIiwib25Mb2FkIiwiZ2V0Q29tcG9uZW50IiwiUGh5c2ljc0JveENvbGxpZGVyIiwidGFnIiwiVGFncyIsIml0ZW0iLCJkb0FuaW0iLCJub2RlIiwiY2hpbGRyZW4iLCJydW5BY3Rpb24iLCJzZXF1ZW5jZSIsImZhZGVPdXQiLCJmYWRlSW4iLCJyZXBlYXRGb3JldmVyIiwibW92ZUJ5IiwidjIiLCJpbml0IiwiX3BhcmFtIiwiX3Nwcml0ZUZyYW1lIiwiX3R5cGUiLCJJdGVtVHlwZSIsIndlYXBvbiIsImFjdGl2ZSIsIlNwcml0ZSIsInNwcml0ZUZyYW1lIiwiR2FtZUFwcCIsInVpTWFuYWdlciIsImNvbW1vbkF0bGFzIiwiZ2V0U3ByaXRlRnJhbWUiLCJkYXRhTWFuYWdlciIsImpzb25EYXRhIiwiV2VhcG9uRGF0YSIsIl9raW5kIiwic2tpbm5hbWUiLCJMYWJlbCIsInN0cmluZyIsIm5hbWUiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQ0FBLEVBQUUsQ0FBQ0MsS0FBSyxDQUFDO0VBQ0wsV0FBU0QsRUFBRSxDQUFDRSxTQUFTO0VBRXJCQyxVQUFVLEVBQUU7SUFDUkMsUUFBUSxFQUFFO01BQ04sV0FBUyxDQUFDO0lBQ2Q7RUFFSixDQUFDO0VBRURDLE1BQU0sV0FBQUEsT0FBQSxFQUFHO0lBQ0wsSUFBSSxDQUFDQyxZQUFZLENBQUNOLEVBQUUsQ0FBQ08sa0JBQWtCLENBQUMsQ0FBQ0MsR0FBRyxHQUFHQyxJQUFJLENBQUNDLElBQUk7SUFDeEQsSUFBSSxDQUFDQyxNQUFNLEVBQUU7RUFDakIsQ0FBQztFQUNEQSxNQUFNLFdBQUFBLE9BQUEsRUFBRztJQUNMLElBQUksQ0FBQ0MsSUFBSSxDQUFDQyxRQUFRLENBQUMsQ0FBQyxDQUFDLENBQUNDLFNBQVMsQ0FBQ2QsRUFBRSxDQUFDZSxRQUFRLENBQUNmLEVBQUUsQ0FBQ2dCLE9BQU8sQ0FBQyxHQUFHLENBQUMsRUFBRWhCLEVBQUUsQ0FBQ2lCLE1BQU0sQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDQyxhQUFhLEVBQUUsQ0FBQztJQUM3RixJQUFJLENBQUNOLElBQUksQ0FBQ0MsUUFBUSxDQUFDLENBQUMsQ0FBQyxDQUFDQyxTQUFTLENBQUNkLEVBQUUsQ0FBQ2UsUUFBUSxDQUFDZixFQUFFLENBQUNtQixNQUFNLENBQUMsR0FBRyxFQUFFbkIsRUFBRSxDQUFDb0IsRUFBRSxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsQ0FBQyxFQUFFcEIsRUFBRSxDQUFDbUIsTUFBTSxDQUFDLEdBQUcsRUFBRW5CLEVBQUUsQ0FBQ29CLEVBQUUsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUNGLGFBQWEsRUFBRSxDQUFDO0VBQzdILENBQUM7RUFDREcsSUFBSSxXQUFBQSxLQUFDQyxNQUFNLEVBQUVDLFlBQVksRUFBRTtJQUN2QkQsTUFBTSxLQUFLLElBQUksQ0FBQ2xCLFFBQVEsR0FBR2tCLE1BQU0sQ0FBQztJQUNsQztJQUNBLElBQUksSUFBSSxDQUFDbEIsUUFBUSxDQUFDb0IsS0FBSyxJQUFJQyxRQUFRLENBQUNDLE1BQU0sRUFBRTtNQUN4QyxJQUFJLENBQUNkLElBQUksQ0FBQ0MsUUFBUSxDQUFDLENBQUMsQ0FBQyxDQUFDYyxNQUFNLEdBQUcsS0FBSztNQUNwQyxJQUFJLENBQUNmLElBQUksQ0FBQ0MsUUFBUSxDQUFDLENBQUMsQ0FBQyxDQUFDUCxZQUFZLENBQUNOLEVBQUUsQ0FBQzRCLE1BQU0sQ0FBQyxDQUFDQyxXQUFXLEdBQUdDLE9BQU8sQ0FBQ0MsU0FBUyxDQUFDQyxXQUFXLENBQUNDLGNBQWMsQ0FBQyxjQUFjLEdBQUdILE9BQU8sQ0FBQ0ksV0FBVyxDQUFDQyxRQUFRLENBQUNDLFVBQVUsQ0FBQ2QsTUFBTSxDQUFDZSxLQUFLLENBQUMsQ0FBQ0MsUUFBUSxDQUFDO0lBQzdMLENBQUMsTUFBTTtNQUNILElBQUksQ0FBQzFCLElBQUksQ0FBQ0MsUUFBUSxDQUFDLENBQUMsQ0FBQyxDQUFDUCxZQUFZLENBQUNOLEVBQUUsQ0FBQ3VDLEtBQUssQ0FBQyxDQUFDQyxNQUFNLEdBQUdWLE9BQU8sQ0FBQ0ksV0FBVyxDQUFDQyxRQUFRLENBQUNDLFVBQVUsQ0FBQyxJQUFJLENBQUNoQyxRQUFRLENBQUNpQyxLQUFLLENBQUMsQ0FBQ0ksSUFBSTtNQUN2SCxJQUFJLENBQUM3QixJQUFJLENBQUNDLFFBQVEsQ0FBQyxDQUFDLENBQUMsQ0FBQ2MsTUFBTSxHQUFHLElBQUk7TUFDbkMsSUFBSSxDQUFDZixJQUFJLENBQUNDLFFBQVEsQ0FBQyxDQUFDLENBQUMsQ0FBQ1AsWUFBWSxDQUFDTixFQUFFLENBQUM0QixNQUFNLENBQUMsQ0FBQ0MsV0FBVyxHQUFHQyxPQUFPLENBQUNDLFNBQVMsQ0FBQ0MsV0FBVyxDQUFDQyxjQUFjLENBQUMsb0JBQW9CLENBQUM7SUFDbEk7RUFHSixDQUFDLENBQ0Q7RUFDQTtFQUNBO0VBQ0E7RUFDQTtFQUNBO0FBQ0osQ0FBQyxDQUFDIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJcclxuY2MuQ2xhc3Moe1xyXG4gICAgZXh0ZW5kczogY2MuQ29tcG9uZW50LFxyXG5cclxuICAgIHByb3BlcnRpZXM6IHtcclxuICAgICAgICBpdGVtVHlwZToge1xyXG4gICAgICAgICAgICBkZWZhdWx0OiB7fVxyXG4gICAgICAgIH0sXHJcblxyXG4gICAgfSxcclxuXHJcbiAgICBvbkxvYWQoKSB7XHJcbiAgICAgICAgdGhpcy5nZXRDb21wb25lbnQoY2MuUGh5c2ljc0JveENvbGxpZGVyKS50YWcgPSBUYWdzLml0ZW1cclxuICAgICAgICB0aGlzLmRvQW5pbSgpXHJcbiAgICB9LFxyXG4gICAgZG9BbmltKCkge1xyXG4gICAgICAgIHRoaXMubm9kZS5jaGlsZHJlblswXS5ydW5BY3Rpb24oY2Muc2VxdWVuY2UoY2MuZmFkZU91dCgwLjYpLCBjYy5mYWRlSW4oMC4zKSkucmVwZWF0Rm9yZXZlcigpKVxyXG4gICAgICAgIHRoaXMubm9kZS5jaGlsZHJlblsxXS5ydW5BY3Rpb24oY2Muc2VxdWVuY2UoY2MubW92ZUJ5KDAuNSwgY2MudjIoMCwgMTApKSwgY2MubW92ZUJ5KDAuNSwgY2MudjIoMCwgLTEwKSkpLnJlcGVhdEZvcmV2ZXIoKSlcclxuICAgIH0sXHJcbiAgICBpbml0KF9wYXJhbSwgX3Nwcml0ZUZyYW1lKSB7XHJcbiAgICAgICAgX3BhcmFtICYmICh0aGlzLml0ZW1UeXBlID0gX3BhcmFtKVxyXG4gICAgICAgIC8vIGlmICh0cnVlKSB7XHJcbiAgICAgICAgaWYgKHRoaXMuaXRlbVR5cGUuX3R5cGUgPT0gSXRlbVR5cGUud2VhcG9uKSB7XHJcbiAgICAgICAgICAgIHRoaXMubm9kZS5jaGlsZHJlblsyXS5hY3RpdmUgPSBmYWxzZVxyXG4gICAgICAgICAgICB0aGlzLm5vZGUuY2hpbGRyZW5bMV0uZ2V0Q29tcG9uZW50KGNjLlNwcml0ZSkuc3ByaXRlRnJhbWUgPSBHYW1lQXBwLnVpTWFuYWdlci5jb21tb25BdGxhcy5nZXRTcHJpdGVGcmFtZShcIml0ZW1fd2VhcG9uX1wiICsgR2FtZUFwcC5kYXRhTWFuYWdlci5qc29uRGF0YS5XZWFwb25EYXRhW19wYXJhbS5fa2luZF0uc2tpbm5hbWUpXHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgdGhpcy5ub2RlLmNoaWxkcmVuWzJdLmdldENvbXBvbmVudChjYy5MYWJlbCkuc3RyaW5nID0gR2FtZUFwcC5kYXRhTWFuYWdlci5qc29uRGF0YS5XZWFwb25EYXRhW3RoaXMuaXRlbVR5cGUuX2tpbmRdLm5hbWVcclxuICAgICAgICAgICAgdGhpcy5ub2RlLmNoaWxkcmVuWzJdLmFjdGl2ZSA9IHRydWVcclxuICAgICAgICAgICAgdGhpcy5ub2RlLmNoaWxkcmVuWzFdLmdldENvbXBvbmVudChjYy5TcHJpdGUpLnNwcml0ZUZyYW1lID0gR2FtZUFwcC51aU1hbmFnZXIuY29tbW9uQXRsYXMuZ2V0U3ByaXRlRnJhbWUoXCJpdGVtX2VxdWlwXzFfdmFsaWRcIilcclxuICAgICAgICB9XHJcblxyXG5cclxuICAgIH0sXHJcbiAgICAvLyBzZXRJdGVtSWNvbihpZCkge1xyXG4gICAgLy8gICAgIHZhciBzZWxmID0gdGhpc1xyXG4gICAgLy8gICAgIGNjLmxvYWRlci5sb2FkUmVzKFwidGV4dHVyZS9za2luX3BpZWNlL2NhcmRfcF9cIiArIGlkLCBjYy5TcHJpdGVGcmFtZSwgZnVuY3Rpb24gKGVyciwgc3ByaXRlRnJhbWUpIHtcclxuICAgIC8vICAgICAgICAgc2VsZi5tZXRob2RCdG5Hcm91cFsyXS5jaGlsZHJlblswXS5nZXRDb21wb25lbnQoY2MuU3ByaXRlKS5zcHJpdGVGcmFtZSA9IHNwcml0ZUZyYW1lXHJcbiAgICAvLyAgICAgfSk7XHJcbiAgICAvLyB9LFxyXG59KTtcclxuIl19