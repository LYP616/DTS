
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/ui/RankUI.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '6d7790HceZM3JqLL+gUKux9', 'RankUI');
// scripts/ui/RankUI.js

"use strict";

cc.Class({
  "extends": cc.Component,
  properties: {
    allPlayNumUI: cc.Label,
    winNumUI: cc.Label,
    top5NumUI: cc.Label,
    winRateUI: cc.Label,
    kdUI: cc.Label,
    avgRankUI: cc.Label,
    mostKillUI: cc.Label,
    avgLifeTimeUI: cc.Label
  },
  onLoad: function onLoad() {
    this.allPlayNumUI.string = GameApp.dataManager.userData.allPlayNum;
    this.winNumUI.string = GameApp.dataManager.userData.winNum;
    this.top5NumUI.string = GameApp.dataManager.userData.top5Num;
    this.winRateUI.string = GameApp.dataManager.userData.winRate * 100 + "%";
    this.kdUI.string = GameApp.dataManager.userData.kd;
    this.avgRankUI.string = GameApp.dataManager.userData.avgRank;
    this.mostKillUI.string = GameApp.dataManager.userData.mostKill;
    this.avgLifeTimeUI.string = Tools.toTimeString(GameApp.dataManager.userData.avgLifeTime);
  },
  backBtnClick: function backBtnClick() {
    GameApp.audioManager.playEffect('click');
    GameApp.uiManager.showUI('LoginUI');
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcdWlcXFJhbmtVSS5qcyJdLCJuYW1lcyI6WyJjYyIsIkNsYXNzIiwiQ29tcG9uZW50IiwicHJvcGVydGllcyIsImFsbFBsYXlOdW1VSSIsIkxhYmVsIiwid2luTnVtVUkiLCJ0b3A1TnVtVUkiLCJ3aW5SYXRlVUkiLCJrZFVJIiwiYXZnUmFua1VJIiwibW9zdEtpbGxVSSIsImF2Z0xpZmVUaW1lVUkiLCJvbkxvYWQiLCJzdHJpbmciLCJHYW1lQXBwIiwiZGF0YU1hbmFnZXIiLCJ1c2VyRGF0YSIsImFsbFBsYXlOdW0iLCJ3aW5OdW0iLCJ0b3A1TnVtIiwid2luUmF0ZSIsImtkIiwiYXZnUmFuayIsIm1vc3RLaWxsIiwiVG9vbHMiLCJ0b1RpbWVTdHJpbmciLCJhdmdMaWZlVGltZSIsImJhY2tCdG5DbGljayIsImF1ZGlvTWFuYWdlciIsInBsYXlFZmZlY3QiLCJ1aU1hbmFnZXIiLCJzaG93VUkiXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQ0FBLEVBQUUsQ0FBQ0MsS0FBSyxDQUFDO0VBQ0wsV0FBU0QsRUFBRSxDQUFDRSxTQUFTO0VBRXJCQyxVQUFVLEVBQUU7SUFDUkMsWUFBWSxFQUFFSixFQUFFLENBQUNLLEtBQUs7SUFDdEJDLFFBQVEsRUFBRU4sRUFBRSxDQUFDSyxLQUFLO0lBQ2xCRSxTQUFTLEVBQUVQLEVBQUUsQ0FBQ0ssS0FBSztJQUNuQkcsU0FBUyxFQUFFUixFQUFFLENBQUNLLEtBQUs7SUFDbkJJLElBQUksRUFBRVQsRUFBRSxDQUFDSyxLQUFLO0lBQ2RLLFNBQVMsRUFBRVYsRUFBRSxDQUFDSyxLQUFLO0lBQ25CTSxVQUFVLEVBQUVYLEVBQUUsQ0FBQ0ssS0FBSztJQUNwQk8sYUFBYSxFQUFFWixFQUFFLENBQUNLO0VBQ3RCLENBQUM7RUFHRFEsTUFBTSxXQUFBQSxPQUFBLEVBQUc7SUFDTCxJQUFJLENBQUNULFlBQVksQ0FBQ1UsTUFBTSxHQUFHQyxPQUFPLENBQUNDLFdBQVcsQ0FBQ0MsUUFBUSxDQUFDQyxVQUFVO0lBQ2xFLElBQUksQ0FBQ1osUUFBUSxDQUFDUSxNQUFNLEdBQUdDLE9BQU8sQ0FBQ0MsV0FBVyxDQUFDQyxRQUFRLENBQUNFLE1BQU07SUFDMUQsSUFBSSxDQUFDWixTQUFTLENBQUNPLE1BQU0sR0FBR0MsT0FBTyxDQUFDQyxXQUFXLENBQUNDLFFBQVEsQ0FBQ0csT0FBTztJQUM1RCxJQUFJLENBQUNaLFNBQVMsQ0FBQ00sTUFBTSxHQUFHQyxPQUFPLENBQUNDLFdBQVcsQ0FBQ0MsUUFBUSxDQUFDSSxPQUFPLEdBQUcsR0FBRyxHQUFHLEdBQUc7SUFDeEUsSUFBSSxDQUFDWixJQUFJLENBQUNLLE1BQU0sR0FBR0MsT0FBTyxDQUFDQyxXQUFXLENBQUNDLFFBQVEsQ0FBQ0ssRUFBRTtJQUNsRCxJQUFJLENBQUNaLFNBQVMsQ0FBQ0ksTUFBTSxHQUFHQyxPQUFPLENBQUNDLFdBQVcsQ0FBQ0MsUUFBUSxDQUFDTSxPQUFPO0lBQzVELElBQUksQ0FBQ1osVUFBVSxDQUFDRyxNQUFNLEdBQUdDLE9BQU8sQ0FBQ0MsV0FBVyxDQUFDQyxRQUFRLENBQUNPLFFBQVE7SUFDOUQsSUFBSSxDQUFDWixhQUFhLENBQUNFLE1BQU0sR0FBR1csS0FBSyxDQUFDQyxZQUFZLENBQUNYLE9BQU8sQ0FBQ0MsV0FBVyxDQUFDQyxRQUFRLENBQUNVLFdBQVcsQ0FBQztFQUM1RixDQUFDO0VBQ0RDLFlBQVksV0FBQUEsYUFBQSxFQUFHO0lBQ1hiLE9BQU8sQ0FBQ2MsWUFBWSxDQUFDQyxVQUFVLENBQUMsT0FBTyxDQUFDO0lBQ3hDZixPQUFPLENBQUNnQixTQUFTLENBQUNDLE1BQU0sQ0FBQyxTQUFTLENBQUM7RUFDdkM7QUFFSixDQUFDLENBQUMiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbIlxyXG5jYy5DbGFzcyh7XHJcbiAgICBleHRlbmRzOiBjYy5Db21wb25lbnQsXHJcblxyXG4gICAgcHJvcGVydGllczoge1xyXG4gICAgICAgIGFsbFBsYXlOdW1VSTogY2MuTGFiZWwsXHJcbiAgICAgICAgd2luTnVtVUk6IGNjLkxhYmVsLFxyXG4gICAgICAgIHRvcDVOdW1VSTogY2MuTGFiZWwsXHJcbiAgICAgICAgd2luUmF0ZVVJOiBjYy5MYWJlbCxcclxuICAgICAgICBrZFVJOiBjYy5MYWJlbCxcclxuICAgICAgICBhdmdSYW5rVUk6IGNjLkxhYmVsLFxyXG4gICAgICAgIG1vc3RLaWxsVUk6IGNjLkxhYmVsLFxyXG4gICAgICAgIGF2Z0xpZmVUaW1lVUk6IGNjLkxhYmVsXHJcbiAgICB9LFxyXG5cclxuXHJcbiAgICBvbkxvYWQoKSB7XHJcbiAgICAgICAgdGhpcy5hbGxQbGF5TnVtVUkuc3RyaW5nID0gR2FtZUFwcC5kYXRhTWFuYWdlci51c2VyRGF0YS5hbGxQbGF5TnVtXHJcbiAgICAgICAgdGhpcy53aW5OdW1VSS5zdHJpbmcgPSBHYW1lQXBwLmRhdGFNYW5hZ2VyLnVzZXJEYXRhLndpbk51bVxyXG4gICAgICAgIHRoaXMudG9wNU51bVVJLnN0cmluZyA9IEdhbWVBcHAuZGF0YU1hbmFnZXIudXNlckRhdGEudG9wNU51bVxyXG4gICAgICAgIHRoaXMud2luUmF0ZVVJLnN0cmluZyA9IEdhbWVBcHAuZGF0YU1hbmFnZXIudXNlckRhdGEud2luUmF0ZSAqIDEwMCArIFwiJVwiXHJcbiAgICAgICAgdGhpcy5rZFVJLnN0cmluZyA9IEdhbWVBcHAuZGF0YU1hbmFnZXIudXNlckRhdGEua2RcclxuICAgICAgICB0aGlzLmF2Z1JhbmtVSS5zdHJpbmcgPSBHYW1lQXBwLmRhdGFNYW5hZ2VyLnVzZXJEYXRhLmF2Z1JhbmtcclxuICAgICAgICB0aGlzLm1vc3RLaWxsVUkuc3RyaW5nID0gR2FtZUFwcC5kYXRhTWFuYWdlci51c2VyRGF0YS5tb3N0S2lsbFxyXG4gICAgICAgIHRoaXMuYXZnTGlmZVRpbWVVSS5zdHJpbmcgPSBUb29scy50b1RpbWVTdHJpbmcoR2FtZUFwcC5kYXRhTWFuYWdlci51c2VyRGF0YS5hdmdMaWZlVGltZSlcclxuICAgIH0sXHJcbiAgICBiYWNrQnRuQ2xpY2soKSB7XHJcbiAgICAgICAgR2FtZUFwcC5hdWRpb01hbmFnZXIucGxheUVmZmVjdCgnY2xpY2snKVxyXG4gICAgICAgIEdhbWVBcHAudWlNYW5hZ2VyLnNob3dVSSgnTG9naW5VSScpXHJcbiAgICB9LFxyXG5cclxufSk7XHJcbiJdfQ==