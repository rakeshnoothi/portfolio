package app

import (
	"io"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/rakeshnoothi/portfolio/internal/config"
)

func TestNewServerRegistersHomeRoute(t *testing.T) {
	server := newServer(&config.Config{})

	response, err := server.Test(httptest.NewRequest(http.MethodGet, "/", nil))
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
