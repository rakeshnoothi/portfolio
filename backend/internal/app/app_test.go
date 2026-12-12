package app

import (
	"context"
	"io"
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestNewAppRegistersHomeRoute(t *testing.T) {
	t.Setenv("APP_LEVEL", "info")

	application, err := NewApp(context.Background())
	if err != nil {
		t.Fatal(err)
	}

	response, err := application.server.Test(httptest.NewRequest(http.MethodGet, "/", nil))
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
