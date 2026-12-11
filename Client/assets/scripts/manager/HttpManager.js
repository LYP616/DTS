/**
 * HTTP请求管理器
 * 处理与服务器通信的所有HTTP请求
 */
cc.Class({
    name: "HttpManager",

    properties: {
        baseUrl: {
            default: '',
            visible: false
        },
        token: {
            default: '',
            visible: false
        }
    },

    ctor() {
        this.baseUrl = this.getDefaultBaseUrl();
        this.token = '';
        // 从本地存储加载token
        const savedToken = cc.sys.localStorage.getItem('EatChicken_Token');
        if (savedToken) {
            this.token = savedToken;
        }
    },

    getDefaultBaseUrl() {
        const serverKey = window.SERVER || 'TEST';
        const httpServers = window.HTTP_SERVERS || {};
        return httpServers[serverKey] || httpServers.TEST || 'http://130.94.20.170:8080';
    },

    /**
     * 设置服务器地址
     */
    setBaseUrl(url) {
        this.baseUrl = url;
    },

    /**
     * 设置认证token
     */
    setToken(token) {
        this.token = token;
        cc.sys.localStorage.setItem('EatChicken_Token', token);
    },

    /**
     * 清除token
     */
    clearToken() {
        this.token = '';
        cc.sys.localStorage.removeItem('EatChicken_Token');
    },

    /**
     * 检查是否已登录
     */
    isLoggedIn() {
        return this.token !== '';
    },

    /**
     * 发送HTTP请求
     */
    request(method, path, data, callback, errorCallback) {
        const url = this.baseUrl + path;
        const xhr = new XMLHttpRequest();
        
        let completed = false;
        const fail = (message, status) => {
            if (completed) return;
            completed = true;
            if (errorCallback) errorCallback(message, status);
        };
        xhr.onreadystatechange = function() {
            if (xhr.readyState !== 4 || completed) return;
            if (xhr.status >= 200 && xhr.status < 300) {
                let response;
                try { response = JSON.parse(xhr.responseText); }
                catch (e) { fail('Invalid server response', xhr.status); return; }
                completed = true;
                if (callback) callback(response);
            } else {
                fail(xhr.responseText || 'Unable to reach server', xhr.status);
            }
        };
        xhr.open(method, url, true);
        xhr.timeout = 15000;
        xhr.onerror = () => fail('Unable to reach server', 0);
        xhr.ontimeout = () => fail('Server request timed out', 0);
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
    get(path, callback, errorCallback) {
        this.request('GET', path, null, callback, errorCallback);
    },

    /**
     * POST请求
     */
    post(path, data, callback, errorCallback) {
        this.request('POST', path, data, callback, errorCallback);
    },

    /**
     * PUT请求
     */
    put(path, data, callback, errorCallback) {
        this.request('PUT', path, data, callback, errorCallback);
    },

    /**
     * DELETE请求
     */
    delete(path, callback, errorCallback) {
        this.request('DELETE', path, null, callback, errorCallback);
    },

    /**
     * Google登录
     */
    googleLogin(idToken, callback, errorCallback) {
        this.post('/api/auth/google', { id_token: idToken }, (response) => {
            if (response.code === 0) {
                this.setToken(response.data.token);
                GameApp.dataManager.applyServerCoins(response.data);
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
    getUserInfo(callback, errorCallback) {
        const token = this.token;
        const context = GameApp.dataManager.coinReadContext();
        this.get('/api/user/info', (response) => {
            if (token !== this.token) return;
            if (response.code === 0) {
                GameApp.dataManager.applyServerCoins(response.data, context);
                if (callback) {
                    callback(response.data);
                }
            } else {
                if (errorCallback) {
                    errorCallback(response.message || 'Get user info failed', response.code);
                }
            }
        }, (error, status) => {
            if (token === this.token && errorCallback) errorCallback(error, status);
        });
    },

    /**
     * 更新用户信息
     */
    updateUserInfo(data, callback, errorCallback) {
        this.put('/api/user/info', data, (response) => {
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

    /** Permanently delete the signed-in player's cloud profile and progress. */
    deleteAccount(callback, errorCallback) {
        this.delete('/api/user/account', (response) => {
            if (response.code === 0) {
                this.clearToken();
                if (callback) callback();
            } else if (errorCallback) {
                errorCallback(response.message || 'Unable to delete account');
            }
        }, errorCallback);
    },

    /**
     * 登出
     */
    logout() {
        this.clearToken();
    }
});
