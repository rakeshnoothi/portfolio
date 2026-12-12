package config

import (
	"context"
	"log/slog"
	"testing"
)

func TestNewConfigParsesFiberAddress(t *testing.T) {
	t.Setenv("FIBER_ADDRESS", ":3137")

	cfg, err := NewConfig(context.Background())
	if err != nil {
		t.Fatal(err)
	}

	if cfg.Fiber.Address != ":3137" {
		t.Fatalf("Fiber address = %q, want %q", cfg.Fiber.Address, ":3137")
	}
}

func TestNewConfigParsesAppLevel(t *testing.T) {
	tests := []struct {
		name      string
		value     string
		wantLevel slog.Level
		wantErr   bool
	}{
		{name: "debug", value: "debug", wantLevel: slog.LevelDebug},
		{name: "info", value: "info", wantLevel: slog.LevelInfo},
		{name: "warn", value: "warn", wantLevel: slog.LevelWarn},
		{name: "unsupported", value: "trace", wantErr: true},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			t.Setenv("APP_LEVEL", tt.value)

			cfg, err := NewConfig(context.Background())
			if tt.wantErr {
				if err == nil {
					t.Fatal("NewConfig() error = nil, want an error")
				}
				return
			}
			if err != nil {
				t.Fatal(err)
			}
			if cfg.LogLevel != tt.wantLevel {
				t.Errorf("LogLevel = %v, want %v", cfg.LogLevel, tt.wantLevel)
			}
		})
	}
}
