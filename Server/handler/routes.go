package handler

import (
	"DTS-Server/config"
	"DTS-Server/model"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

// LoginRequest 登录请求
type LoginRequest struct {
	IDToken string `json:"id_token" binding:"required"`
}

// LoginResponse 登录响应
type LoginResponse struct {
	Code    int         `json:"code"`
	Message string      `json:"message"`
	Data    interface{} `json:"data"`
}

// UserInfoResponse 用户信息响应
type UserInfoResponse struct {
	ID           uint   `json:"id"`
	GoogleID     string `json:"google_id"`
	Email        string `json:"email"`
	Name         string `json:"name"`
	Avatar       string `json:"avatar"`
	CoinNum      int    `json:"coin_num"`
	ChoosedSkin  int    `json:"choosed_skin"`
	UnlockedSkins string `json:"unlocked_skins"`
}

// SetupRoutes 设置路由
func SetupRoutes(r *gin.Engine) {
	r.GET("/health", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{"status": "ok"})
	})

	auth := r.Group("/api/auth")
	{
		auth.POST("/google", googleLogin)
	}

	api := r.Group("/api")
	api.Use(authMiddleware())
	{
		api.GET("/user/info", getUserInfo)
		api.PUT("/user/info", updateUserInfo)
	}
}

// googleLogin Google 登录处理
func googleLogin(c *gin.Context) {
	var req LoginRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, LoginResponse{
			Code:    1,
			Message: "Invalid request: " + err.Error(),
		})
		return
	}

	// 解码 ID Token 获取用户信息
	userInfo, err := decodeIDToken(req.IDToken)
	if err != nil {
		log.Printf("Failed to decode ID token: %v", err)
		c.JSON(http.StatusBadRequest, LoginResponse{
			Code:    1,
			Message: "Invalid ID token",
		})
		return
	}

	googleID := userInfo["sub"]
	if googleID == nil {
		googleID = userInfo["google_id"]
	}
	if googleID == nil {
		c.JSON(http.StatusBadRequest, LoginResponse{
			Code:    1,
			Message: "No user ID in token",
		})
		return
	}

	googleIDStr := toString(googleID)
	email := toString(userInfo["email"])
	name := toString(userInfo["name"])

	// 查找或创建用户
	var user model.User
	result := model.DB.Where("google_id = ?", googleIDStr).First(&user)
	if result.Error != nil {
		// 用户不存在，创建新用户
		user = model.User{
			GoogleID:      googleIDStr,
			Email:         email,
			Name:          name,
			CoinNum:       0,
			ChoosedSkin:   1,
			UnlockedSkins: "1",
		}
		model.DB.Create(&user)
		log.Printf("New user created: %s (%s)", name, email)
	} else {
		// 更新用户信息
		model.DB.Model(&user).Updates(map[string]interface{}{
			"email": email,
			"name":  name,
		})
	}

	// 生成 JWT
	jwtToken, err := generateJWT(googleIDStr)
	if err != nil {
		c.JSON(http.StatusInternalServerError, LoginResponse{
			Code:    1,
			Message: "Failed to generate token",
		})
		return
	}

	c.JSON(http.StatusOK, LoginResponse{
		Code:    0,
		Message: "Login successful",
		Data: gin.H{
			"token":       jwtToken,
			"id":          user.ID,
			"google_id":   user.GoogleID,
			"email":       user.Email,
			"name":        user.Name,
			"avatar":      user.Avatar,
			"coin_num":    user.CoinNum,
			"choosed_skin": user.ChoosedSkin,
		},
	})
}

