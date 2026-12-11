"use strict";
cc._RF.push(module, '6d1ebVOlxRGWrrrxT1Vt0Gw', 'HttpManager');
// scripts/manager/HttpManager.js

"use strict";

/**
 * HTTP请求管理器
 * 处理与服务器通信的所有HTTP请求
 */
cc.Class({
  name: "HttpManager",
  properties: {
    baseUrl: {
      "default": 'http://10.0.2.2:8080',
      visible: false
    },
    token: {
      "default": '',
      visible: false
    }
  },
  ctor: function ctor() {
    this.baseUrl = 'http://10.0.2.2:8080';
    this.token = '';
    // 从本地存储加载token
    var savedToken = cc.sys.localStorage.getItem('EatChicken_Token');
    if (savedToken) {
      this.token = savedToken;
    }
  },
  /**
   * 设置服务器地址
   */
  setBaseUrl: function setBaseUrl(url) {
    this.baseUrl = url;
  },
  /**
   * 设置认证token
   */
  setToken: function setToken(token) {
    this.token = token;
    cc.sys.localStorage.setItem('EatChicken_Token', token);
  },
  /**
   * 清除token
   */
  clearToken: function clearToken() {
    this.token = '';
    cc.sys.localStorage.removeItem('EatChicken_Token');
  },
  /**
   * 检查是否已登录
   */
  isLoggedIn: function isLoggedIn() {
    return this.token !== '';
  },
  /**
   * 发送HTTP请求
   */
  request: function request(method, path, data, callback, errorCallback) {
    var url = this.baseUrl + path;
    var xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4) {
        if (xhr.status >= 200 && xhr.status < 300) {
          var response = JSON.parse(xhr.responseText);
          if (callback) {
            callback(response);
          }
        } else {
          console.error('HTTP Error:', xhr.status, xhr.responseText);
          if (errorCallback) {
            errorCallback(xhr.responseText);
          }
        }
      }
    };
    xhr.open(method, url, true);
    xhr.setRequestHeader('Content-Type', 'application/json');
    if (this.token) {
      xhr.setRequestHeader('Authorization', 'Bearer ' + this.token);
    }
    if (data) {
      xhr.send(JSON.stringify(data));
    } else {
      xhr.send();
    }
  },
  /**
   * GET请求
   */
  get: function get(path, callback, errorCallback) {
    this.request('GET', path, null, callback, errorCallback);
  },
  /**
   * POST请求
   */
  post: function post(path, data, callback, errorCallback) {
    this.request('POST', path, data, callback, errorCallback);
  },
  /**
   * PUT请求
   */
  put: function put(path, data, callback, errorCallback) {
    this.request('PUT', path, data, callback, errorCallback);
  },
  /**
   * DELETE请求
   */
  "delete": function _delete(path, callback, errorCallback) {
    this.request('DELETE', path, null, callback, errorCallback);
  },
  /**
   * Google登录
   */
  googleLogin: function googleLogin(idToken, callback, errorCallback) {
    var _this = this;
    this.post('/api/auth/google', {
      id_token: idToken
    }, function (response) {
      if (response.code === 0) {
        _this.setToken(response.data.token);
        if (callback) {
          callback(response.data);
        }
      } else {
        if (errorCallback) {
          errorCallback(response.message || 'Login failed');
        }
      }
    }, errorCallback);
  },
  /**
   * 获取用户信息
   */
  getUserInfo: function getUserInfo(callback, errorCallback) {
    this.get('/api/user/info', function (response) {
      if (response.code === 0) {
        if (callback) {
          callback(response.data);
        }
      } else {
        if (errorCallback) {
          errorCallback(response.message || 'Get user info failed');
        }
      }
    }, errorCallback);
  },
  /**
   * 更新用户信息
   */
  updateUserInfo: function updateUserInfo(data, callback, errorCallback) {
    this.put('/api/user/info', data, function (response) {
      if (response.code === 0) {
        if (callback) {
          callback(response.data);
        }
      } else {
        if (errorCallback) {
          errorCallback(response.message || 'Update user info failed');
        }
      }
    }, errorCallback);
  },
  /**
   * 登出
   */
  logout: function logout() {
    this.clearToken();
  }
});

cc._RF.pop();
