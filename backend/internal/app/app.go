package app

import (
	"context"
	"errors"
	"log/slog"
	"os"
	"time"

	"github.com/rakeshnoothi/portfolio/internal/config"
	"github.com/rakeshnoothi/portfolio/internal/db"
	"github.com/rakeshnoothi/portfolio/internal/server"
)

type App struct {
	config *config.Config
	server *server.Server
	logger *slog.Logger
	db     *db.Connection
}

func NewApp(ctx context.Context) (*App, error) {
	appConfig, err := config.NewConfig()
	if err != nil {
		return nil, err
	}

	level := new(slog.LevelVar)
	level.Set(appConfig.LogLevel)
	logger := slog.New(slog.NewJSONHandler(os.Stdout, &slog.HandlerOptions{
		Level: level,
	}))
	slog.SetDefault(logger)

	httpServer, err := server.New(ctx, appConfig.AppName)
	if err != nil {
		return nil, err
	}
	fiberConfig := httpServer.Settings()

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
		"fiber_address", fiberConfig.Address,
		"fiber_concurrency", fiberConfig.Concurrency,
		"fiber_read_timeout", fiberConfig.ReadTimeout.String(),
		"fiber_write_timeout", fiberConfig.WriteTimeout.String(),
	)

	return &App{
		config: appConfig,
		server: httpServer,
		logger: logger,
		db:     database,
	}, nil
}

func (a *App) Run() error {
	a.logger.Info("starting server",
		"app_name", a.config.AppName,
		"environment", a.config.AppEnvironment,
		"address", a.server.Settings().Address,
	)

	serverErr := a.server.Run()
	if serverErr == nil {
		a.logger.Info("server shut down")
	}

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	disconnectErr := a.db.Disconnect(ctx)

	return errors.Join(serverErr, disconnectErr)
}
