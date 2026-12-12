package db

import "testing"

func TestNewConfigReadsMongoSettings(t *testing.T) {
	t.Setenv("DB_URI", "mongodb://localhost:27017")
	t.Setenv("DB_NAME", "portfolio")
	t.Setenv("DB_USERNAME", "test-user")
	t.Setenv("DB_PASSWORD", "test-password")

	cfg, err := NewConfig()
	if err != nil {
		t.Fatal(err)
	}

	if cfg.URI != "mongodb://localhost:27017" {
		t.Errorf("URI = %q, want %q", cfg.URI, "mongodb://localhost:27017")
	}
	if cfg.Database != "portfolio" {
		t.Errorf("Database = %q, want %q", cfg.Database, "portfolio")
	}
	if cfg.Username != "test-user" || cfg.Password != "test-password" {
		t.Error("credentials were not parsed")
	}
}

func TestNewConfigRequiresDatabaseName(t *testing.T) {
	t.Setenv("DB_URI", "mongodb://localhost:27017")
	t.Setenv("DB_NAME", "")
	t.Setenv("DB_USERNAME", "")
	t.Setenv("DB_PASSWORD", "")

	if _, err := NewConfig(); err == nil {
		t.Fatal("NewConfig() error = nil, want missing database name error")
	}
}

func TestNewConfigRequiresCredentialPair(t *testing.T) {
	t.Setenv("DB_URI", "mongodb://localhost:27017")
	t.Setenv("DB_NAME", "portfolio")
	t.Setenv("DB_USERNAME", "test-user")
	t.Setenv("DB_PASSWORD", "")

	if _, err := NewConfig(); err == nil {
		t.Fatal("NewConfig() error = nil, want incomplete credential error")
	}
}
