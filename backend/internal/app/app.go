package app

import (
	"context"
	"fmt"
	"log/slog"
	"os"

	"github.com/gofiber/fiber/v3"
	"github.com/rakeshnoothi/portfolio/internal/config"
)

type App struct {
	config *config.Config
	server *fiber.App
	logger *slog.Logger
}

func NewApp(ctx context.Context) (*App, error) {
	appConfig, err := config.NewConfig(ctx)
	if err != nil {
		return nil, err
	}

	level := new(slog.LevelVar)
	level.Set(appConfig.LogLevel)
	logger := slog.New(slog.NewJSONHandler(os.Stdout, &slog.HandlerOptions{
		Level: level,
	}))
	slog.SetDefault(logger)

	logger.Debug("application configuration loaded",
		"app_name", appConfig.AppName,
		"environment", appConfig.AppEnvironment,
		"fiber_address", appConfig.Fiber.Address,
		"fiber_concurrency", appConfig.Fiber.Concurrency,
		"fiber_read_timeout", appConfig.Fiber.ReadTimeout.String(),
		"fiber_write_timeout", appConfig.Fiber.WriteTimeout.String(),
	)

	server := fiber.New(appConfig.Fiber.Config)
	server.Get("/", func(c fiber.Ctx) error {
		return c.SendString("Hello, World!")
	})

	return &App{
		config: appConfig,
		server: server,
		logger: logger,
	}, nil
}

func (a *App) Run() error {
	a.logger.Info("starting server",
		"app_name", a.config.AppName,
		"environment", a.config.AppEnvironment,
		"address", a.config.Fiber.Address,
	)

	if err := a.server.Listen(a.config.Fiber.Address, a.config.Fiber.ListenConfig); err != nil {
		return fmt.Errorf("listen: %w", err)
	}

	a.logger.Info("server shut down")
	return nil
}
