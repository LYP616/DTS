package model

import (
	"DTS-Server/config"
	"log"
	"os"
	"path/filepath"

	"github.com/glebarez/sqlite"
	"gorm.io/gorm"
)

// User 用户模型
type User struct {
	ID           uint   `gorm:"primaryKey"`
	GoogleID     string `gorm:"uniqueIndex;not null"`
	Email        string `gorm:"not null"`
	Name         string `gorm:"not null"`
	Avatar       string
	CoinNum      int `gorm:"default:0"`
	ChoosedSkin  int `gorm:"default:1"`
	UnlockedSkins string `gorm:"default:'1'"`
	PlayedVideoNum int `gorm:"default:0"`
	BaseHp       int `gorm:"default:100"`
	BaseDamage   int `gorm:"default:1"`
	BaseCrit     int `gorm:"default:0"`
	BaseSpeed    int `gorm:"default:200"`
	BaseCd       int `gorm:"default:0"`
	BaseDef      int `gorm:"default:0"`
	BaseRecovery int `gorm:"default:1"`
	AllDieNum    int `gorm:"default:0"`
	AllKillNum   int `gorm:"default:0"`
	AllPlayNum   int `gorm:"default:0"`
	WinNum       int `gorm:"default:0"`
	Top5Num      int `gorm:"default:0"`
	MostKill     int `gorm:"default:0"`
}

var DB *gorm.DB

func InitDB() error {
	dbPath := config.Cfg.Database.Path

	// 确保目录存在
	dir := filepath.Dir(dbPath)
	if err := os.MkdirAll(dir, 0755); err != nil {
		return err
	}

	var err error
	DB, err = gorm.Open(sqlite.Open(dbPath), &gorm.Config{})
	if err != nil {
		return err
	}

	// 自动迁移
	err = DB.AutoMigrate(&User{})
	if err != nil {
		return err
	}

	log.Println("Database initialized successfully")
	return nil
}
