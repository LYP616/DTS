
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/manager/GoogleLoginManager.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'e490d70cedKdYERV/aVdmQT', 'GoogleLoginManager');
// scripts/manager/GoogleLoginManager.js

"use strict";

/**
 * Google登录管理器
 * 处理Google Sign-In流程
 * 支持Web和Android平台
 */
cc.Class({
  name: "GoogleLoginManager",
  properties: {
    clientId: {
      "default": '',
      visible: false
    },
    isWebPlatform: false
  },
  ctor: function ctor() {
    // 从配置文件加载Google Client ID
    this.clientId = '932357160387-ljqb3cdker0d3fb1p7g02dlidia2dnvp.apps.googleusercontent.com';
    // 检测平台：Cocos Creator 模拟器/原生环境使用 cc.sys.isNative
    this.isWebPlatform = cc.sys.isBrowser;
  },
  /**
   * 设置Google Client ID
   */
  setClientId: function setClientId(clientId) {
    this.clientId = clientId;
  },
  /**
   * 初始化Google Sign-In
   * Web平台加载Google Sign-In API，原生平台使用模拟登录
   */
  init: function init(callback) {
    if (this.isWebPlatform) {
      // Web平台：加载Google Sign-In API
      if (typeof google === 'undefined') {
        var script = document.createElement('script');
        script.src = 'https://accounts.google.com/gsi/client';
        script.async = true;
        script.defer = true;
        script.onload = function () {
          console.log('Google Sign-In API loaded');
          if (callback) callback(true);
        };
        script.onerror = function () {
          console.error('Failed to load Google Sign-In API');
          if (callback) callback(false);
        };
        document.head.appendChild(script);
      } else {
        if (callback) callback(true);
      }
    } else {
      // 原生平台（Android/模拟器）：使用模拟登录
      console.log('Native platform detected, using mock login');
      if (callback) callback(true);
    }
  },
  /**
   * 执行Google登录
   * Web平台使用Google Sign-In，原生平台使用模拟登录
   */
  signIn: function signIn(onSuccess, onError) {
    if (this.isWebPlatform) {
      // Web平台登录
      this.webSignIn(onSuccess, onError);
    } else {
      // 原生平台模拟登录
      this.mockSignIn(onSuccess, onError);
    }
  },
  /**
   * Web平台Google登录
   */
  webSignIn: function webSignIn(onSuccess, onError) {
    var _this = this;
    if (typeof google === 'undefined') {
      console.error('Google Sign-In API not loaded');
      if (onError) onError('Google Sign-In API not loaded');
      return;
    }
    google.accounts.id.initialize({
      client_id: this.clientId,
      callback: function callback(response) {
        _this.handleCredentialResponse(response, onSuccess, onError);
      }
    });
    google.accounts.id.prompt();
  },
  /**
   * 原生平台模拟登录（用于测试）
   * 实际Android发布时需要集成Google Sign-In原生SDK
   */
  mockSignIn: function mockSignIn(onSuccess, onError) {
    console.log('Mock Google login for native platform');

    // 模拟用户数据
    var mockUser = {
      id: 'mock_user_001',
      email: 'test@example.com',
      name: 'TestPlayer',
      picture: ''
    };

    // 创建模拟JWT
    var mockIdToken = this.createMockJwt(mockUser);
    if (onSuccess) {
      onSuccess({
        idToken: mockIdToken,
        userInfo: mockUser,
        isMock: true
      });
    }
  },
  /**
   * 创建模拟JWT（仅用于测试）
   */
  createMockJwt: function createMockJwt(user) {
    var header = btoa(JSON.stringify({
      alg: 'none',
      typ: 'JWT'
    }));
    var payload = btoa(JSON.stringify({
      sub: user.id,
      email: user.email,
      name: user.name,
      picture: user.picture
    }));
    var signature = btoa('mock_signature');
    return header + "." + payload + "." + signature;
  },
  /**
   * 显示Google登录按钮（仅Web平台）
   */
  showLoginButton: function showLoginButton(container, onSuccess, onError) {
    var _this2 = this;
    if (!this.isWebPlatform) {
      console.log('Login button not available on native platform, use signIn() instead');
      return;
    }
    if (typeof google === 'undefined') {
      console.error('Google Sign-In API not loaded');
      if (onError) onError('Google Sign-In API not loaded');
      return;
    }
    google.accounts.id.renderButton(container, {
      theme: 'filled_blue',
      size: 'large',
      type: 'standard',
      text: 'signin_with',
      shape: 'rectangular',
      logo_alignment: 'left',
      width: 200
    });
    google.accounts.id.initialize({
      client_id: this.clientId,
      callback: function callback(response) {
        _this2.handleCredentialResponse(response, onSuccess, onError);
      }
    });
  },
  /**
   * 处理Google登录响应
   */
  handleCredentialResponse: function handleCredentialResponse(response, onSuccess, onError) {
    console.log('Google login response:', response);
    if (response.credential) {
      var userInfo = this.decodeJwt(response.credential);
      console.log('User info:', userInfo);
      if (onSuccess) {
        onSuccess({
          idToken: response.credential,
          userInfo: userInfo
        });
      }
    } else {
      console.error('Google login failed: no credential');
      if (onError) onError('Google login failed');
    }
  },
  /**
   * 解码JWT token
   */
  decodeJwt: function decodeJwt(token) {
    try {
      var parts = token.split('.');
      if (parts.length !== 3) return null;
      var payload = parts[1];
      var decoded = atob(payload);
      return JSON.parse(decoded);
    } catch (e) {
      console.error('Failed to decode JWT:', e);
      return null;
    }
  },
  /**
   * 检查用户是否已登录
   */
  isSignedIn: function isSignedIn() {
    return GameApp.httpManager && GameApp.httpManager.isLoggedIn();
  },
  /**
   * 登出
   */
  signOut: function signOut() {
    if (this.isWebPlatform && typeof google !== 'undefined') {
      google.accounts.id.disableAutoSelect();
    }
    if (GameApp.httpManager) {
      GameApp.httpManager.logout();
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbWFuYWdlclxcR29vZ2xlTG9naW5NYW5hZ2VyLmpzIl0sIm5hbWVzIjpbImNjIiwiQ2xhc3MiLCJuYW1lIiwicHJvcGVydGllcyIsImNsaWVudElkIiwidmlzaWJsZSIsImlzV2ViUGxhdGZvcm0iLCJjdG9yIiwic3lzIiwiaXNCcm93c2VyIiwic2V0Q2xpZW50SWQiLCJpbml0IiwiY2FsbGJhY2siLCJnb29nbGUiLCJzY3JpcHQiLCJkb2N1bWVudCIsImNyZWF0ZUVsZW1lbnQiLCJzcmMiLCJhc3luYyIsImRlZmVyIiwib25sb2FkIiwiY29uc29sZSIsImxvZyIsIm9uZXJyb3IiLCJlcnJvciIsImhlYWQiLCJhcHBlbmRDaGlsZCIsInNpZ25JbiIsIm9uU3VjY2VzcyIsIm9uRXJyb3IiLCJ3ZWJTaWduSW4iLCJtb2NrU2lnbkluIiwiX3RoaXMiLCJhY2NvdW50cyIsImlkIiwiaW5pdGlhbGl6ZSIsImNsaWVudF9pZCIsInJlc3BvbnNlIiwiaGFuZGxlQ3JlZGVudGlhbFJlc3BvbnNlIiwicHJvbXB0IiwibW9ja1VzZXIiLCJlbWFpbCIsInBpY3R1cmUiLCJtb2NrSWRUb2tlbiIsImNyZWF0ZU1vY2tKd3QiLCJpZFRva2VuIiwidXNlckluZm8iLCJpc01vY2siLCJ1c2VyIiwiaGVhZGVyIiwiYnRvYSIsIkpTT04iLCJzdHJpbmdpZnkiLCJhbGciLCJ0eXAiLCJwYXlsb2FkIiwic3ViIiwic2lnbmF0dXJlIiwic2hvd0xvZ2luQnV0dG9uIiwiY29udGFpbmVyIiwiX3RoaXMyIiwicmVuZGVyQnV0dG9uIiwidGhlbWUiLCJzaXplIiwidHlwZSIsInRleHQiLCJzaGFwZSIsImxvZ29fYWxpZ25tZW50Iiwid2lkdGgiLCJjcmVkZW50aWFsIiwiZGVjb2RlSnd0IiwidG9rZW4iLCJwYXJ0cyIsInNwbGl0IiwibGVuZ3RoIiwiZGVjb2RlZCIsImF0b2IiLCJwYXJzZSIsImUiLCJpc1NpZ25lZEluIiwiR2FtZUFwcCIsImh0dHBNYW5hZ2VyIiwiaXNMb2dnZWRJbiIsInNpZ25PdXQiLCJkaXNhYmxlQXV0b1NlbGVjdCIsImxvZ291dCJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0FBLEVBQUUsQ0FBQ0MsS0FBSyxDQUFDO0VBQ0xDLElBQUksRUFBRSxvQkFBb0I7RUFFMUJDLFVBQVUsRUFBRTtJQUNSQyxRQUFRLEVBQUU7TUFDTixXQUFTLEVBQUU7TUFDWEMsT0FBTyxFQUFFO0lBQ2IsQ0FBQztJQUNEQyxhQUFhLEVBQUU7RUFDbkIsQ0FBQztFQUVEQyxJQUFJLFdBQUFBLEtBQUEsRUFBRztJQUNIO0lBQ0EsSUFBSSxDQUFDSCxRQUFRLEdBQUcsMEVBQTBFO0lBQzFGO0lBQ0EsSUFBSSxDQUFDRSxhQUFhLEdBQUdOLEVBQUUsQ0FBQ1EsR0FBRyxDQUFDQyxTQUFTO0VBQ3pDLENBQUM7RUFFRDtBQUNKO0FBQ0E7RUFDSUMsV0FBVyxXQUFBQSxZQUFDTixRQUFRLEVBQUU7SUFDbEIsSUFBSSxDQUFDQSxRQUFRLEdBQUdBLFFBQVE7RUFDNUIsQ0FBQztFQUVEO0FBQ0o7QUFDQTtBQUNBO0VBQ0lPLElBQUksV0FBQUEsS0FBQ0MsUUFBUSxFQUFFO0lBQ1gsSUFBSSxJQUFJLENBQUNOLGFBQWEsRUFBRTtNQUNwQjtNQUNBLElBQUksT0FBT08sTUFBTSxLQUFLLFdBQVcsRUFBRTtRQUMvQixJQUFNQyxNQUFNLEdBQUdDLFFBQVEsQ0FBQ0MsYUFBYSxDQUFDLFFBQVEsQ0FBQztRQUMvQ0YsTUFBTSxDQUFDRyxHQUFHLEdBQUcsd0NBQXdDO1FBQ3JESCxNQUFNLENBQUNJLEtBQUssR0FBRyxJQUFJO1FBQ25CSixNQUFNLENBQUNLLEtBQUssR0FBRyxJQUFJO1FBQ25CTCxNQUFNLENBQUNNLE1BQU0sR0FBRyxZQUFNO1VBQ2xCQyxPQUFPLENBQUNDLEdBQUcsQ0FBQywyQkFBMkIsQ0FBQztVQUN4QyxJQUFJVixRQUFRLEVBQUVBLFFBQVEsQ0FBQyxJQUFJLENBQUM7UUFDaEMsQ0FBQztRQUNERSxNQUFNLENBQUNTLE9BQU8sR0FBRyxZQUFNO1VBQ25CRixPQUFPLENBQUNHLEtBQUssQ0FBQyxtQ0FBbUMsQ0FBQztVQUNsRCxJQUFJWixRQUFRLEVBQUVBLFFBQVEsQ0FBQyxLQUFLLENBQUM7UUFDakMsQ0FBQztRQUNERyxRQUFRLENBQUNVLElBQUksQ0FBQ0MsV0FBVyxDQUFDWixNQUFNLENBQUM7TUFDckMsQ0FBQyxNQUFNO1FBQ0gsSUFBSUYsUUFBUSxFQUFFQSxRQUFRLENBQUMsSUFBSSxDQUFDO01BQ2hDO0lBQ0osQ0FBQyxNQUFNO01BQ0g7TUFDQVMsT0FBTyxDQUFDQyxHQUFHLENBQUMsNENBQTRDLENBQUM7TUFDekQsSUFBSVYsUUFBUSxFQUFFQSxRQUFRLENBQUMsSUFBSSxDQUFDO0lBQ2hDO0VBQ0osQ0FBQztFQUVEO0FBQ0o7QUFDQTtBQUNBO0VBQ0llLE1BQU0sV0FBQUEsT0FBQ0MsU0FBUyxFQUFFQyxPQUFPLEVBQUU7SUFDdkIsSUFBSSxJQUFJLENBQUN2QixhQUFhLEVBQUU7TUFDcEI7TUFDQSxJQUFJLENBQUN3QixTQUFTLENBQUNGLFNBQVMsRUFBRUMsT0FBTyxDQUFDO0lBQ3RDLENBQUMsTUFBTTtNQUNIO01BQ0EsSUFBSSxDQUFDRSxVQUFVLENBQUNILFNBQVMsRUFBRUMsT0FBTyxDQUFDO0lBQ3ZDO0VBQ0osQ0FBQztFQUVEO0FBQ0o7QUFDQTtFQUNJQyxTQUFTLFdBQUFBLFVBQUNGLFNBQVMsRUFBRUMsT0FBTyxFQUFFO0lBQUEsSUFBQUcsS0FBQTtJQUMxQixJQUFJLE9BQU9uQixNQUFNLEtBQUssV0FBVyxFQUFFO01BQy9CUSxPQUFPLENBQUNHLEtBQUssQ0FBQywrQkFBK0IsQ0FBQztNQUM5QyxJQUFJSyxPQUFPLEVBQUVBLE9BQU8sQ0FBQywrQkFBK0IsQ0FBQztNQUNyRDtJQUNKO0lBRUFoQixNQUFNLENBQUNvQixRQUFRLENBQUNDLEVBQUUsQ0FBQ0MsVUFBVSxDQUFDO01BQzFCQyxTQUFTLEVBQUUsSUFBSSxDQUFDaEMsUUFBUTtNQUN4QlEsUUFBUSxFQUFFLFNBQUFBLFNBQUN5QixRQUFRLEVBQUs7UUFDcEJMLEtBQUksQ0FBQ00sd0JBQXdCLENBQUNELFFBQVEsRUFBRVQsU0FBUyxFQUFFQyxPQUFPLENBQUM7TUFDL0Q7SUFDSixDQUFDLENBQUM7SUFFRmhCLE1BQU0sQ0FBQ29CLFFBQVEsQ0FBQ0MsRUFBRSxDQUFDSyxNQUFNLEVBQUU7RUFDL0IsQ0FBQztFQUVEO0FBQ0o7QUFDQTtBQUNBO0VBQ0lSLFVBQVUsV0FBQUEsV0FBQ0gsU0FBUyxFQUFFQyxPQUFPLEVBQUU7SUFDM0JSLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLHVDQUF1QyxDQUFDOztJQUVwRDtJQUNBLElBQU1rQixRQUFRLEdBQUc7TUFDYk4sRUFBRSxFQUFFLGVBQWU7TUFDbkJPLEtBQUssRUFBRSxrQkFBa0I7TUFDekJ2QyxJQUFJLEVBQUUsWUFBWTtNQUNsQndDLE9BQU8sRUFBRTtJQUNiLENBQUM7O0lBRUQ7SUFDQSxJQUFNQyxXQUFXLEdBQUcsSUFBSSxDQUFDQyxhQUFhLENBQUNKLFFBQVEsQ0FBQztJQUVoRCxJQUFJWixTQUFTLEVBQUU7TUFDWEEsU0FBUyxDQUFDO1FBQ05pQixPQUFPLEVBQUVGLFdBQVc7UUFDcEJHLFFBQVEsRUFBRU4sUUFBUTtRQUNsQk8sTUFBTSxFQUFFO01BQ1osQ0FBQyxDQUFDO0lBQ047RUFDSixDQUFDO0VBRUQ7QUFDSjtBQUNBO0VBQ0lILGFBQWEsV0FBQUEsY0FBQ0ksSUFBSSxFQUFFO0lBQ2hCLElBQU1DLE1BQU0sR0FBR0MsSUFBSSxDQUFDQyxJQUFJLENBQUNDLFNBQVMsQ0FBQztNQUFFQyxHQUFHLEVBQUUsTUFBTTtNQUFFQyxHQUFHLEVBQUU7SUFBTSxDQUFDLENBQUMsQ0FBQztJQUNoRSxJQUFNQyxPQUFPLEdBQUdMLElBQUksQ0FBQ0MsSUFBSSxDQUFDQyxTQUFTLENBQUM7TUFDaENJLEdBQUcsRUFBRVIsSUFBSSxDQUFDZCxFQUFFO01BQ1pPLEtBQUssRUFBRU8sSUFBSSxDQUFDUCxLQUFLO01BQ2pCdkMsSUFBSSxFQUFFOEMsSUFBSSxDQUFDOUMsSUFBSTtNQUNmd0MsT0FBTyxFQUFFTSxJQUFJLENBQUNOO0lBQ2xCLENBQUMsQ0FBQyxDQUFDO0lBQ0gsSUFBTWUsU0FBUyxHQUFHUCxJQUFJLENBQUMsZ0JBQWdCLENBQUM7SUFDeEMsT0FBVUQsTUFBTSxTQUFJTSxPQUFPLFNBQUlFLFNBQVM7RUFDNUMsQ0FBQztFQUVEO0FBQ0o7QUFDQTtFQUNJQyxlQUFlLFdBQUFBLGdCQUFDQyxTQUFTLEVBQUUvQixTQUFTLEVBQUVDLE9BQU8sRUFBRTtJQUFBLElBQUErQixNQUFBO0lBQzNDLElBQUksQ0FBQyxJQUFJLENBQUN0RCxhQUFhLEVBQUU7TUFDckJlLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLHFFQUFxRSxDQUFDO01BQ2xGO0lBQ0o7SUFFQSxJQUFJLE9BQU9ULE1BQU0sS0FBSyxXQUFXLEVBQUU7TUFDL0JRLE9BQU8sQ0FBQ0csS0FBSyxDQUFDLCtCQUErQixDQUFDO01BQzlDLElBQUlLLE9BQU8sRUFBRUEsT0FBTyxDQUFDLCtCQUErQixDQUFDO01BQ3JEO0lBQ0o7SUFFQWhCLE1BQU0sQ0FBQ29CLFFBQVEsQ0FBQ0MsRUFBRSxDQUFDMkIsWUFBWSxDQUFDRixTQUFTLEVBQUU7TUFDdkNHLEtBQUssRUFBRSxhQUFhO01BQ3BCQyxJQUFJLEVBQUUsT0FBTztNQUNiQyxJQUFJLEVBQUUsVUFBVTtNQUNoQkMsSUFBSSxFQUFFLGFBQWE7TUFDbkJDLEtBQUssRUFBRSxhQUFhO01BQ3BCQyxjQUFjLEVBQUUsTUFBTTtNQUN0QkMsS0FBSyxFQUFFO0lBQ1gsQ0FBQyxDQUFDO0lBRUZ2RCxNQUFNLENBQUNvQixRQUFRLENBQUNDLEVBQUUsQ0FBQ0MsVUFBVSxDQUFDO01BQzFCQyxTQUFTLEVBQUUsSUFBSSxDQUFDaEMsUUFBUTtNQUN4QlEsUUFBUSxFQUFFLFNBQUFBLFNBQUN5QixRQUFRLEVBQUs7UUFDcEJ1QixNQUFJLENBQUN0Qix3QkFBd0IsQ0FBQ0QsUUFBUSxFQUFFVCxTQUFTLEVBQUVDLE9BQU8sQ0FBQztNQUMvRDtJQUNKLENBQUMsQ0FBQztFQUNOLENBQUM7RUFFRDtBQUNKO0FBQ0E7RUFDSVMsd0JBQXdCLFdBQUFBLHlCQUFDRCxRQUFRLEVBQUVULFNBQVMsRUFBRUMsT0FBTyxFQUFFO0lBQ25EUixPQUFPLENBQUNDLEdBQUcsQ0FBQyx3QkFBd0IsRUFBRWUsUUFBUSxDQUFDO0lBRS9DLElBQUlBLFFBQVEsQ0FBQ2dDLFVBQVUsRUFBRTtNQUNyQixJQUFNdkIsUUFBUSxHQUFHLElBQUksQ0FBQ3dCLFNBQVMsQ0FBQ2pDLFFBQVEsQ0FBQ2dDLFVBQVUsQ0FBQztNQUNwRGhELE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLFlBQVksRUFBRXdCLFFBQVEsQ0FBQztNQUVuQyxJQUFJbEIsU0FBUyxFQUFFO1FBQ1hBLFNBQVMsQ0FBQztVQUNOaUIsT0FBTyxFQUFFUixRQUFRLENBQUNnQyxVQUFVO1VBQzVCdkIsUUFBUSxFQUFFQTtRQUNkLENBQUMsQ0FBQztNQUNOO0lBQ0osQ0FBQyxNQUFNO01BQ0h6QixPQUFPLENBQUNHLEtBQUssQ0FBQyxvQ0FBb0MsQ0FBQztNQUNuRCxJQUFJSyxPQUFPLEVBQUVBLE9BQU8sQ0FBQyxxQkFBcUIsQ0FBQztJQUMvQztFQUNKLENBQUM7RUFFRDtBQUNKO0FBQ0E7RUFDSXlDLFNBQVMsV0FBQUEsVUFBQ0MsS0FBSyxFQUFFO0lBQ2IsSUFBSTtNQUNBLElBQU1DLEtBQUssR0FBR0QsS0FBSyxDQUFDRSxLQUFLLENBQUMsR0FBRyxDQUFDO01BQzlCLElBQUlELEtBQUssQ0FBQ0UsTUFBTSxLQUFLLENBQUMsRUFBRSxPQUFPLElBQUk7TUFFbkMsSUFBTW5CLE9BQU8sR0FBR2lCLEtBQUssQ0FBQyxDQUFDLENBQUM7TUFDeEIsSUFBTUcsT0FBTyxHQUFHQyxJQUFJLENBQUNyQixPQUFPLENBQUM7TUFDN0IsT0FBT0osSUFBSSxDQUFDMEIsS0FBSyxDQUFDRixPQUFPLENBQUM7SUFDOUIsQ0FBQyxDQUFDLE9BQU9HLENBQUMsRUFBRTtNQUNSekQsT0FBTyxDQUFDRyxLQUFLLENBQUMsdUJBQXVCLEVBQUVzRCxDQUFDLENBQUM7TUFDekMsT0FBTyxJQUFJO0lBQ2Y7RUFDSixDQUFDO0VBRUQ7QUFDSjtBQUNBO0VBQ0lDLFVBQVUsV0FBQUEsV0FBQSxFQUFHO0lBQ1QsT0FBT0MsT0FBTyxDQUFDQyxXQUFXLElBQUlELE9BQU8sQ0FBQ0MsV0FBVyxDQUFDQyxVQUFVLEVBQUU7RUFDbEUsQ0FBQztFQUVEO0FBQ0o7QUFDQTtFQUNJQyxPQUFPLFdBQUFBLFFBQUEsRUFBRztJQUNOLElBQUksSUFBSSxDQUFDN0UsYUFBYSxJQUFJLE9BQU9PLE1BQU0sS0FBSyxXQUFXLEVBQUU7TUFDckRBLE1BQU0sQ0FBQ29CLFFBQVEsQ0FBQ0MsRUFBRSxDQUFDa0QsaUJBQWlCLEVBQUU7SUFDMUM7SUFDQSxJQUFJSixPQUFPLENBQUNDLFdBQVcsRUFBRTtNQUNyQkQsT0FBTyxDQUFDQyxXQUFXLENBQUNJLE1BQU0sRUFBRTtJQUNoQztFQUNKO0FBQ0osQ0FBQyxDQUFDIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyIvKipcclxuICogR29vZ2xl55m75b2V566h55CG5ZmoXHJcbiAqIOWkhOeQhkdvb2dsZSBTaWduLUlu5rWB56iLXHJcbiAqIOaUr+aMgVdlYuWSjEFuZHJvaWTlubPlj7BcclxuICovXHJcbmNjLkNsYXNzKHtcclxuICAgIG5hbWU6IFwiR29vZ2xlTG9naW5NYW5hZ2VyXCIsXHJcblxyXG4gICAgcHJvcGVydGllczoge1xyXG4gICAgICAgIGNsaWVudElkOiB7XHJcbiAgICAgICAgICAgIGRlZmF1bHQ6ICcnLFxyXG4gICAgICAgICAgICB2aXNpYmxlOiBmYWxzZVxyXG4gICAgICAgIH0sXHJcbiAgICAgICAgaXNXZWJQbGF0Zm9ybTogZmFsc2UsXHJcbiAgICB9LFxyXG5cclxuICAgIGN0b3IoKSB7XHJcbiAgICAgICAgLy8g5LuO6YWN572u5paH5Lu25Yqg6L29R29vZ2xlIENsaWVudCBJRFxyXG4gICAgICAgIHRoaXMuY2xpZW50SWQgPSAnOTMyMzU3MTYwMzg3LWxqcWIzY2RrZXIwZDNmYjFwN2cwMmRsaWRpYTJkbnZwLmFwcHMuZ29vZ2xldXNlcmNvbnRlbnQuY29tJztcclxuICAgICAgICAvLyDmo4DmtYvlubPlj7DvvJpDb2NvcyBDcmVhdG9yIOaooeaLn+WZqC/ljp/nlJ/njq/looPkvb/nlKggY2Muc3lzLmlzTmF0aXZlXHJcbiAgICAgICAgdGhpcy5pc1dlYlBsYXRmb3JtID0gY2Muc3lzLmlzQnJvd3NlcjtcclxuICAgIH0sXHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDorr7nva5Hb29nbGUgQ2xpZW50IElEXHJcbiAgICAgKi9cclxuICAgIHNldENsaWVudElkKGNsaWVudElkKSB7XHJcbiAgICAgICAgdGhpcy5jbGllbnRJZCA9IGNsaWVudElkO1xyXG4gICAgfSxcclxuXHJcbiAgICAvKipcclxuICAgICAqIOWIneWni+WMlkdvb2dsZSBTaWduLUluXHJcbiAgICAgKiBXZWLlubPlj7DliqDovb1Hb29nbGUgU2lnbi1JbiBBUEnvvIzljp/nlJ/lubPlj7Dkvb/nlKjmqKHmi5/nmbvlvZVcclxuICAgICAqL1xyXG4gICAgaW5pdChjYWxsYmFjaykge1xyXG4gICAgICAgIGlmICh0aGlzLmlzV2ViUGxhdGZvcm0pIHtcclxuICAgICAgICAgICAgLy8gV2Vi5bmz5Y+w77ya5Yqg6L29R29vZ2xlIFNpZ24tSW4gQVBJXHJcbiAgICAgICAgICAgIGlmICh0eXBlb2YgZ29vZ2xlID09PSAndW5kZWZpbmVkJykge1xyXG4gICAgICAgICAgICAgICAgY29uc3Qgc2NyaXB0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc2NyaXB0Jyk7XHJcbiAgICAgICAgICAgICAgICBzY3JpcHQuc3JjID0gJ2h0dHBzOi8vYWNjb3VudHMuZ29vZ2xlLmNvbS9nc2kvY2xpZW50JztcclxuICAgICAgICAgICAgICAgIHNjcmlwdC5hc3luYyA9IHRydWU7XHJcbiAgICAgICAgICAgICAgICBzY3JpcHQuZGVmZXIgPSB0cnVlO1xyXG4gICAgICAgICAgICAgICAgc2NyaXB0Lm9ubG9hZCA9ICgpID0+IHtcclxuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLmxvZygnR29vZ2xlIFNpZ24tSW4gQVBJIGxvYWRlZCcpO1xyXG4gICAgICAgICAgICAgICAgICAgIGlmIChjYWxsYmFjaykgY2FsbGJhY2sodHJ1ZSk7XHJcbiAgICAgICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICAgICAgc2NyaXB0Lm9uZXJyb3IgPSAoKSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5lcnJvcignRmFpbGVkIHRvIGxvYWQgR29vZ2xlIFNpZ24tSW4gQVBJJyk7XHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKGNhbGxiYWNrKSBjYWxsYmFjayhmYWxzZSk7XHJcbiAgICAgICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICAgICAgZG9jdW1lbnQuaGVhZC5hcHBlbmRDaGlsZChzY3JpcHQpO1xyXG4gICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgaWYgKGNhbGxiYWNrKSBjYWxsYmFjayh0cnVlKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIC8vIOWOn+eUn+W5s+WPsO+8iEFuZHJvaWQv5qih5ouf5Zmo77yJ77ya5L2/55So5qih5ouf55m75b2VXHJcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKCdOYXRpdmUgcGxhdGZvcm0gZGV0ZWN0ZWQsIHVzaW5nIG1vY2sgbG9naW4nKTtcclxuICAgICAgICAgICAgaWYgKGNhbGxiYWNrKSBjYWxsYmFjayh0cnVlKTtcclxuICAgICAgICB9XHJcbiAgICB9LFxyXG5cclxuICAgIC8qKlxyXG4gICAgICog5omn6KGMR29vZ2xl55m75b2VXHJcbiAgICAgKiBXZWLlubPlj7Dkvb/nlKhHb29nbGUgU2lnbi1Jbu+8jOWOn+eUn+W5s+WPsOS9v+eUqOaooeaLn+eZu+W9lVxyXG4gICAgICovXHJcbiAgICBzaWduSW4ob25TdWNjZXNzLCBvbkVycm9yKSB7XHJcbiAgICAgICAgaWYgKHRoaXMuaXNXZWJQbGF0Zm9ybSkge1xyXG4gICAgICAgICAgICAvLyBXZWLlubPlj7DnmbvlvZVcclxuICAgICAgICAgICAgdGhpcy53ZWJTaWduSW4ob25TdWNjZXNzLCBvbkVycm9yKTtcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAvLyDljp/nlJ/lubPlj7DmqKHmi5/nmbvlvZVcclxuICAgICAgICAgICAgdGhpcy5tb2NrU2lnbkluKG9uU3VjY2Vzcywgb25FcnJvcik7XHJcbiAgICAgICAgfVxyXG4gICAgfSxcclxuXHJcbiAgICAvKipcclxuICAgICAqIFdlYuW5s+WPsEdvb2dsZeeZu+W9lVxyXG4gICAgICovXHJcbiAgICB3ZWJTaWduSW4ob25TdWNjZXNzLCBvbkVycm9yKSB7XHJcbiAgICAgICAgaWYgKHR5cGVvZiBnb29nbGUgPT09ICd1bmRlZmluZWQnKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ0dvb2dsZSBTaWduLUluIEFQSSBub3QgbG9hZGVkJyk7XHJcbiAgICAgICAgICAgIGlmIChvbkVycm9yKSBvbkVycm9yKCdHb29nbGUgU2lnbi1JbiBBUEkgbm90IGxvYWRlZCcpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBnb29nbGUuYWNjb3VudHMuaWQuaW5pdGlhbGl6ZSh7XHJcbiAgICAgICAgICAgIGNsaWVudF9pZDogdGhpcy5jbGllbnRJZCxcclxuICAgICAgICAgICAgY2FsbGJhY2s6IChyZXNwb25zZSkgPT4ge1xyXG4gICAgICAgICAgICAgICAgdGhpcy5oYW5kbGVDcmVkZW50aWFsUmVzcG9uc2UocmVzcG9uc2UsIG9uU3VjY2Vzcywgb25FcnJvcik7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9KTtcclxuXHJcbiAgICAgICAgZ29vZ2xlLmFjY291bnRzLmlkLnByb21wdCgpO1xyXG4gICAgfSxcclxuXHJcbiAgICAvKipcclxuICAgICAqIOWOn+eUn+W5s+WPsOaooeaLn+eZu+W9le+8iOeUqOS6jua1i+ivle+8iVxyXG4gICAgICog5a6e6ZmFQW5kcm9pZOWPkeW4g+aXtumcgOimgembhuaIkEdvb2dsZSBTaWduLUlu5Y6f55SfU0RLXHJcbiAgICAgKi9cclxuICAgIG1vY2tTaWduSW4ob25TdWNjZXNzLCBvbkVycm9yKSB7XHJcbiAgICAgICAgY29uc29sZS5sb2coJ01vY2sgR29vZ2xlIGxvZ2luIGZvciBuYXRpdmUgcGxhdGZvcm0nKTtcclxuICAgICAgICBcclxuICAgICAgICAvLyDmqKHmi5/nlKjmiLfmlbDmja5cclxuICAgICAgICBjb25zdCBtb2NrVXNlciA9IHtcclxuICAgICAgICAgICAgaWQ6ICdtb2NrX3VzZXJfMDAxJyxcclxuICAgICAgICAgICAgZW1haWw6ICd0ZXN0QGV4YW1wbGUuY29tJyxcclxuICAgICAgICAgICAgbmFtZTogJ1Rlc3RQbGF5ZXInLFxyXG4gICAgICAgICAgICBwaWN0dXJlOiAnJyxcclxuICAgICAgICB9O1xyXG5cclxuICAgICAgICAvLyDliJvlu7rmqKHmi59KV1RcclxuICAgICAgICBjb25zdCBtb2NrSWRUb2tlbiA9IHRoaXMuY3JlYXRlTW9ja0p3dChtb2NrVXNlcik7XHJcblxyXG4gICAgICAgIGlmIChvblN1Y2Nlc3MpIHtcclxuICAgICAgICAgICAgb25TdWNjZXNzKHtcclxuICAgICAgICAgICAgICAgIGlkVG9rZW46IG1vY2tJZFRva2VuLFxyXG4gICAgICAgICAgICAgICAgdXNlckluZm86IG1vY2tVc2VyLFxyXG4gICAgICAgICAgICAgICAgaXNNb2NrOiB0cnVlXHJcbiAgICAgICAgICAgIH0pO1xyXG4gICAgICAgIH1cclxuICAgIH0sXHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDliJvlu7rmqKHmi59KV1TvvIjku4XnlKjkuo7mtYvor5XvvIlcclxuICAgICAqL1xyXG4gICAgY3JlYXRlTW9ja0p3dCh1c2VyKSB7XHJcbiAgICAgICAgY29uc3QgaGVhZGVyID0gYnRvYShKU09OLnN0cmluZ2lmeSh7IGFsZzogJ25vbmUnLCB0eXA6ICdKV1QnIH0pKTtcclxuICAgICAgICBjb25zdCBwYXlsb2FkID0gYnRvYShKU09OLnN0cmluZ2lmeSh7XHJcbiAgICAgICAgICAgIHN1YjogdXNlci5pZCxcclxuICAgICAgICAgICAgZW1haWw6IHVzZXIuZW1haWwsXHJcbiAgICAgICAgICAgIG5hbWU6IHVzZXIubmFtZSxcclxuICAgICAgICAgICAgcGljdHVyZTogdXNlci5waWN0dXJlLFxyXG4gICAgICAgIH0pKTtcclxuICAgICAgICBjb25zdCBzaWduYXR1cmUgPSBidG9hKCdtb2NrX3NpZ25hdHVyZScpO1xyXG4gICAgICAgIHJldHVybiBgJHtoZWFkZXJ9LiR7cGF5bG9hZH0uJHtzaWduYXR1cmV9YDtcclxuICAgIH0sXHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDmmL7npLpHb29nbGXnmbvlvZXmjInpkq7vvIjku4VXZWLlubPlj7DvvIlcclxuICAgICAqL1xyXG4gICAgc2hvd0xvZ2luQnV0dG9uKGNvbnRhaW5lciwgb25TdWNjZXNzLCBvbkVycm9yKSB7XHJcbiAgICAgICAgaWYgKCF0aGlzLmlzV2ViUGxhdGZvcm0pIHtcclxuICAgICAgICAgICAgY29uc29sZS5sb2coJ0xvZ2luIGJ1dHRvbiBub3QgYXZhaWxhYmxlIG9uIG5hdGl2ZSBwbGF0Zm9ybSwgdXNlIHNpZ25JbigpIGluc3RlYWQnKTtcclxuICAgICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHR5cGVvZiBnb29nbGUgPT09ICd1bmRlZmluZWQnKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ0dvb2dsZSBTaWduLUluIEFQSSBub3QgbG9hZGVkJyk7XHJcbiAgICAgICAgICAgIGlmIChvbkVycm9yKSBvbkVycm9yKCdHb29nbGUgU2lnbi1JbiBBUEkgbm90IGxvYWRlZCcpO1xyXG4gICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBnb29nbGUuYWNjb3VudHMuaWQucmVuZGVyQnV0dG9uKGNvbnRhaW5lciwge1xyXG4gICAgICAgICAgICB0aGVtZTogJ2ZpbGxlZF9ibHVlJyxcclxuICAgICAgICAgICAgc2l6ZTogJ2xhcmdlJyxcclxuICAgICAgICAgICAgdHlwZTogJ3N0YW5kYXJkJyxcclxuICAgICAgICAgICAgdGV4dDogJ3NpZ25pbl93aXRoJyxcclxuICAgICAgICAgICAgc2hhcGU6ICdyZWN0YW5ndWxhcicsXHJcbiAgICAgICAgICAgIGxvZ29fYWxpZ25tZW50OiAnbGVmdCcsXHJcbiAgICAgICAgICAgIHdpZHRoOiAyMDBcclxuICAgICAgICB9KTtcclxuXHJcbiAgICAgICAgZ29vZ2xlLmFjY291bnRzLmlkLmluaXRpYWxpemUoe1xyXG4gICAgICAgICAgICBjbGllbnRfaWQ6IHRoaXMuY2xpZW50SWQsXHJcbiAgICAgICAgICAgIGNhbGxiYWNrOiAocmVzcG9uc2UpID0+IHtcclxuICAgICAgICAgICAgICAgIHRoaXMuaGFuZGxlQ3JlZGVudGlhbFJlc3BvbnNlKHJlc3BvbnNlLCBvblN1Y2Nlc3MsIG9uRXJyb3IpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfSk7XHJcbiAgICB9LFxyXG5cclxuICAgIC8qKlxyXG4gICAgICog5aSE55CGR29vZ2xl55m75b2V5ZON5bqUXHJcbiAgICAgKi9cclxuICAgIGhhbmRsZUNyZWRlbnRpYWxSZXNwb25zZShyZXNwb25zZSwgb25TdWNjZXNzLCBvbkVycm9yKSB7XHJcbiAgICAgICAgY29uc29sZS5sb2coJ0dvb2dsZSBsb2dpbiByZXNwb25zZTonLCByZXNwb25zZSk7XHJcbiAgICAgICAgXHJcbiAgICAgICAgaWYgKHJlc3BvbnNlLmNyZWRlbnRpYWwpIHtcclxuICAgICAgICAgICAgY29uc3QgdXNlckluZm8gPSB0aGlzLmRlY29kZUp3dChyZXNwb25zZS5jcmVkZW50aWFsKTtcclxuICAgICAgICAgICAgY29uc29sZS5sb2coJ1VzZXIgaW5mbzonLCB1c2VySW5mbyk7XHJcbiAgICAgICAgICAgIFxyXG4gICAgICAgICAgICBpZiAob25TdWNjZXNzKSB7XHJcbiAgICAgICAgICAgICAgICBvblN1Y2Nlc3Moe1xyXG4gICAgICAgICAgICAgICAgICAgIGlkVG9rZW46IHJlc3BvbnNlLmNyZWRlbnRpYWwsXHJcbiAgICAgICAgICAgICAgICAgICAgdXNlckluZm86IHVzZXJJbmZvXHJcbiAgICAgICAgICAgICAgICB9KTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ0dvb2dsZSBsb2dpbiBmYWlsZWQ6IG5vIGNyZWRlbnRpYWwnKTtcclxuICAgICAgICAgICAgaWYgKG9uRXJyb3IpIG9uRXJyb3IoJ0dvb2dsZSBsb2dpbiBmYWlsZWQnKTtcclxuICAgICAgICB9XHJcbiAgICB9LFxyXG5cclxuICAgIC8qKlxyXG4gICAgICog6Kej56CBSldUIHRva2VuXHJcbiAgICAgKi9cclxuICAgIGRlY29kZUp3dCh0b2tlbikge1xyXG4gICAgICAgIHRyeSB7XHJcbiAgICAgICAgICAgIGNvbnN0IHBhcnRzID0gdG9rZW4uc3BsaXQoJy4nKTtcclxuICAgICAgICAgICAgaWYgKHBhcnRzLmxlbmd0aCAhPT0gMykgcmV0dXJuIG51bGw7XHJcbiAgICAgICAgICAgIFxyXG4gICAgICAgICAgICBjb25zdCBwYXlsb2FkID0gcGFydHNbMV07XHJcbiAgICAgICAgICAgIGNvbnN0IGRlY29kZWQgPSBhdG9iKHBheWxvYWQpO1xyXG4gICAgICAgICAgICByZXR1cm4gSlNPTi5wYXJzZShkZWNvZGVkKTtcclxuICAgICAgICB9IGNhdGNoIChlKSB7XHJcbiAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ0ZhaWxlZCB0byBkZWNvZGUgSldUOicsIGUpO1xyXG4gICAgICAgICAgICByZXR1cm4gbnVsbDtcclxuICAgICAgICB9XHJcbiAgICB9LFxyXG5cclxuICAgIC8qKlxyXG4gICAgICog5qOA5p+l55So5oi35piv5ZCm5bey55m75b2VXHJcbiAgICAgKi9cclxuICAgIGlzU2lnbmVkSW4oKSB7XHJcbiAgICAgICAgcmV0dXJuIEdhbWVBcHAuaHR0cE1hbmFnZXIgJiYgR2FtZUFwcC5odHRwTWFuYWdlci5pc0xvZ2dlZEluKCk7XHJcbiAgICB9LFxyXG5cclxuICAgIC8qKlxyXG4gICAgICog55m75Ye6XHJcbiAgICAgKi9cclxuICAgIHNpZ25PdXQoKSB7XHJcbiAgICAgICAgaWYgKHRoaXMuaXNXZWJQbGF0Zm9ybSAmJiB0eXBlb2YgZ29vZ2xlICE9PSAndW5kZWZpbmVkJykge1xyXG4gICAgICAgICAgICBnb29nbGUuYWNjb3VudHMuaWQuZGlzYWJsZUF1dG9TZWxlY3QoKTtcclxuICAgICAgICB9XHJcbiAgICAgICAgaWYgKEdhbWVBcHAuaHR0cE1hbmFnZXIpIHtcclxuICAgICAgICAgICAgR2FtZUFwcC5odHRwTWFuYWdlci5sb2dvdXQoKTtcclxuICAgICAgICB9XHJcbiAgICB9XHJcbn0pO1xyXG4iXX0=