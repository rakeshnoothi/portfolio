package main

import (
	"context"
	"log"

	"os"
	"os/signal"
	"syscall"

	"github.com/gofiber/fiber/v3"
	"github.com/joho/godotenv"
	"github.com/rakeshnoothi/portfolio/internal/config"
)

func main() {
	if err := godotenv.Load(); err != nil {
		log.Fatalf("Error loading the .env file: %v", err)
	}

	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()

	// Load environment variables
	appConfig := config.NewConfig(ctx)

	app := fiber.New(appConfig.Fiber.Config)

	app.Get("/", func(c fiber.Ctx) error {
		return c.SendString("Hello, World!")
	})

	if err := app.Listen(appConfig.Fiber.Address, appConfig.Fiber.ListenConfig); err != nil {
		log.Fatal(err)
	}

}
