"use strict";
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