package server

import (
	"context"
	"fmt"
	"time"

	"github.com/caarlos0/env"
	"github.com/gofiber/fiber/v3"
	"github.com/rakeshnoothi/portfolio/internal/routes"
)

type Config struct {
	Address      string        `env:"FIBER_ADDRESS" envDefault:":3000"`
	Concurrency  int           `env:"FIBER_CONCURRENCY" envDefault:"10"`
	ReadTimeout  time.Duration `env:"FIBER_READ_TIMEOUT" envDefault:"1s"`
	WriteTimeout time.Duration `env:"FIBER_WRITE_TIMEOUT" envDefault:"2s"`
	PrintRoutes  bool          `env:"FIBER_PRINT_ROUTES" envDefault:"true"`
	FiberConfig  fiber.Config
	ListenConfig fiber.ListenConfig
}

type Server struct {
	app    *fiber.App
	config Config
}

func New(ctx context.Context, appName string) (*Server, error) {
	var cfg Config
	if err := env.Parse(&cfg); err != nil {
		return nil, fmt.Errorf("parse Fiber environment: %w", err)
	}

	cfg.FiberConfig = fiber.Config{
		AppName:      appName,
		Concurrency:  cfg.Concurrency,
		ReadTimeout:  cfg.ReadTimeout,
		WriteTimeout: cfg.WriteTimeout,
	}
	cfg.ListenConfig = fiber.ListenConfig{
		EnablePrintRoutes: cfg.PrintRoutes,
		GracefulContext:   ctx,
	}

	app := fiber.New(cfg.FiberConfig)
	routes.Register(app)

	return &Server{
		app:    app,
		config: cfg,
	}, nil
}

func (s *Server) Settings() Config {
	return s.config
}

func (s *Server) Run() error {
	if err := s.app.Listen(s.config.Address, s.config.ListenConfig); err != nil {
		return fmt.Errorf("listen: %w", err)
	}
	return nil
}
