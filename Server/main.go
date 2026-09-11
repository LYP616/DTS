package main

import (
	"DTS-Server/config"
	"DTS-Server/handler"
	"DTS-Server/model"
	"log"

	"github.com/gin-gonic/gin"
)

func main() {
	// 加载配置
	err := config.LoadConfig("config/config.json")
	if err != nil {
		log.Fatal("Failed to load config:", err)
	}

	// 初始化数据库
	err = model.InitDB()
	if err != nil {
		log.Fatal("Failed to init database:", err)
	}

	// 设置 Gin 模式
	gin.SetMode(gin.ReleaseMode)
	r := gin.Default()

	// 注册路由
	handler.SetupRoutes(r)

	// 启动服务器
	log.Printf("Server starting on %s", config.Cfg.Server.Port)
	if err := r.Run(config.Cfg.Server.Port); err != nil {
		log.Fatal("Failed to start server:", err)
	}
}
