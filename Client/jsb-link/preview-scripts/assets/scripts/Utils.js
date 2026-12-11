
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/Utils.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '4e007BguLFPRI4XSmgSly76', 'Utils');
// scripts/Utils.js

"use strict";

var util = {};
var bannerIdTab = {
  addBanner: "503khkj54l5m1j6i0i"
};
util.m_banner = null;
util.moregameBtn = null;
util.vedioAd = null;
util.recorder = null;
util.recordNatureStop = false;
var vedioIdTab = {
  addVideo: "i2nd08ki9p723pt2k4"
};
var baseurl = "https://ecwx-1257044218.cos.ap-chengdu.myqcloud.com/";
var shareImgUrl = baseurl + "bingoballshare.jpg"; // "http://img5.imgtn.bdimg.com/it/u=2001547842,1349217893&fm=26&gp=0.jpg"
var shareTxts = [{
  idx: 1,
  txt: "He took a shotgun and took me out with one burst..."
}, {
  idx: 2,
  txt: "Boss, do you have a minigun? The one with blue flames, rat-tat-tat"
}, {
  idx: 3,
  txt: "Ate too much chicken, taking a break"
}, {
  idx: 4,
  txt: "The girls here are so bouncy, that's the one!"
}];
util._getShareObject = function (from, _callSuccess, _callFailed) {
  var title = "The hardest game ever! Players say it makes ticket grabbing look easy!";
  var query = null;
  var desc = null;
  var obj = Tools.getRandomElement(shareTxts);
  if (obj) {
    desc = obj.txt;
    query = "from=" + from + "&txt_id=" + title.idx;
  }
  return {
    title: title,
    desc: desc,
    query: query,
    imageUrl: shareImgUrl,
    success: function success() {
      console.log('分享成功');
      _callSuccess && _callSuccess();
    },
    fail: function fail(e) {
      console.log('分享失败');
      console.log(e);
      _callFailed && _callFailed();
    }
  };
};
util.shareFromHomePage = function (_callSuccess, _callFailed) {
  if (window.wx) {
    wx.shareAppMessage(util._getShareObject("home_page", _callSuccess, _callFailed));
  } else {
    _callSuccess && _callSuccess();
  }
};
util.shareRecord = function (path, _callSuccess, _callFailed) {
  if (window.tt) {
    // tt.shareAppMessage(util._getShareObject("home_page"))
    var title = "The hardest game ever! Players say it makes ticket grabbing look easy!";
    var query = null;
    var desc = null;
    var obj = Tools.getRandomElement(shareTxts);
    if (obj) {
      desc = obj.txt;
      query = "from=share" + "&txt_id=" + title.idx;
    }
    tt.shareAppMessage({
      channel: 'video',
      title: title,
      desc: desc,
      imageUrl: shareImgUrl,
      //放入与游戏相关的百度图片
      templateId: '',
      query: query,
      extra: {
        videoPath: path,
        // 换成录屏得到的视频地址
        videoTopics: ['Battle Royale', 'Mini Game'],
        createChallenge: true
      },
      success: function success() {
        console.log('分享视频成功');
        _callSuccess && _callSuccess();
      },
      fail: function fail(e) {
        console.log('分享视频失败');
        console.log(e);
        _callFailed && _callFailed();
      }
    });
  }
};
util.addBanner = function (_id, _sy, _WinHeight, _call) {
  if (window.tt == null) {
    return;
  }
  var phone = tt.getSystemInfoSync();
  var w = phone.screenWidth;
  var h = phone.screenHeight;
  if (util.m_banner) {
    util.m_banner.destroy();
    console.log("m_banner is has create");
  } else {
    console.log("m_banner is has not create");
  }
  var bannerAd = tt.createBannerAd({
    adUnitId: bannerIdTab[_id],
    style: _sy
  });
  util.m_banner = bannerAd;
  bannerAd.onLoad(function () {
    console.log("bannerAd 加载成功");
    util.m_banner.show().then(function () {
      console.log("广告显示成功");
    });
  });
  // 尺寸调整时会触发回调
  // 注意：如果在回调里再次调整尺寸，要确保不要触发死循环！！！
  bannerAd.onResize(function (size) {
    // console.log("重置");
    // console.log(size.width, size.height);
    if (size.width == 0) return;
    if (size.height == 0) return;

    // 如果一开始设置的 banner 宽度超过了系统限制，可以在此处加以调整
    if (200 != size.width) {
      bannerAd.style.top = h - size.height;
      bannerAd.style.left = (w - size.width) / 2;
    }
  });
  // util.m_banner.onError(err => {
  // 	console.log(err)
  // });

  // util.m_banner.show().catch(err => console.log(err)).then(() => {
  // 	console.log("banner show success");
  // 	if (_call) {
  // 		_call();
  // 	}
  // });
  // util.m_banner.onResize(res => {
  // 	console.log("bannerAd onResize bannerAd.style.realHeight:" + util.m_banner.style.realHeight)
  // 	console.log("bannerAd onResize bannerAd.style.top:" + util.m_banner.style.top)
  // 	util.m_banner.style.left = w - util.m_banner.style.realWidth / 2 + 0.1
  // 	util.m_banner.style.top = h - util.m_banner.style.realHeight - 10
  // 	util.m_banner.style.width = util.m_banner.style.realWidth
  // })
};

