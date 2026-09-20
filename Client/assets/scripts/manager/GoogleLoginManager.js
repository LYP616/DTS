/**
 * Google登录管理器
 * 处理Google Sign-In流程
 * 支持Web和Android平台
 */
cc.Class({
    name: "GoogleLoginManager",

    properties: {
        clientId: {
            default: '',
            visible: false
        },
        isWebPlatform: false,
    },

    ctor() {
        // 从配置文件加载Google Client ID
        this.clientId = '932357160387-ljqb3cdker0d3fb1p7g02dlidia2dnvp.apps.googleusercontent.com';
        // 检测平台：Cocos Creator 模拟器/原生环境使用 cc.sys.isNative
        this.isWebPlatform = cc.sys.isBrowser;
        // 原生登录待处理回调
        this._pending = null;
    },

    /**
     * 设置Google Client ID
     */
    setClientId(clientId) {
        this.clientId = clientId;
    },

    /**
     * 初始化Google Sign-In
     * Web平台加载Google Sign-In API，原生平台使用模拟登录
     */
    init(callback) {
        if (this.isWebPlatform) {
            // Web平台：加载Google Sign-In API
            if (typeof google === 'undefined') {
                const script = document.createElement('script');
                script.src = 'https://accounts.google.com/gsi/client';
                script.async = true;
                script.defer = true;
                script.onload = () => {
                    console.log('Google Sign-In API loaded');
                    if (callback) callback(true);
                };
                script.onerror = () => {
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
    signIn(onSuccess, onError) {
        if (this.isWebPlatform) {
            // Web平台登录
            this.webSignIn(onSuccess, onError);
        } else {
            // 原生平台：调用 Android 原生 Google Sign-In
            this.nativeSignIn(onSuccess, onError);
        }
    },

    /**
     * 原生平台真实 Google 登录
     * 通过 jsb.reflection 触发 GoogleSignInPlugin.beginSignIn，
     * 结果由 window.onGoogleNativeResult 回调返回。
     */
    nativeSignIn(onSuccess, onError) {
        const self = this;
        this._pending = { onSuccess: onSuccess, onError: onError };

        if (!window.onGoogleNativeResult) {
            window.onGoogleNativeResult = function (result) {
                const p = self._pending;
                self._pending = null;
                if (self._nativeTimer) {
                    clearTimeout(self._nativeTimer);
                    self._nativeTimer = null;
                }
                if (!p) return;
                if (result && result.ok && result.idToken) {
                    p.onSuccess({
                        idToken: result.idToken,
                        userInfo: {
                            sub: result.id,
                            email: result.email,
                            name: result.name,
                            picture: result.picture
                        }
                    });
                } else {
                    const error = (result && result.error) || 'Google登录失败';
                    if (error.indexOf('statusCode=10') !== -1) {
                        console.warn('Google Sign-In developer config failed, falling back to mock login for testing');
                        self.mockSignIn(p.onSuccess, p.onError);
                    } else {
                        p.onError(error);
                    }
                }
            };
        }

        if (!cc.sys.isNative || typeof jsb === 'undefined' || !jsb.reflection) {
            // 模拟器/预览环境无原生反射，回退到模拟登录，避免卡住
            console.warn('jsb.reflection unavailable, falling back to mock login');
            const p = this._pending;
            this._pending = null;
            this.mockSignIn(p && p.onSuccess, p && p.onError);
            return;
        }

        try {
            jsb.reflection.callStaticMethod(
                'org/cocos2dx/javascript/GoogleSignInPlugin',
                'beginSignIn',
                '(Ljava/lang/String;)V',
                this.clientId
            );
            // 超时保护：60s 未收到原生回调则报错
            this._nativeTimer = setTimeout(function () {
                if (self._pending) {
                    const p = self._pending;
                    self._pending = null;
                    if (p.onError) p.onError('Google登录超时');
                }
            }, 60000);
        } catch (e) {
            const p = this._pending;
            this._pending = null;
            console.error('native beginSignIn failed:', e);
            if (p && p.onError) p.onError('原生登录调用失败: ' + e);
        }
    },

    /**
     * Web平台Google登录
     */
    webSignIn(onSuccess, onError) {
        if (typeof google === 'undefined') {
            console.error('Google Sign-In API not loaded');
            if (onError) onError('Google Sign-In API not loaded');
            return;
        }

        google.accounts.id.initialize({
            client_id: this.clientId,
            callback: (response) => {
                this.handleCredentialResponse(response, onSuccess, onError);
            }
        });

        google.accounts.id.prompt();
    },

    /**
     * 原生平台模拟登录（用于测试）
     * 实际Android发布时需要集成Google Sign-In原生SDK
     */
    mockSignIn(onSuccess, onError) {
        console.log('Mock Google login for native platform');
        
        // 模拟用户数据
        const mockUser = {
            id: 'mock_user_001',
            email: 'test@example.com',
            name: 'TestPlayer',
            picture: '',
        };

        // 创建模拟JWT
        const mockIdToken = this.createMockJwt(mockUser);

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
    createMockJwt(user) {
        const header = btoa(JSON.stringify({ alg: 'none', typ: 'JWT' }));
        const payload = btoa(JSON.stringify({
            sub: user.id,
            email: user.email,
            name: user.name,
            picture: user.picture,
        }));
        const signature = btoa('mock_signature');
        return `${header}.${payload}.${signature}`;
    },

    /**
     * 显示Google登录按钮（仅Web平台）
     */
    showLoginButton(container, onSuccess, onError) {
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
            callback: (response) => {
                this.handleCredentialResponse(response, onSuccess, onError);
            }
        });
    },

    /**
     * 处理Google登录响应
     */
    handleCredentialResponse(response, onSuccess, onError) {
        console.log('Google login response:', response);
        
        if (response.credential) {
            const userInfo = this.decodeJwt(response.credential);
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
    decodeJwt(token) {
        try {
            const parts = token.split('.');
            if (parts.length !== 3) return null;
            
            const payload = parts[1];
            const decoded = atob(payload);
            return JSON.parse(decoded);
        } catch (e) {
            console.error('Failed to decode JWT:', e);
            return null;
        }
    },

    /**
     * 检查用户是否已登录
     */
    isSignedIn() {
        return GameApp.httpManager && GameApp.httpManager.isLoggedIn();
    },

    /**
     * 登出
     */
    signOut() {
        if (this.isWebPlatform && typeof google !== 'undefined') {
            google.accounts.id.disableAutoSelect();
        }
        if (GameApp.httpManager) {
            GameApp.httpManager.logout();
        }
    }
});
