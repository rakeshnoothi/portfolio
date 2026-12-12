package db

import (
	"fmt"

	"github.com/caarlos0/env"
)

type Config struct {
	URI      string `env:"DB_URI"`
	Database string `env:"DB_NAME"`
	Username string `env:"DB_USERNAME"`
	Password string `env:"DB_PASSWORD"`
}

func NewConfig() (Config, error) {
	var cfg Config
	if err := env.Parse(&cfg); err != nil {
		return Config{}, fmt.Errorf("parse database environment: %w", err)
	}

	if cfg.URI == "" {
		return Config{}, fmt.Errorf("DB_URI is required")
	}
	if cfg.Database == "" {
		return Config{}, fmt.Errorf("DB_NAME is required")
	}
	if (cfg.Username == "") != (cfg.Password == "") {
		return Config{}, fmt.Errorf("DB_USERNAME and DB_PASSWORD must both be set")
	}

	return cfg, nil
}
