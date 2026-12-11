
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/manager/HttpManager.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0c1xcc2NyaXB0c1xcbWFuYWdlclxcSHR0cE1hbmFnZXIuanMiXSwibmFtZXMiOlsiY2MiLCJDbGFzcyIsIm5hbWUiLCJwcm9wZXJ0aWVzIiwiYmFzZVVybCIsInZpc2libGUiLCJ0b2tlbiIsImN0b3IiLCJzYXZlZFRva2VuIiwic3lzIiwibG9jYWxTdG9yYWdlIiwiZ2V0SXRlbSIsInNldEJhc2VVcmwiLCJ1cmwiLCJzZXRUb2tlbiIsInNldEl0ZW0iLCJjbGVhclRva2VuIiwicmVtb3ZlSXRlbSIsImlzTG9nZ2VkSW4iLCJyZXF1ZXN0IiwibWV0aG9kIiwicGF0aCIsImRhdGEiLCJjYWxsYmFjayIsImVycm9yQ2FsbGJhY2siLCJ4aHIiLCJYTUxIdHRwUmVxdWVzdCIsIm9ucmVhZHlzdGF0ZWNoYW5nZSIsInJlYWR5U3RhdGUiLCJzdGF0dXMiLCJyZXNwb25zZSIsIkpTT04iLCJwYXJzZSIsInJlc3BvbnNlVGV4dCIsImNvbnNvbGUiLCJlcnJvciIsIm9wZW4iLCJzZXRSZXF1ZXN0SGVhZGVyIiwic2VuZCIsInN0cmluZ2lmeSIsImdldCIsInBvc3QiLCJwdXQiLCJfZGVsZXRlIiwiZ29vZ2xlTG9naW4iLCJpZFRva2VuIiwiX3RoaXMiLCJpZF90b2tlbiIsImNvZGUiLCJtZXNzYWdlIiwiZ2V0VXNlckluZm8iLCJ1cGRhdGVVc2VySW5mbyIsImxvZ291dCJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUNBO0FBQ0E7QUFDQTtBQUNBQSxFQUFFLENBQUNDLEtBQUssQ0FBQztFQUNMQyxJQUFJLEVBQUUsYUFBYTtFQUVuQkMsVUFBVSxFQUFFO0lBQ1JDLE9BQU8sRUFBRTtNQUNMLFdBQVMsdUJBQXVCO01BQ2hDQyxPQUFPLEVBQUU7SUFDYixDQUFDO0lBQ0RDLEtBQUssRUFBRTtNQUNILFdBQVMsRUFBRTtNQUNYRCxPQUFPLEVBQUU7SUFDYjtFQUNKLENBQUM7RUFFREUsSUFBSSxXQUFBQSxLQUFBLEVBQUc7SUFDSCxJQUFJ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ckIsQ0FBQztFQUVEO0FBQ0o7QUFDQTtFQUNJNEIsTUFBTSxXQUFBQSxPQUFBLEVBQUc7SUFDTCxJQUFJLENBQUNwQyxVQUFVLEVBQUU7RUFDckI7QUFDSixDQUFDLENBQUMiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbIi8qKlxyXG4gKiBIVFRQ6K+35rGC566h55CG5ZmoXHJcbiAqIOWkhOeQhuS4juacjeWKoeWZqOmAmuS/oeeahOaJgOaciUhUVFDor7fmsYJcclxuICovXHJcbmNjLkNsYXNzKHtcclxuICAgIG5hbWU6IFwiSHR0cE1hbmFnZXJcIixcclxuXHJcbiAgICBwcm9wZXJ0aWVzOiB7XHJcbiAgICAgICAgYmFzZVVybDoge1xyXG4gICAgICAgICAgICBkZWZhdWx0OiAnaHR0cDovL2xvY2FsaG9zdDo4MDgwJyxcclxuICAgICAgICAgICAgdmlzaWJsZTogZmFsc2VcclxuICAgICAgICB9LFxyXG4gICAgICAgIHRva2VuOiB7XHJcbiAgICAgICAgICAgIGRlZmF1bHQ6ICcnLFxyXG4gICAgICAgICAgICB2aXNpYmxlOiBmYWxzZVxyXG4gICAgICAgIH1cclxuICAgIH0sXHJcblxyXG4gICAgY3RvcigpIHtcclxuICAgICAgICB0aGlzLmJhc2VVcmwgPSAnaHR0cDovL2xvY2FsaG9zdDo4MDgwJztcclxuICAgICAgICB0aGlzLnRva2VuID0gJyc7XHJcbiAgICAgICAgLy8g5LuO5pys5Zyw5a2Y5YKo5Yqg6L29dG9rZW5cclxuICAgICAgICBjb25zdCBzYXZlZFRva2VuID0gY2Muc3lzLmxvY2FsU3RvcmFnZS5nZXRJdGVtKCdFYXRDaGlja2VuX1Rva2VuJyk7XHJcbiAgICAgICAgaWYgKHNhdmVkVG9rZW4pIHtcclxuICAgICAgICAgICAgdGhpcy50b2tlbiA9IHNhdmVkVG9rZW47XHJcbiAgICAgICAgfVxyXG4gICAgfSxcclxuXHJcbiAgICAvKipcclxuICAgICAqIOiuvue9ruacjeWKoeWZqOWcsOWdgFxyXG4gICAgICovXHJcbiAgICBzZXRCYXNlVXJsKHVybCkge1xyXG4gICAgICAgIHRoaXMuYmFzZVVybCA9IHVybDtcclxuICAgIH0sXHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiDorr7nva7orqTor4F0b2tlblxyXG4gICAgICovXHJcbiAgICBzZXRUb2tlbih0b2tlbikge1xyXG4gICAgICAgIHRoaXMudG9rZW4gPSB0b2tlbjtcclxuICAgICAgICBjYy5zeXMubG9jYWxTdG9yYWdlLnNldEl0ZW0oJ0VhdENoaWNrZW5fVG9rZW4nLCB0b2tlbik7XHJcbiAgICB9LFxyXG5cclxuICAgIC8qKlxyXG4gICAgICog5riF6ZmkdG9rZW5cclxuICAgICAqL1xyXG4gICAgY2xlYXJUb2tlbigpIHtcclxuICAgICAgICB0aGlzLnRva2VuID0gJyc7XHJcbiAgICAgICAgY2Muc3lzLmxvY2FsU3RvcmFnZS5yZW1vdmVJdGVtKCdFYXRDaGlja2VuX1Rva2VuJyk7XHJcbiAgICB9LFxyXG5cclxuICAgIC8qKlxyXG4gICAgICog5qOA5p+l5piv5ZCm5bey55m75b2VXHJcbiAgICAgKi9cclxuICAgIGlzTG9nZ2VkSW4oKSB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMudG9rZW4gIT09ICcnO1xyXG4gICAgfSxcclxuXHJcbiAgICAvKipcclxuICAgICAqIOWPkemAgUhUVFDor7fmsYJcclxuICAgICAqL1xyXG4gICAgcmVxdWVzdChtZXRob2QsIHBhdGgsIGRhdGEsIGNhbGxiYWNrLCBlcnJvckNhbGxiYWNrKSB7XHJcbiAgICAgICAgY29uc3QgdXJsID0gdGhpcy5iYXNlVXJsICsgcGF0aDtcclxuICAgICAgICBjb25zdCB4aHIgPSBuZXcgWE1MSHR0cFJlcXVlc3QoKTtcclxuICAgICAgICBcclxuICAgICAgICB4aHIub25yZWFkeXN0YXRlY2hhbmdlID0gZnVuY3Rpb24oKSB7XHJcbiAgICAgICAgICAgIGlmICh4aHIucmVhZHlTdGF0ZSA9PT0gNCkge1xyXG4gICAgICAgICAgICAgICAgaWYgKHhoci5zdGF0dXMgPj0gMjAwICYmIHhoci5zdGF0dXMgPCAzMDApIHtcclxuICAgICAgICAgICAgICAgICAgICBjb25zdCByZXNwb25zZSA9IEpTT04ucGFyc2UoeGhyLnJlc3BvbnNlVGV4dCk7XHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKGNhbGxiYWNrKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNhbGxiYWNrKHJlc3BvbnNlKTtcclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoJ0hUVFAgRXJyb3I6JywgeGhyLnN0YXR1cywgeGhyLnJlc3BvbnNlVGV4dCk7XHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKGVycm9yQ2FsbGJhY2spIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgZXJyb3JDYWxsYmFjayh4aHIucmVzcG9uc2VUZXh0KTtcclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9O1xyXG5cclxuICAgICAgICB4aHIub3BlbihtZXRob2QsIHVybCwgdHJ1ZSk7XHJcbiAgICAgICAgeGhyLnNldFJlcXVlc3RIZWFkZXIoJ0NvbnRlbnQtVHlwZScsICdhcHBsaWNhdGlvbi9qc29uJyk7XHJcbiAgICAgICAgXHJcbiAgICAgICAgaWYgKHRoaXMudG9rZW4pIHtcclxuICAgICAgICAgICAgeGhyLnNldFJlcXVlc3RIZWFkZXIoJ0F1dGhvcml6YXRpb24nLCAnQmVhcmVyICcgKyB0aGlzLnRva2VuKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmIChkYXRhKSB7XHJcbiAgICAgICAgICAgIHhoci5zZW5kKEpTT04uc3RyaW5naWZ5KGRhdGEpKTtcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICB4aHIuc2VuZCgpO1xyXG4gICAgICAgIH1cclxuICAgIH0sXHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBHRVTor7fmsYJcclxuICAgICAqL1xyXG4gICAgZ2V0KHBhdGgsIGNhbGxiYWNrLCBlcnJvckNhbGxiYWNrKSB7XHJcbiAgICAgICAgdGhpcy5yZXF1ZXN0KCdHRVQnLCBwYXRoLCBudWxsLCBjYWxsYmFjaywgZXJyb3JDYWxsYmFjayk7XHJcbiAgICB9LFxyXG5cclxuICAgIC8qKlxyXG4gICAgICogUE9TVOivt+axglxyXG4gICAgICovXHJcbiAgICBwb3N0KHBhdGgsIGRhdGEsIGNhbGxiYWNrLCBlcnJvckNhbGxiYWNrKSB7XHJcbiAgICAgICAgdGhpcy5yZXF1ZXN0KCdQT1NUJywgcGF0aCwgZGF0YSwgY2FsbGJhY2ssIGVycm9yQ2FsbGJhY2spO1xyXG4gICAgfSxcclxuXHJcbiAgICAvKipcclxuICAgICAqIFBVVOivt+axglxyXG4gICAgICovXHJcbiAgICBwdXQocGF0aCwgZGF0YSwgY2FsbGJhY2ssIGVycm9yQ2FsbGJhY2spIHtcclxuICAgICAgICB0aGlzLnJlcXVlc3QoJ1BVVCcsIHBhdGgsIGRhdGEsIGNhbGxiYWNrLCBlcnJvckNhbGxiYWNrKTtcclxuICAgIH0sXHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBERUxFVEXor7fmsYJcclxuICAgICAqL1xyXG4gICAgZGVsZXRlKHBhdGgsIGNhbGxiYWNrLCBlcnJvckNhbGxiYWNrKSB7XHJcbiAgICAgICAgdGhpcy5yZXF1ZXN0KCdERUxFVEUnLCBwYXRoLCBudWxsLCBjYWxsYmFjaywgZXJyb3JDYWxsYmFjayk7XHJcbiAgICB9LFxyXG5cclxuICAgIC8qKlxyXG4gICAgICogR29vZ2xl55m75b2VXHJcbiAgICAgKi9cclxuICAgIGdvb2dsZUxvZ2luKGlkVG9rZW4sIGNhbGxiYWNrLCBlcnJvckNhbGxiYWNrKSB7XHJcbiAgICAgICAgdGhpcy5wb3N0KCcvYXBpL2F1dGgvZ29vZ2xlJywgeyBpZF90b2tlbjogaWRUb2tlbiB9LCAocmVzcG9uc2UpID0+IHtcclxuICAgICAgICAgICAgaWYgKHJlc3BvbnNlLmNvZGUgPT09IDApIHtcclxuICAgICAgICAgICAgICAgIHRoaXMuc2V0VG9rZW4ocmVzcG9uc2UuZGF0YS50b2tlbik7XHJcbiAgICAgICAgICAgICAgICBpZiAoY2FsbGJhY2spIHtcclxuICAgICAgICAgICAgICAgICAgICBjYWxsYmFjayhyZXNwb25zZS5kYXRhKTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIGlmIChlcnJvckNhbGxiYWNrKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgZXJyb3JDYWxsYmFjayhyZXNwb25zZS5tZXNzYWdlIHx8ICdMb2dpbiBmYWlsZWQnKTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0sIGVycm9yQ2FsbGJhY2spO1xyXG4gICAgfSxcclxuXHJcbiAgICAvKipcclxuICAgICAqIOiOt+WPlueUqOaIt+S/oeaBr1xyXG4gICAgICovXHJcbiAgICBnZXRVc2VySW5mbyhjYWxsYmFjaywgZXJyb3JDYWxsYmFjaykge1xyXG4gICAgICAgIHRoaXMuZ2V0KCcvYXBpL3VzZXIvaW5mbycsIChyZXNwb25zZSkgPT4ge1xyXG4gICAgICAgICAgICBpZiAocmVzcG9uc2UuY29kZSA9PT0gMCkge1xyXG4gICAgICAgICAgICAgICAgaWYgKGNhbGxiYWNrKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgY2FsbGJhY2socmVzcG9uc2UuZGF0YSk7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICBpZiAoZXJyb3JDYWxsYmFjaykge1xyXG4gICAgICAgICAgICAgICAgICAgIGVycm9yQ2FsbGJhY2socmVzcG9uc2UubWVzc2FnZSB8fCAnR2V0IHVzZXIgaW5mbyBmYWlsZWQnKTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0sIGVycm9yQ2FsbGJhY2spO1xyXG4gICAgfSxcclxuXHJcbiAgICAvKipcclxuICAgICAqIOabtOaWsOeUqOaIt+S/oeaBr1xyXG4gICAgICovXHJcbiAgICB1cGRhdGVVc2VySW5mbyhkYXRhLCBjYWxsYmFjaywgZXJyb3JDYWxsYmFjaykge1xyXG4gICAgICAgIHRoaXMucHV0KCcvYXBpL3VzZXIvaW5mbycsIGRhdGEsIChyZXNwb25zZSkgPT4ge1xyXG4gICAgICAgICAgICBpZiAocmVzcG9uc2UuY29kZSA9PT0gMCkge1xyXG4gICAgICAgICAgICAgICAgaWYgKGNhbGxiYWNrKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgY2FsbGJhY2socmVzcG9uc2UuZGF0YSk7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICBpZiAoZXJyb3JDYWxsYmFjaykge1xyXG4gICAgICAgICAgICAgICAgICAgIGVycm9yQ2FsbGJhY2socmVzcG9uc2UubWVzc2FnZSB8fCAnVXBkYXRlIHVzZXIgaW5mbyBmYWlsZWQnKTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0sIGVycm9yQ2FsbGJhY2spO1xyXG4gICAgfSxcclxuXHJcbiAgICAvKipcclxuICAgICAqIOeZu+WHulxyXG4gICAgICovXHJcbiAgICBsb2dvdXQoKSB7XHJcbiAgICAgICAgdGhpcy5jbGVhclRva2VuKCk7XHJcbiAgICB9XHJcbn0pO1xyXG4iXX0=
