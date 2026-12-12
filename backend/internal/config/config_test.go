package config

import (
	"context"
	"testing"
)

func TestNewConfigParsesFiberAddress(t *testing.T) {
	t.Setenv("FIBER_ADDRESS", ":3137")

	cfg := NewConfig(context.Background())

	if cfg.Fiber.Address != ":3137" {
		t.Fatalf("Fiber address = %q, want %q", cfg.Fiber.Address, ":3137")
	}
}
