package config

import (
	"context"
	"fmt"
	"log/slog"
	"strings"
	"time"

	"github.com/caarlos0/env"
	"github.com/gofiber/fiber/v3"
)

type Config struct {
	AppName        string `env:"APP_NAME"`
	AppEnvironment string `env:"APP_ENVIRONMENT"`
	AppLevel       string `env:"APP_LEVEL" envDefault:"info"`
	LogLevel       slog.Level
	Fiber          fiberConfig
}

type fiberConfig struct {
	Address      string        `env:"FIBER_ADDRESS" envDefault:":3000"`
	Concurrency  int           `env:"FIBER_CONCURRENCY" envDefault:"10"`
	ReadTimeout  time.Duration `env:"FIBER_READ_TIMEOUT" envDefault:"1s"`
	WriteTimeout time.Duration `env:"FIBER_WRITE_TIMEOUT" envDefault:"2s"`
	PrintRoutes  bool          `env:"FIBER_PRINT_ROUTES" envDefault:"true"`
	Config       fiber.Config
	ListenConfig fiber.ListenConfig
}

func NewConfig(ctx context.Context) (*Config, error) {
	var cfg Config
	if err := env.Parse(&cfg); err != nil {
		return nil, fmt.Errorf("parse application environment: %w", err)
	}

	if err := env.Parse(&cfg.Fiber); err != nil {
		return nil, fmt.Errorf("parse Fiber environment: %w", err)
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

	cfg.Fiber.Config = fiber.Config{
		AppName:      cfg.AppName,
		Concurrency:  cfg.Fiber.Concurrency,
		ReadTimeout:  cfg.Fiber.ReadTimeout,
		WriteTimeout: cfg.Fiber.WriteTimeout,
	}

	cfg.Fiber.ListenConfig = fiber.ListenConfig{
		EnablePrintRoutes: cfg.Fiber.PrintRoutes,
		GracefulContext:   ctx,
	}

	return &cfg, nil
}