// getUserInfo 获取用户信息
func getUserInfo(c *gin.Context) {
	googleID, exists := c.Get("google_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, LoginResponse{
			Code:    1, Message: "Unauthorized",
		})
		return
	}

	var user model.User
	result := model.DB.Where("google_id = ?", googleID).First(&user)
	if result.Error != nil {
		c.JSON(http.StatusNotFound, LoginResponse{
			Code:    1, Message: "User not found",
		})
		return
	}

	c.JSON(http.StatusOK, LoginResponse{
		Code:    0,
		Message: "Success",
		Data: UserInfoResponse{
			ID:            user.ID,
			GoogleID:      user.GoogleID,
			Email:         user.Email,
			Name:          user.Name,
			Avatar:        user.Avatar,
			CoinNum:       user.CoinNum,
			ChoosedSkin:   user.ChoosedSkin,
			UnlockedSkins: user.UnlockedSkins,
		},
	})
}

// updateUserInfo 更新用户信息
func updateUserInfo(c *gin.Context) {
	googleID, exists := c.Get("google_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, LoginResponse{
			Code:    1, Message: "Unauthorized",
		})
		return
	}

	var user model.User
	result := model.DB.Where("google_id = ?", googleID).First(&user)
	if result.Error != nil {
		c.JSON(http.StatusNotFound, LoginResponse{
			Code:    1, Message: "User not found",
		})
		return
	}

	var updates map[string]interface{}
	if err := c.ShouldBindJSON(&updates); err != nil {
		c.JSON(http.StatusBadRequest, LoginResponse{
			Code:    1, Message: "Invalid request",
		})
		return
	}

	model.DB.Model(&user).Updates(updates)

	c.JSON(http.StatusOK, LoginResponse{
		Code:    0,
		Message: "Updated successfully",
	})
}

// authMiddleware JWT 认证中间件
func authMiddleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		authHeader := c.GetHeader("Authorization")
		if authHeader == "" {
			c.JSON(http.StatusUnauthorized, LoginResponse{
				Code:    1, Message: "Authorization header required",
			})
			c.Abort()
			return
		}

		tokenStr := authHeader[7:]
		token, err := jwt.Parse(tokenStr, func(token *jwt.Token) (interface{}, error) {
			return []byte(config.Cfg.JWT.Secret), nil
		})

		if err != nil || !token.Valid {
			c.JSON(http.StatusUnauthorized, LoginResponse{
				Code:    1, Message: "Invalid token",
			})
			c.Abort()
			return
		}

		claims, ok := token.Claims.(jwt.MapClaims)
		if !ok {
			c.JSON(http.StatusUnauthorized, LoginResponse{
				Code:    1, Message: "Invalid token claims",
			})
			c.Abort()
			return
		}

		googleID, ok := claims["google_id"].(string)
		if !ok {
			c.JSON(http.StatusUnauthorized, LoginResponse{
				Code:    1, Message: "Invalid token",
			})
			c.Abort()
			return
		}

		c.Set("google_id", googleID)
		c.Next()
	}
}

// generateJWT 生成 JWT token
func generateJWT(googleID string) (string, error) {
	claims := jwt.MapClaims{
		"google_id": googleID,
		"exp":       time.Now().Add(time.Hour * time.Duration(config.Cfg.JWT.ExpirationHrs)).Unix(),
		"iat":       time.Now().Unix(),
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	return token.SignedString([]byte(config.Cfg.JWT.Secret))
}

// decodeIDToken 解码 ID Token（支持真实JWT和模拟JWT）
func decodeIDToken(tokenStr string) (map[string]interface{}, error) {
	parts := strings.Split(tokenStr, ".")
	if len(parts) != 3 {
		return nil, nil
	}

	// 解码 payload（第二部分）
	payload := parts[1]
	// 添加 padding
	switch len(payload) % 4 {
	case 2:
		payload += "=="
	case 3:
		payload += "="
	}

	decoded, err := base64.URLEncoding.DecodeString(payload)
	if err != nil {
		return nil, err
	}

	var claims map[string]interface{}
	if err := json.Unmarshal(decoded, &claims); err != nil {
		return nil, err
	}

	return claims, nil
}

func toString(v interface{}) string {
	if v == nil {
		return ""
	}
	switch val := v.(type) {
	case string:
		return val
	case float64:
		return fmt.Sprintf("%v", val)
	default:
		return fmt.Sprintf("%v", val)
	}
}
