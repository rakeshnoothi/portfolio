package config

import (
	"fmt"
	"log/slog"
	"strings"

	"github.com/caarlos0/env"
)

type Config struct {
	AppName        string `env:"APP_NAME"`
	AppEnvironment string `env:"APP_ENVIRONMENT"`
	AppLevel       string `env:"APP_LEVEL" envDefault:"info"`
	LogLevel       slog.Level
}

func NewConfig() (*Config, error) {
	var cfg Config
	if err := env.Parse(&cfg); err != nil {
		return nil, fmt.Errorf("parse application environment: %w", err)
	}

	cfg.AppLevel = strings.ToLower(strings.TrimSpace(cfg.AppLevel))
	switch cfg.AppLevel {
	case "debug":
		cfg.LogLevel = slog.LevelDebug
	case "info":
		cfg.LogLevel = slog.LevelInfo
	case "warn":
		cfg.LogLevel = slog.LevelWarn
	default:
		return nil, fmt.Errorf("invalid APP_LEVEL %q: must be debug, info, or warn", cfg.AppLevel)
	}

	return &cfg, nil
}
