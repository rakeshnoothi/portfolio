package app

import (
	"context"
	"errors"
	"fmt"
	"log/slog"
	"os"
	"time"

	"github.com/gofiber/fiber/v3"
	"github.com/rakeshnoothi/portfolio/internal/config"
	"github.com/rakeshnoothi/portfolio/internal/db"
)

type App struct {
	config *config.Config
	server *fiber.App
	logger *slog.Logger
	db     *db.Connection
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

	dbConfig, err := db.NewConfig()
	if err != nil {
		return nil, err
	}

	database, err := db.Connect(ctx, dbConfig)
	if err != nil {
		return nil, err
	}
	logger.Info("connected to MongoDB", "database", dbConfig.Database)

	logger.Debug("application configuration loaded",
		"app_name", appConfig.AppName,
		"environment", appConfig.AppEnvironment,
		"fiber_address", appConfig.Fiber.Address,
		"fiber_concurrency", appConfig.Fiber.Concurrency,
		"fiber_read_timeout", appConfig.Fiber.ReadTimeout.String(),
		"fiber_write_timeout", appConfig.Fiber.WriteTimeout.String(),
	)

	return &App{
		config: appConfig,
		server: newServer(appConfig),
		logger: logger,
		db:     database,
	}, nil
}

func newServer(cfg *config.Config) *fiber.App {
	server := fiber.New(cfg.Fiber.Config)
	server.Get("/", func(c fiber.Ctx) error {
		return c.SendString("Hello, World!")
	})
	return server
}

func (a *App) Run() (runErr error) {
	defer func() {
		ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
		defer cancel()
		if err := a.db.Disconnect(ctx); err != nil {
			runErr = errors.Join(runErr, err)
		}
	}()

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
