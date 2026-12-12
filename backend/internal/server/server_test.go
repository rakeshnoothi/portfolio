package server

import (
	"context"
	"io"
	"net/http"
	"net/http/httptest"
	"testing"
	"time"
)

func TestNewRegistersHomeRoute(t *testing.T) {
	server, err := New(context.Background(), "")
	if err != nil {
		t.Fatal(err)
	}

	response, err := server.app.Test(httptest.NewRequest(http.MethodGet, "/", nil))
	if err != nil {
		t.Fatal(err)
	}
	defer response.Body.Close()

	body, err := io.ReadAll(response.Body)
	if err != nil {
		t.Fatal(err)
	}
	if response.StatusCode != http.StatusOK {
		t.Fatalf("status = %d, want %d", response.StatusCode, http.StatusOK)
	}
	if string(body) != "Hello, World!" {
		t.Fatalf("body = %q, want %q", body, "Hello, World!")
	}
}

func TestNewParsesFiberConfig(t *testing.T) {
	t.Setenv("FIBER_ADDRESS", ":3137")
	t.Setenv("FIBER_CONCURRENCY", "12")
	t.Setenv("FIBER_READ_TIMEOUT", "3s")

	server, err := New(context.Background(), "test-app")
	if err != nil {
		t.Fatal(err)
	}

	cfg := server.Settings()
	if cfg.Address != ":3137" {
		t.Errorf("Address = %q, want %q", cfg.Address, ":3137")
	}
	if cfg.Concurrency != 12 {
		t.Errorf("Concurrency = %d, want 12", cfg.Concurrency)
	}
	if cfg.ReadTimeout != 3*time.Second {
		t.Errorf("ReadTimeout = %s, want 3s", cfg.ReadTimeout)
	}
	if cfg.FiberConfig.AppName != "test-app" {
		t.Errorf("Fiber app name = %q, want %q", cfg.FiberConfig.AppName, "test-app")
	}
}