util.removeBanner = function () {
  if (window.tt == null) {
    return;
  }
  if (util.m_banner) {
    util.m_banner.hide();
    console.log("removeBanner");
  }
};
//不用
util.addMoreGameBtn = function (_url) {
  if (window.tt) {
    var phone = tt.getSystemInfoSync();
    var w = phone.screenWidth;
    var h = phone.screenHeight;
    util.moregameBtn = tt.createMoreGamesButton({
      type: "image",
      image: _url,
      style: {
        left: 20,
        top: 50,
        width: 50,
        height: 50,
        lineHeight: 50,
        backgroundColor: "",
        textColor: "",
        textAlign: "center",
        fontSize: 16,
        borderRadius: 0,
        borderWidth: 0,
        borderColor: ""
      },
      appLaunchOptions: [{
        appId: "ttXXXXXX",
        query: "foo=bar&baz=qux",
        extraData: {}
      }
      // {...}
      ],
      onNavigateToMiniGame: function onNavigateToMiniGame(res) {
        console.log("跳转其他小游戏", res);
      }
    });
    console.log(util.moregameBtn);
    // Tools.scaleUpAndDowm(util.moregameBtn.node)
    // btn.onTap(() => {
    // 	console.log("点击更多游戏");
    // });
  }
};

util.closeMoreGameBtn = function () {
  util.moregameBtn.destroy();
};
util.addVideo = function (_id, _callSuccess, _callFailed) {
  if (window.tt == null) {
    return;
  }
  util.vedioAd = tt.createRewardedVideoAd({
    adUnitId: vedioIdTab[_id]
  });
  try {
    if (util.vedioAd.errorFunc) {
      console.log("关闭了error");
      util.vedioAd.offError(util.vedioAd.errorFunc);
    }
    if (util.vedioAd.closeFunc) {
      console.log("关闭了close");
      util.vedioAd.offClose(util.vedioAd.closeFunc);
    }
  } catch (e) {
    console.warn("--------------videoAd offClose or offError error:");
    console.error(e);
  }
  util.vedioAd.errorFunc = function (err) {
    console.log(err);
    if (err.errCode == 1004) {
      _callSuccess && _callSuccess("No videos available");
    } else {
      _callSuccess && _callSuccess("Video server error");
    }
  };
  util.vedioAd.onError(util.vedioAd.errorFunc);
  util.vedioAd.closeFunc = function (res) {
    console.log("执行了closeFunc");
    if (res && res.isEnded || res === undefined) {
      // util.vedioAd.offLoad()
      console.log("播放完了");
      _callSuccess && _callSuccess();
    } else {
      console.log('中途退出');
      _callFailed && _callFailed();
    }
  };
  util.vedioAd.onClose(util.vedioAd.closeFunc);
  util.vedioAd.show()["catch"](function () {
    // 失败重试
    util.vedioAd.load().then(function () {
      return util.vedioAd.show();
    })["catch"](function (err) {
      console.log('激励视频or广告显示失败');
    });
  });
};
util.startRecord = function (_call, _onNatureClose) {
  if (window.tt == null) {
    return;
  }
  util.recorder = tt.getGameRecorderManager();
  util.recorder.onStart(function (res) {
    console.log('录屏开始');
    util.recordNatureStop = false;
    _call && _call();
  });
  util.recorder.onStop(function (res) {
    console.log('录屏自然停止');
    util.recordNatureStop = true;
    _onNatureClose && _onNatureClose(res);
  });
  util.recorder.onError(function (res) {
    console.log('录屏错误');
  });
  util.recorder.start({
    duration: 1200
  });
};
util.pauseRecord = function (_call) {
  util.recorder.onPause(function (res) {
    console.log('录屏暂停');
    _call && _call();
  });
  util.recorder.pause();
};
util.resumeRecord = function (_call) {
  util.recorder.onResume(function (res) {
    console.log('录屏恢复');
    _call && _call();
  });
  util.recorder.resume();
};
util.stopRecord = function (_call) {
  if (util.recordNatureStop) {
    _call && _call();
    return;
  }
  util.recorder.onStop(function (res) {
    console.log('录屏停止');
    // util.recordPath = res.videoPath;
    _call && _call(res);
  });
  util.recorder.stop();
};
module.exports = util;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcVXRpbHMuanMiXSwibmFtZXMiOlsidXRpbCIsImJhbm5lcklkVGFiIiwiYWRkQmFubmVyIiwibV9iYW5uZXIiLCJtb3JlZ2FtZUJ0biIsInZlZGlvQWQiLCJyZWNvcmRlciIsInJlY29yZE5hdHVyZVN0b3AiLCJ2ZWRpb0lkVGFiIiwiYWRkVmlkZW8iLCJiYXNldXJsIiwic2hhcmVJbWdVcmwiLCJzaGFyZVR4dHMiLCJpZHgiLCJ0eHQiLCJfZ2V0U2hhcmVPYmplY3QiLCJmcm9tIiwiX2NhbGxTdWNjZXNzIiwiX2NhbGxGYWlsZWQiLCJ0aXRsZSIsInF1ZXJ5IiwiZGVzYyIsIm9iaiIsIlRvb2xzIiwiZ2V0UmFuZG9tRWxlbWVudCIsImltYWdlVXJsIiwic3VjY2VzcyIsImNvbnNvbGUiLCJsb2ciLCJmYWlsIiwiZSIsInNoYXJlRnJvbUhvbWVQYWdlIiwid2luZG93Iiwid3giLCJzaGFyZUFwcE1lc3NhZ2UiLCJzaGFyZVJlY29yZCIsInBhdGgiLCJ0dCIsImNoYW5uZWwiLCJ0ZW1wbGF0ZUlkIiwiZXh0cmEiLCJ2aWRlb1BhdGgiLCJ2aWRlb1RvcGljcyIsImNyZWF0ZUNoYWxsZW5nZSIsIl9pZCIsIl9zeSIsIl9XaW5IZWlnaHQiLCJfY2FsbCIsInBob25lIiwiZ2V0U3lzdGVtSW5mb1N5bmMiLCJ3Iiwic2NyZWVuV2lkdGgiLCJoIiwic2NyZWVuSGVpZ2h0IiwiZGVzdHJveSIsImJhbm5lckFkIiwiY3JlYXRlQmFubmVyQWQiLCJhZFVuaXRJZCIsInN0eWxlIiwib25Mb2FkIiwic2hvdyIsInRoZW4iLCJvblJlc2l6ZSIsInNpemUiLCJ3aWR0aCIsImhlaWdodCIsInRvcCIsImxlZnQiLCJyZW1vdmVCYW5uZXIiLCJoaWRlIiwiYWRkTW9yZUdhbWVCdG4iLCJfdXJsIiwiY3JlYXRlTW9yZUdhbWVzQnV0dG9uIiwidHlwZSIsImltYWdlIiwibGluZUhlaWdodCIsImJhY2tncm91bmRDb2xvciIsInRleHRDb2xvciIsInRleHRBbGlnbiIsImZvbnRTaXplIiwiYm9yZGVyUmFkaXVzIiwiYm9yZGVyV2lkdGgiLCJib3JkZXJDb2xvciIsImFwcExhdW5jaE9wdGlvbnMiLCJhcHBJZCIsImV4dHJhRGF0YSIsIm9uTmF2aWdhdGVUb01pbmlHYW1lIiwicmVzIiwiY2xvc2VNb3JlR2FtZUJ0biIsImNyZWF0ZVJld2FyZGVkVmlkZW9BZCIsImVycm9yRnVuYyIsIm9mZkVycm9yIiwiY2xvc2VGdW5jIiwib2ZmQ2xvc2UiLCJ3YXJuIiwiZXJyb3IiLCJlcnIiLCJlcnJDb2RlIiwib25FcnJvciIsImlzRW5kZWQiLCJ1bmRlZmluZWQiLCJvbkNsb3NlIiwibG9hZCIsInN0YXJ0UmVjb3JkIiwiX29uTmF0dXJlQ2xvc2UiLCJnZXRHYW1lUmVjb3JkZXJNYW5hZ2VyIiwib25TdGFydCIsIm9uU3RvcCIsInN0YXJ0IiwiZHVyYXRpb24iLCJwYXVzZVJlY29yZCIsIm9uUGF1c2UiLCJwYXVzZSIsInJlc3VtZVJlY29yZCIsIm9uUmVzdW1lIiwicmVzdW1lIiwic3RvcFJlY29yZCIsInN0b3AiLCJtb2R1bGUiLCJleHBvcnRzIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLElBQUlBLElBQUksR0FBRyxDQUFDLENBQUM7QUFFYixJQUFJQyxXQUFXLEdBQUc7RUFDakJDLFNBQVMsRUFBRTtBQUNaLENBQUM7QUFFREYsSUFBSSxDQUFDRyxRQUFRLEdBQUcsSUFBSTtBQUNwQkgsSUFBSSxDQUFDSSxXQUFXLEdBQUcsSUFBSTtBQUN2QkosSUFBSSxDQUFDSyxPQUFPLEdBQUcsSUFBSTtBQUNuQkwsSUFBSSxDQUFDTSxRQUFRLEdBQUcsSUFBSTtBQUNwQk4sSUFBSSxDQUFDTyxnQkFBZ0IsR0FBRyxLQUFLO0FBQzdCLElBQUlDLFVBQVUsR0FBRztFQUNoQkMsUUFBUSxFQUFFO0FBQ1gsQ0FBQztBQUNELElBQU1DLE9BQU8sR0FBRyxzREFBc0Q7QUFDdEUsSUFBTUMsV0FBVyxHQUFHRCxPQUFPLEdBQUcsb0JBQW9CO0FBQ2xELElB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QUM7QUFDRGhILElBQUksQ0FBQ2lILFlBQVksR0FBRyxVQUFVbEUsS0FBSyxFQUFFO0VBQ3BDL0MsSUFBSSxDQUFDTSxRQUFRLENBQUM0RyxRQUFRLENBQUMsVUFBQTNCLEdBQUcsRUFBSTtJQUM3QjVELE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLE1BQU0sQ0FBQztJQUNuQm1CLEtBQUssSUFBSUEsS0FBSyxFQUFFO0VBQ2pCLENBQUMsQ0FBQztFQUVGL0MsSUFBSSxDQUFDTSxRQUFRLENBQUM2RyxNQUFNLEVBQUU7QUFDdkIsQ0FBQztBQUNEbkgsSUFBSSxDQUFDb0gsVUFBVSxHQUFHLFVBQVVyRSxLQUFLLEVBQUU7RUFDbEMsSUFBSS9DLElBQUksQ0FBQ08sZ0JBQWdCLEVBQUU7SUFDMUJ3QyxLQUFLLElBQUlBLEtBQUssRUFBRTtJQUNoQjtFQUNEO0VBQ0EvQyxJQUFJLENBQUNNLFFBQVEsQ0FBQ3FHLE1BQU0sQ0FBQyxVQUFBcEIsR0FBRyxFQUFJO0lBQzNCNUQsT0FBTyxDQUFDQyxHQUFHLENBQUMsTUFBTSxDQUFDO0lBQ25CO0lBQ0FtQixLQUFLLElBQUlBLEtBQUssQ0FBQ3dDLEdBQUcsQ0FBQztFQUNwQixDQUFDLENBQUM7RUFFRnZGLElBQUksQ0FBQ00sUUFBUSxDQUFDK0csSUFBSSxFQUFFO0FBQ3JCLENBQUM7QUFHREMsTUFBTSxDQUFDQyxPQUFPLEdBQUd2SCxJQUFJIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJsZXQgdXRpbCA9IHt9XHJcblxyXG5sZXQgYmFubmVySWRUYWIgPSB7XHJcblx0YWRkQmFubmVyOiBcIjUwM2toa2o1NGw1bTFqNmkwaVwiXHJcbn07XHJcblxyXG51dGlsLm1fYmFubmVyID0gbnVsbFxyXG51dGlsLm1vcmVnYW1lQnRuID0gbnVsbFxyXG51dGlsLnZlZGlvQWQgPSBudWxsXHJcbnV0aWwucmVjb3JkZXIgPSBudWxsXHJcbnV0aWwucmVjb3JkTmF0dXJlU3RvcCA9IGZhbHNlXHJcbmxldCB2ZWRpb0lkVGFiID0ge1xyXG5cdGFkZFZpZGVvOiBcImkybmQwOGtpOXA3MjNwdDJrNFwiXHJcbn1cclxuY29uc3QgYmFzZXVybCA9IFwiaHR0cHM6Ly9lY3d4LTEyNTcwNDQyMTguY29zLmFwLWNoZW5nZHUubXlxY2xvdWQuY29tL1wiXHJcbmNvbnN0IHNoYXJlSW1nVXJsID0gYmFzZXVybCArIFwiYmluZ29iYWxsc2hhcmUuanBnXCIvLyBcImh0dHA6Ly9pbWc1LmltZ3RuLmJkaW1nLmNvbS9pdC91PTIwMDE1NDc4NDIsMTM0OTIxNzg5MyZmbT0yNiZncD0wLmpwZ1wiXHJcbmNvbnN0IHNoYXJlVHh0cyA9IFtcclxuXHR7IGlkeDogMSwgdHh0OiBcIkhlIHRvb2sgYSBzaG90Z3VuIGFuZCB0b29rIG1lIG91dCB3aXRoIG9uZSBidXJzdC4uLlwiIH0sXHJcblx0eyBpZHg6IDIsIHR4dDogXCJCb3NzLCBkbyB5b3UgaGF2ZSBhIG1pbmlndW4/IFRoZSBvbmUgd2l0aCBibHVlIGZsYW1lcywgcmF0LXRhdC10YXRcIiB9LFxyXG5cdHsgaWR4OiAzLCB0eHQ6IFwiQXRlIHRvbyBtdWNoIGNoaWNrZW4sIHRha2luZyBhIGJyZWFrXCIgfSxcclxuXHR7IGlkeDogNCwgdHh0OiBcIlRoZSBnaXJscyBoZXJlIGFyZSBzbyBib3VuY3ksIHRoYXQncyB0aGUgb25lIVwiIH0sXHJcbl1cclxudXRpbC5fZ2V0U2hhcmVPYmplY3QgPSBmdW5jdGlvbiAoZnJvbSwgX2NhbGxTdWNjZXNzLCBfY2FsbEZhaWxlZCkge1xyXG5cdGxldCB0aXRsZSA9IFwiVGhlIGhhcmRlc3QgZ2FtZSBldmVyISBQbGF5ZXJzIHNheSBpdCBtYWtlcyB0aWNrZXQgZ3JhYmJpbmcgbG9vayBlYXN5IVwiXHJcblx0bGV0IHF1ZXJ5ID0gbnVsbFxyXG5cdGxldCBkZXNjID0gbnVsbFxyXG5cdGxldCBvYmogPSBUb29scy5nZXRSYW5kb21FbGVtZW50KHNoYXJlVHh0cylcclxuXHRpZiAob2JqKSB7XHJcblx0XHRkZXNjID0gb2JqLnR4dFxyXG5cdFx0cXVlcnkgPSBcImZyb209XCIgKyBmcm9tICsgXCImdHh0X2lkPVwiICsgdGl0bGUuaWR4XHJcblx0fVxyXG5cdHJldHVybiB7XHJcblx0XHR0aXRsZTogdGl0bGUsXHJcblx0XHRkZXNjOiBkZXNjLFxyXG5cdFx0cXVlcnk6IHF1ZXJ5LFxyXG5cdFx0aW1hZ2VVcmw6IHNoYXJlSW1nVXJsLFxyXG5cdFx0c3VjY2VzcygpIHtcclxuXHRcdFx0Y29uc29sZS5sb2coJ+WIhuS6q+aIkOWKnycpO1xyXG5cdFx0XHRfY2FsbFN1Y2Nlc3MgJiYgX2NhbGxTdWNjZXNzKClcclxuXHRcdH0sXHJcblx0XHRmYWlsKGUpIHtcclxuXHRcdFx0Y29uc29sZS5sb2coJ+WIhuS6q+Wksei0pScpO1xyXG5cdFx0XHRjb25zb2xlLmxvZyhlKVxyXG5cdFx0XHRfY2FsbEZhaWxlZCAmJiBfY2FsbEZhaWxlZCgpXHJcblx0XHR9XHJcblx0fVxyXG59XHJcbnV0aWwuc2hhcmVGcm9tSG9tZVBhZ2UgPSBmdW5jdGlvbiAoX2NhbGxTdWNjZXNzLCBfY2FsbEZhaWxlZCkge1xyXG5cdGlmICh3aW5kb3cud3gpIHtcclxuXHRcdHd4LnNoYXJlQXBwTWVzc2FnZSh1dGlsLl9nZXRTaGFyZU9iamVjdChcImhvbWVfcGFnZVwiLCBfY2FsbFN1Y2Nlc3MsIF9jYWxsRmFpbGVkKSlcclxuXHR9IGVsc2Uge1xyXG5cdFx0X2NhbGxTdWNjZXNzICYmIF9jYWxsU3VjY2VzcygpXHJcblx0fVxyXG59XHJcbnV0aWwuc2hhcmVSZWNvcmQgPSBmdW5jdGlvbiAocGF0aCwgX2NhbGxTdWNjZXNzLCBfY2FsbEZhaWxlZCkge1xyXG5cdGlmICh3aW5kb3cudHQpIHtcclxuXHRcdC8vIHR0LnNoYXJlQXBwTWVzc2FnZSh1dGlsLl9nZXRTaGFyZU9iamVjdChcImhvbWVfcGFnZVwiKSlcclxuXHRcdGxldCB0aXRsZSA9IFwiVGhlIGhhcmRlc3QgZ2FtZSBldmVyISBQbGF5ZXJzIHNheSBpdCBtYWtlcyB0aWNrZXQgZ3JhYmJpbmcgbG9vayBlYXN5IVwiXHJcblx0XHRsZXQgcXVlcnkgPSBudWxsXHJcblx0XHRsZXQgZGVzYyA9IG51bGxcclxuXHRcdGxldCBvYmogPSBUb29scy5nZXRSYW5kb21FbGVtZW50KHNoYXJlVHh0cylcclxuXHRcdGlmIChvYmopIHtcclxuXHRcdFx0ZGVzYyA9IG9iai50eHRcclxuXHRcdFx0cXVlcnkgPSBcImZyb209c2hhcmVcIiArIFwiJnR4dF9pZD1cIiArIHRpdGxlLmlkeFxyXG5cdFx0fVxyXG5cdFx0dHQuc2hhcmVBcHBNZXNzYWdlKHtcclxuXHRcdFx0Y2hhbm5lbDogJ3ZpZGVvJyxcclxuXHRcdFx0dGl0bGU6IHRpdGxlLFxyXG5cdFx0XHRkZXNjOiBkZXNjLFxyXG5cdFx0XHRpbWFnZVVybDogc2hhcmVJbWdVcmwsLy/mlL7lhaXkuI7muLjmiI/nm7jlhbPnmoTnmb7luqblm77niYdcclxuXHRcdFx0dGVtcGxhdGVJZDogJycsXHJcblx0XHRcdHF1ZXJ5OiBxdWVyeSxcclxuXHRcdFx0ZXh0cmE6IHtcclxuXHRcdFx0XHR2aWRlb1BhdGg6IHBhdGgsIC8vIOaNouaIkOW9leWxj+W+l+WIsOeahOinhumikeWcsOWdgFxyXG5cdFx0XHRcdHZpZGVvVG9waWNzOiBbJ0JhdHRsZSBSb3lhbGUnLCAnTWluaSBHYW1lJ10sXHJcblx0XHRcdFx0Y3JlYXRlQ2hhbGxlbmdlOiB0cnVlXHJcblx0XHRcdH0sXHJcblx0XHRcdHN1Y2Nlc3MoKSB7XHJcblx0XHRcdFx0Y29uc29sZS5sb2coJ+WIhuS6q+inhumikeaIkOWKnycpO1xyXG5cdFx0XHRcdF9jYWxsU3VjY2VzcyAmJiBfY2FsbFN1Y2Nlc3MoKVxyXG5cdFx0XHR9LFxyXG5cdFx0XHRmYWlsKGUpIHtcclxuXHRcdFx0XHRjb25zb2xlLmxvZygn5YiG5Lqr6KeG6aKR5aSx6LSlJyk7XHJcblx0XHRcdFx0Y29uc29sZS5sb2coZSlcclxuXHRcdFx0XHRfY2FsbEZhaWxlZCAmJiBfY2FsbEZhaWxlZCgpXHJcblx0XHRcdH1cclxuXHRcdH0pXHJcblxyXG5cclxuXHR9XHJcbn1cclxudXRpbC5hZGRCYW5uZXIgPSBmdW5jdGlvbiAoX2lkLCBfc3ksIF9XaW5IZWlnaHQsIF9jYWxsKSB7XHJcblx0aWYgKHdpbmRvdy50dCA9PSBudWxsKSB7XHJcblx0XHRyZXR1cm5cclxuXHR9XHJcblx0dmFyIHBob25lID0gdHQuZ2V0U3lzdGVtSW5mb1N5bmMoKTtcclxuXHR2YXIgdyA9IHBob25lLnNjcmVlbldpZHRoXHJcblx0dmFyIGggPSBwaG9uZS5zY3JlZW5IZWlnaHQ7XHJcblx0aWYgKHV0aWwubV9iYW5uZXIpIHtcclxuXHRcdHV0aWwubV9iYW5uZXIuZGVzdHJveSgpXHJcblx0XHRjb25zb2xlLmxvZyhcIm1fYmFubmVyIGlzIGhhcyBjcmVhdGVcIilcclxuXHR9IGVsc2Uge1xyXG5cdFx0Y29uc29sZS5sb2coXCJtX2Jhbm5lciBpcyBoYXMgbm90IGNyZWF0ZVwiKVxyXG5cdH1cclxuXHRsZXQgYmFubmVyQWQgPSB0dC5jcmVhdGVCYW5uZXJBZCh7XHJcblx0XHRhZFVuaXRJZDogYmFubmVySWRUYWJbX2lkXSxcclxuXHRcdHN0eWxlOiBfc3lcclxuXHR9KTtcclxuXHR1dGlsLm1fYmFubmVyID0gYmFubmVyQWRcclxuXHRiYW5uZXJBZC5vbkxvYWQoKCkgPT4ge1xyXG5cdFx0Y29uc29sZS5sb2coXCJiYW5uZXJBZCDliqDovb3miJDlip9cIilcclxuXHRcdHV0aWwubV9iYW5uZXIuc2hvdygpLnRoZW4oKCkgPT4ge1xyXG5cdFx0XHRjb25zb2xlLmxvZyhcIuW5v+WRiuaYvuekuuaIkOWKn1wiKTtcclxuXHRcdH0pXHJcblx0fSk7XHJcblx0Ly8g5bC65a+46LCD5pW05pe25Lya6Kem5Y+R5Zue6LCDXHJcblx0Ly8g5rOo5oSP77ya5aaC5p6c5Zyo5Zue6LCD6YeM5YaN5qyh6LCD5pW05bC65a+477yM6KaB56Gu5L+d5LiN6KaB6Kem5Y+R5q275b6q546v77yB77yB77yBXHJcblx0YmFubmVyQWQub25SZXNpemUoc2l6ZSA9PiB7XHJcblx0XHQvLyBjb25zb2xlLmxvZyhcIumHjee9rlwiKTtcclxuXHRcdC8vIGNvbnNvbGUubG9nKHNpemUud2lkdGgsIHNpemUuaGVpZ2h0KTtcclxuXHRcdGlmIChzaXplLndpZHRoID09IDApIHJldHVybjtcclxuXHRcdGlmIChzaXplLmhlaWdodCA9PSAwKSByZXR1cm47XHJcblxyXG5cdFx0Ly8g5aaC5p6c5LiA5byA5aeL6K6+572u55qEIGJhbm5lciDlrr3luqbotoXov4fkuobns7vnu5/pmZDliLbvvIzlj6/ku6XlnKjmraTlpITliqDku6XosIPmlbRcclxuXHRcdGlmICgyMDAgIT0gc2l6ZS53aWR0aCkge1xyXG5cdFx0XHRiYW5uZXJBZC5zdHlsZS50b3AgPSBoIC0gKHNpemUuaGVpZ2h0KTtcclxuXHRcdFx0YmFubmVyQWQuc3R5bGUubGVmdCA9ICh3IC0gc2l6ZS53aWR0aCkgLyAyO1xyXG5cdFx0fVxyXG5cdH0pO1xyXG5cdC8vIHV0aWwubV9iYW5uZXIub25FcnJvcihlcnIgPT4ge1xyXG5cdC8vIFx0Y29uc29sZS5sb2coZXJyKVxyXG5cdC8vIH0pO1xyXG5cclxuXHQvLyB1dGlsLm1fYmFubmVyLnNob3coKS5jYXRjaChlcnIgPT4gY29uc29sZS5sb2coZXJyKSkudGhlbigoKSA9PiB7XHJcblx0Ly8gXHRjb25zb2xlLmxvZyhcImJhbm5lciBzaG93IHN1Y2Nlc3NcIik7XHJcblx0Ly8gXHRpZiAoX2NhbGwpIHtcclxuXHQvLyBcdFx0X2NhbGwoKTtcclxuXHQvLyBcdH1cclxuXHQvLyB9KTtcclxuXHQvLyB1dGlsLm1fYmFubmVyLm9uUmVzaXplKHJlcyA9PiB7XHJcblx0Ly8gXHRjb25zb2xlLmxvZyhcImJhbm5lckFkIG9uUmVzaXplIGJhbm5lckFkLnN0eWxlLnJlYWxIZWlnaHQ6XCIgKyB1dGlsLm1fYmFubmVyLnN0eWxlLnJlYWxIZWlnaHQpXHJcblx0Ly8gXHRjb25zb2xlLmxvZyhcImJhbm5lckFkIG9uUmVzaXplIGJhbm5lckFkLnN0eWxlLnRvcDpcIiArIHV0aWwubV9iYW5uZXIuc3R5bGUudG9wKVxyXG5cdC8vIFx0dXRpbC5tX2Jhbm5lci5zdHlsZS5sZWZ0ID0gdyAtIHV0aWwubV9iYW5uZXIuc3R5bGUucmVhbFdpZHRoIC8gMiArIDAuMVxyXG5cdC8vIFx0dXRpbC5tX2Jhbm5lci5zdHlsZS50b3AgPSBoIC0gdXRpbC5tX2Jhbm5lci5zdHlsZS5yZWFsSGVpZ2h0IC0gMTBcclxuXHQvLyBcdHV0aWwubV9iYW5uZXIuc3R5bGUud2lkdGggPSB1dGlsLm1fYmFubmVyLnN0eWxlLnJlYWxXaWR0aFxyXG5cdC8vIH0pXHJcblxyXG59XHJcbnV0aWwucmVtb3ZlQmFubmVyID0gZnVuY3Rpb24gKCkge1xyXG5cdGlmICh3aW5kb3cudHQgPT0gbnVsbCkge1xyXG5cdFx0cmV0dXJuXHJcblx0fVxyXG5cdGlmICh1dGlsLm1fYmFubmVyKSB7XHJcblx0XHR1dGlsLm1fYmFubmVyLmhpZGUoKVxyXG5cdFx0Y29uc29sZS5sb2coXCJyZW1vdmVCYW5uZXJcIilcclxuXHR9XHJcbn1cclxuLy/kuI3nlKhcclxudXRpbC5hZGRNb3JlR2FtZUJ0biA9IGZ1bmN0aW9uIChfdXJsKSB7XHJcblx0aWYgKHdpbmRvdy50dCkge1xyXG5cdFx0dmFyIHBob25lID0gdHQuZ2V0U3lzdGVtSW5mb1N5bmMoKTtcclxuXHRcdHZhciB3ID0gcGhvbmUuc2NyZWVuV2lkdGhcclxuXHRcdHZhciBoID0gcGhvbmUuc2NyZWVuSGVpZ2h0O1xyXG5cdFx0dXRpbC5tb3JlZ2FtZUJ0biA9IHR0LmNyZWF0ZU1vcmVHYW1lc0J1dHRvbih7XHJcblx0XHRcdHR5cGU6IFwiaW1hZ2VcIixcclxuXHRcdFx0aW1hZ2U6IF91cmwsXHJcblx0XHRcdHN0eWxlOiB7XHJcblx0XHRcdFx0bGVmdDogMjAsXHJcblx0XHRcdFx0dG9wOiA1MCxcclxuXHRcdFx0XHR3aWR0aDogNTAsXHJcblx0XHRcdFx0aGVpZ2h0OiA1MCxcclxuXHRcdFx0XHRsaW5lSGVpZ2h0OiA1MCxcclxuXHRcdFx0XHRiYWNrZ3JvdW5kQ29sb3I6IFwiXCIsXHJcblx0XHRcdFx0dGV4dENvbG9yOiBcIlwiLFxyXG5cdFx0XHRcdHRleHRBbGlnbjogXCJjZW50ZXJcIixcclxuXHRcdFx0XHRmb250U2l6ZTogMTYsXHJcblx0XHRcdFx0Ym9yZGVyUmFkaXVzOiAwLFxyXG5cdFx0XHRcdGJvcmRlcldpZHRoOiAwLFxyXG5cdFx0XHRcdGJvcmRlckNvbG9yOiBcIlwiXHJcblx0XHRcdH0sXHJcblx0XHRcdGFwcExhdW5jaE9wdGlvbnM6IFtcclxuXHRcdFx0XHR7XHJcblx0XHRcdFx0XHRhcHBJZDogXCJ0dFhYWFhYWFwiLFxyXG5cdFx0XHRcdFx0cXVlcnk6IFwiZm9vPWJhciZiYXo9cXV4XCIsXHJcblx0XHRcdFx0XHRleHRyYURhdGE6IHt9XHJcblx0XHRcdFx0fVxyXG5cdFx0XHRcdC8vIHsuLi59XHJcblx0XHRcdF0sXHJcblx0XHRcdG9uTmF2aWdhdGVUb01pbmlHYW1lKHJlcykge1xyXG5cdFx0XHRcdGNvbnNvbGUubG9nKFwi6Lez6L2s5YW25LuW5bCP5ri45oiPXCIsIHJlcyk7XHJcblx0XHRcdH1cclxuXHRcdH0pO1xyXG5cdFx0Y29uc29sZS5sb2codXRpbC5tb3JlZ2FtZUJ0bilcclxuXHRcdC8vIFRvb2xzLnNjYWxlVXBBbmREb3dtKHV0aWwubW9yZWdhbWVCdG4ubm9kZSlcclxuXHRcdC8vIGJ0bi5vblRhcCgoKSA9PiB7XHJcblx0XHQvLyBcdGNvbnNvbGUubG9nKFwi54K55Ye75pu05aSa5ri45oiPXCIpO1xyXG5cdFx0Ly8gfSk7XHJcblx0fVxyXG59XHJcbnV0aWwuY2xvc2VNb3JlR2FtZUJ0biA9IGZ1bmN0aW9uICgpIHtcclxuXHR1dGlsLm1vcmVnYW1lQnRuLmRlc3Ryb3koKVxyXG59XHJcbnV0aWwuYWRkVmlkZW8gPSBmdW5jdGlvbiAoX2lkLCBfY2FsbFN1Y2Nlc3MsIF9jYWxsRmFpbGVkKSB7XHJcblx0aWYgKHdpbmRvdy50dCA9PSBudWxsKSB7XHJcblx0XHRyZXR1cm5cclxuXHR9XHJcblxyXG5cdHV0aWwudmVkaW9BZCA9IHR0LmNyZWF0ZVJld2FyZGVkVmlkZW9BZCh7XHJcblx0XHRhZFVuaXRJZDogdmVkaW9JZFRhYltfaWRdXHJcblx0fSk7XHJcblxyXG5cdHRyeSB7XHJcblx0XHRpZiAodXRpbC52ZWRpb0FkLmVycm9yRnVuYykge1xyXG5cdFx0XHRjb25zb2xlLmxvZyhcIuWFs+mXreS6hmVycm9yXCIpXHJcblx0XHRcdHV0aWwudmVkaW9BZC5vZmZFcnJvcih1dGlsLnZlZGlvQWQuZXJyb3JGdW5jKTtcclxuXHRcdH1cclxuXHRcdGlmICh1dGlsLnZlZGlvQWQuY2xvc2VGdW5jKSB7XHJcblx0XHRcdGNvbnNvbGUubG9nKFwi5YWz6Zet5LqGY2xvc2VcIilcclxuXHRcdFx0dXRpbC52ZWRpb0FkLm9mZkNsb3NlKHV0aWwudmVkaW9BZC5jbG9zZUZ1bmMpO1xyXG5cdFx0fVxyXG5cdH0gY2F0Y2ggKGUpIHtcclxuXHRcdGNvbnNvbGUud2FybihcIi0tLS0tLS0tLS0tLS0tdmlkZW9BZCBvZmZDbG9zZSBvciBvZmZFcnJvciBlcnJvcjpcIik7XHJcblx0XHRjb25zb2xlLmVycm9yKGUpO1xyXG5cdH1cclxuXHJcblx0dXRpbC52ZWRpb0FkLmVycm9yRnVuYyA9IGZ1bmN0aW9uIChlcnIpIHtcclxuXHRcdGNvbnNvbGUubG9nKGVycilcclxuXHRcdGlmIChlcnIuZXJyQ29kZSA9PSAxMDA0KSB7XHJcblx0XHRcdF9jYWxsU3VjY2VzcyAmJiBfY2FsbFN1Y2Nlc3MoXCJObyB2aWRlb3MgYXZhaWxhYmxlXCIpO1xyXG5cdFx0fSBlbHNlIHtcclxuXHRcdFx0X2NhbGxTdWNjZXNzICYmIF9jYWxsU3VjY2VzcyhcIlZpZGVvIHNlcnZlciBlcnJvclwiKTtcclxuXHRcdH1cclxuXHR9O1xyXG5cdHV0aWwudmVkaW9BZC5vbkVycm9yKHV0aWwudmVkaW9BZC5lcnJvckZ1bmMpO1xyXG5cdHV0aWwudmVkaW9BZC5jbG9zZUZ1bmMgPSBmdW5jdGlvbiAocmVzKSB7XHJcblx0XHRjb25zb2xlLmxvZyhcIuaJp+ihjOS6hmNsb3NlRnVuY1wiKVxyXG5cdFx0aWYgKHJlcyAmJiByZXMuaXNFbmRlZCB8fCByZXMgPT09IHVuZGVmaW5lZCkge1xyXG5cdFx0XHQvLyB1dGlsLnZlZGlvQWQub2ZmTG9hZCgpXHJcblx0XHRcdGNvbnNvbGUubG9nKFwi5pKt5pS+5a6M5LqGXCIpXHJcblx0XHRcdF9jYWxsU3VjY2VzcyAmJiBfY2FsbFN1Y2Nlc3MoKTtcclxuXHRcdH0gZWxzZSB7XHJcblx0XHRcdGNvbnNvbGUubG9nKCfkuK3pgJTpgIDlh7onKVxyXG5cdFx0XHRfY2FsbEZhaWxlZCAmJiBfY2FsbEZhaWxlZCgpXHJcblx0XHR9XHJcblx0fTtcclxuXHR1dGlsLnZlZGlvQWQub25DbG9zZSh1dGlsLnZlZGlvQWQuY2xvc2VGdW5jKTtcclxuXHJcblxyXG5cdHV0aWwudmVkaW9BZC5zaG93KCkuY2F0Y2goKCkgPT4ge1xyXG5cdFx0Ly8g5aSx6LSl6YeN6K+VXHJcblx0XHR1dGlsLnZlZGlvQWQubG9hZCgpXHJcblx0XHRcdC50aGVuKCgpID0+IHV0aWwudmVkaW9BZC5zaG93KCkpXHJcblx0XHRcdC5jYXRjaChlcnIgPT4ge1xyXG5cdFx0XHRcdGNvbnNvbGUubG9nKCfmv4DlirHop4bpopFvcuW5v+WRiuaYvuekuuWksei0pScpXHJcblx0XHRcdH0pXHJcblx0fSk7XHJcblxyXG59XHJcbnV0aWwuc3RhcnRSZWNvcmQgPSBmdW5jdGlvbiAoX2NhbGwsIF9vbk5hdHVyZUNsb3NlKSB7XHJcblx0aWYgKHdpbmRvdy50dCA9PSBudWxsKSB7XHJcblx0XHRyZXR1cm5cclxuXHR9XHJcblx0dXRpbC5yZWNvcmRlciA9IHR0LmdldEdhbWVSZWNvcmRlck1hbmFnZXIoKTtcclxuXHR1dGlsLnJlY29yZGVyLm9uU3RhcnQocmVzID0+IHtcclxuXHRcdGNvbnNvbGUubG9nKCflvZXlsY/lvIDlp4snKTtcclxuXHRcdHV0aWwucmVjb3JkTmF0dXJlU3RvcCA9IGZhbHNlXHJcblx0XHRfY2FsbCAmJiBfY2FsbCgpXHJcblx0fSlcclxuXHR1dGlsLnJlY29yZGVyLm9uU3RvcChyZXMgPT4ge1xyXG5cdFx0Y29uc29sZS5sb2coJ+W9leWxj+iHqueEtuWBnOatoicpO1xyXG5cdFx0dXRpbC5yZWNvcmROYXR1cmVTdG9wID0gdHJ1ZVxyXG5cdFx0X29uTmF0dXJlQ2xvc2UgJiYgX29uTmF0dXJlQ2xvc2UocmVzKVxyXG5cdH0pXHJcblx0dXRpbC5yZWNvcmRlci5vbkVycm9yKHJlcyA9PiB7XHJcblx0XHRjb25zb2xlLmxvZygn5b2V5bGP6ZSZ6K+vJyk7XHJcblx0fSlcclxuXHR1dGlsLnJlY29yZGVyLnN0YXJ0KHtcclxuXHRcdGR1cmF0aW9uOiAxMjAwLFxyXG5cdH0pXHJcbn07XHJcbnV0aWwucGF1c2VSZWNvcmQgPSBmdW5jdGlvbiAoX2NhbGwpIHtcclxuXHR1dGlsLnJlY29yZGVyLm9uUGF1c2UocmVzID0+IHtcclxuXHRcdGNvbnNvbGUubG9nKCflvZXlsY/mmoLlgZwnKTtcclxuXHRcdF9jYWxsICYmIF9jYWxsKClcclxuXHR9KVxyXG5cclxuXHR1dGlsLnJlY29yZGVyLnBhdXNlKClcclxufTtcclxudXRpbC5yZXN1bWVSZWNvcmQgPSBmdW5jdGlvbiAoX2NhbGwpIHtcclxuXHR1dGlsLnJlY29yZGVyLm9uUmVzdW1lKHJlcyA9PiB7XHJcblx0XHRjb25zb2xlLmxvZygn5b2V5bGP5oGi5aSNJyk7XHJcblx0XHRfY2FsbCAmJiBfY2FsbCgpXHJcblx0fSlcclxuXHJcblx0dXRpbC5yZWNvcmRlci5yZXN1bWUoKVxyXG59O1xyXG51dGlsLnN0b3BSZWNvcmQgPSBmdW5jdGlvbiAoX2NhbGwpIHtcclxuXHRpZiAodXRpbC5yZWNvcmROYXR1cmVTdG9wKSB7XHJcblx0XHRfY2FsbCAmJiBfY2FsbCgpXHJcblx0XHRyZXR1cm47XHJcblx0fVxyXG5cdHV0aWwucmVjb3JkZXIub25TdG9wKHJlcyA9PiB7XHJcblx0XHRjb25zb2xlLmxvZygn5b2V5bGP5YGc5q2iJyk7XHJcblx0XHQvLyB1dGlsLnJlY29yZFBhdGggPSByZXMudmlkZW9QYXRoO1xyXG5cdFx0X2NhbGwgJiYgX2NhbGwocmVzKVxyXG5cdH0pXHJcblxyXG5cdHV0aWwucmVjb3JkZXIuc3RvcCgpXHJcbn07XHJcblxyXG5cclxubW9kdWxlLmV4cG9ydHMgPSB1dGlsIl19