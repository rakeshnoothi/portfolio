package config

import (
	"context"
	"log"
	"time"

	"github.com/caarlos0/env"
	"github.com/gofiber/fiber/v3"
)

type config struct {
	AppName        string `env:"APP_NAME"`
	AppEnvironment string `env:"APP_ENVIRONMENT"`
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

func NewConfig(ctx context.Context) *config {
	var cfg config
	err := env.Parse(&cfg)

	if err != nil {
		log.Fatal("Error parsing the environment variables")
	}

	if err := env.Parse(&cfg.Fiber); err != nil {
		log.Fatal("Error parsing the Fiber environment variables")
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

	return &cfg
}
