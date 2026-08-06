let util = {}

let bannerIdTab = {
	addBanner: "503khkj54l5m1j6i0i"
};

util.m_banner = null
util.moregameBtn = null
util.vedioAd = null
util.recorder = null
util.recordNatureStop = false
let vedioIdTab = {
	addVideo: "i2nd08ki9p723pt2k4"
}
const baseurl = "https://ecwx-1257044218.cos.ap-chengdu.myqcloud.com/"
const shareImgUrl = baseurl + "bingoballshare.jpg"// "http://img5.imgtn.bdimg.com/it/u=2001547842,1349217893&fm=26&gp=0.jpg"
const shareTxts = [
	{ idx: 1, txt: "He took a shotgun and took me out with one clip..." },
	{ idx: 2, txt: "Boss, do you have a Gatling? The rat-tat-tat with blue flames kind" },
	{ idx: 3, txt: "Ate too much chicken, need a break" },
	{ idx: 4, txt: "The girls here are so bouncy, that's the one!" },
]
util._getShareObject = function (from, _callSuccess, _callFailed) {
	let title = "The hardest game ever. Everyone who plays says Spring Festival ticket grabbing is nothing compared to this!"
	let query = null
	let desc = null
	let obj = Tools.getRandomElement(shareTxts)
	if (obj) {
		desc = obj.txt
		query = "from=" + from + "&txt_id=" + title.idx
	}
	return {
		title: title,
		desc: desc,
		query: query,
		imageUrl: shareImgUrl,
		success() {
			console.log('Share successful');
			_callSuccess && _callSuccess()
		},
		fail(e) {
			console.log('Share failed');
			console.log(e)
			_callFailed && _callFailed()
		}
	}
}
util.shareFromHomePage = function (_callSuccess, _callFailed) {
	if (window.wx) {
		wx.shareAppMessage(util._getShareObject("home_page", _callSuccess, _callFailed))
	} else {
		_callSuccess && _callSuccess()
	}
}
util.shareRecord = function (path, _callSuccess, _callFailed) {
	if (window.tt) {
		// tt.shareAppMessage(util._getShareObject("home_page"))
		let title = "The hardest game ever. Everyone who plays says Spring Festival ticket grabbing is nothing compared to this!"
		let query = null
		let desc = null
		let obj = Tools.getRandomElement(shareTxts)
		if (obj) {
			desc = obj.txt
			query = "from=share" + "&txt_id=" + title.idx
		}
		tt.shareAppMessage({
			channel: 'video',
			title: title,
			desc: desc,
			imageUrl: shareImgUrl,//use game-related Baidu image
			templateId: '',
			query: query,
			extra: {
				videoPath: path, // use video path from screen recording
				videoTopics: ['PUBG Mobile Action', 'Mini Games'],
				createChallenge: true
			},
			success() {
				console.log('Video share successful');
				_callSuccess && _callSuccess()
			},
			fail(e) {
				console.log('Video share failed');
				console.log(e)
				_callFailed && _callFailed()
			}
		})


	}
}
util.addBanner = function (_id, _sy, _WinHeight, _call) {
	if (window.tt == null) {
		return
	}
	var phone = tt.getSystemInfoSync();
	var w = phone.screenWidth
	var h = phone.screenHeight;
	if (util.m_banner) {
		util.m_banner.destroy()
		console.log("m_banner is has create")
	} else {
		console.log("m_banner is has not create")
	}
	let bannerAd = tt.createBannerAd({
		adUnitId: bannerIdTab[_id],
		style: _sy
	});
	util.m_banner = bannerAd
	bannerAd.onLoad(() => {
		console.log("bannerAd loaded successfully")
		util.m_banner.show().then(() => {
			console.log("Ad displayed successfully");
		})
	});
	// Triggered on resize
	// Note: If resizing again in the callback, make sure not to cause an infinite loop!!!
	bannerAd.onResize(size => {
		// console.log("Reset");
		// console.log(size.width, size.height);
		if (size.width == 0) return;
		if (size.height == 0) return;

		// If the initially set banner width exceeds system limits, it can be adjusted here
		if (200 != size.width) {
			bannerAd.style.top = h - (size.height);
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

}
util.removeBanner = function () {
	if (window.tt == null) {
		return
	}
	if (util.m_banner) {
		util.m_banner.hide()
		console.log("removeBanner")
	}
}
//Not used
util.addMoreGameBtn = function (_url) {
	if (window.tt) {
		var phone = tt.getSystemInfoSync();
		var w = phone.screenWidth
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
			appLaunchOptions: [
				{
					appId: "ttXXXXXX",
					query: "foo=bar&baz=qux",
					extraData: {}
				}
				// {...}
			],
			onNavigateToMiniGame(res) {
				console.log("Navigate to other mini-game", res);
			}
		});
		console.log(util.moregameBtn)
		// Tools.scaleUpAndDowm(util.moregameBtn.node)
		// btn.onTap(() => {
		// 	console.log("Click more games");
		// });
	}
}
util.closeMoreGameBtn = function () {
	util.moregameBtn.destroy()
}
util.addVideo = function (_id, _callSuccess, _callFailed) {
	if (window.tt == null) {
		return
	}

	util.vedioAd = tt.createRewardedVideoAd({
		adUnitId: vedioIdTab[_id]
	});

	try {
		if (util.vedioAd.errorFunc) {
			console.log("error turned off")
			util.vedioAd.offError(util.vedioAd.errorFunc);
		}
		if (util.vedioAd.closeFunc) {
			console.log("close turned off")
			util.vedioAd.offClose(util.vedioAd.closeFunc);
		}
	} catch (e) {
		console.warn("--------------videoAd offClose or offError error:");
		console.error(e);
	}

	util.vedioAd.errorFunc = function (err) {
		console.log(err)
		if (err.errCode == 1004) {
			_callSuccess && _callSuccess("No videos available to watch");
		} else {
			_callSuccess && _callSuccess("Video server error");
		}
	};
	util.vedioAd.onError(util.vedioAd.errorFunc);
	util.vedioAd.closeFunc = function (res) {
		console.log("closeFunc executed")
		if (res && res.isEnded || res === undefined) {
			// util.vedioAd.offLoad()
			console.log("Playback finished")
			_callSuccess && _callSuccess();
		} else {
			console.log('Exited mid-playback')
			_callFailed && _callFailed()
		}
	};
	util.vedioAd.onClose(util.vedioAd.closeFunc);


	util.vedioAd.show().catch(() => {
		// Retry on failure
		util.vedioAd.load()
			.then(() => util.vedioAd.show())
			.catch(err => {
				console.log('Rewarded video or ad display failed')
			})
	});

}
util.startRecord = function (_call, _onNatureClose) {
	if (window.tt == null) {
		return
	}
	util.recorder = tt.getGameRecorderManager();
	util.recorder.onStart(res => {
		console.log('Screen recording started');
		util.recordNatureStop = false
		_call && _call()
	})
	util.recorder.onStop(res => {
		console.log('Screen recording stopped naturally');
		util.recordNatureStop = true
		_onNatureClose && _onNatureClose(res)
	})
	util.recorder.onError(res => {
		console.log('Screen recording error');
	})
	util.recorder.start({
		duration: 1200,
	})
};
util.pauseRecord = function (_call) {
	util.recorder.onPause(res => {
		console.log('Screen recording paused');
		_call && _call()
	})

	util.recorder.pause()
};
util.resumeRecord = function (_call) {
	util.recorder.onResume(res => {
		console.log('Screen recording resumed');
		_call && _call()
	})

	util.recorder.resume()
};
util.stopRecord = function (_call) {
	if (util.recordNatureStop) {
		_call && _call()
		return;
	}
	util.recorder.onStop(res => {
		console.log('Screen recording stopped');
		// util.recordPath = res.videoPath;
		_call && _call(res)
	})

	util.recorder.stop()
};


module.exports = util