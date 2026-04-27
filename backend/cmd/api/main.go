package main

import (
	"context"
	"log/slog"
	"net/http"
	"os"

	"github.com/hrn-tmy/chocoball-counter/internal/handler"
	"github.com/hrn-tmy/chocoball-counter/internal/infrastructure/persistence"
	"github.com/hrn-tmy/chocoball-counter/internal/usecase"
)

func main() {
	logger := slog.New(slog.NewJSONHandler(os.Stdout, nil))
	slog.SetDefault(logger)

	ctx := context.Background()

	pool, err := persistence.NewPool(ctx)
	if err != nil {
		slog.Error("failed to connect to database", "error", err)
		os.Exit(1)
	}
	defer pool.Close()
	slog.Info("database connected")

	recordRepo := persistence.NewRecordRepository(pool)
	nicknameRepo := persistence.NewNicknameRepository(pool)
	flavorRepo := persistence.NewFlavorRepository(pool)

	recordUsecase := usecase.NewRecordUsecase(recordRepo)
	nicknameUsecase := usecase.NewNicknameUsecase(nicknameRepo)
	flavorUsecase := usecase.NewFlavorUsecase(flavorRepo)

	recordHandler := handler.NewRecordHandler(recordUsecase)
	nicknameHandler := handler.NewNicknameHandler(nicknameUsecase)
	flavorHandler := handler.NewFlavorHandler(flavorUsecase)

	router := handler.NewRouter(recordHandler, nicknameHandler, flavorHandler)

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	slog.Info("server starting", "port", port)
	if err := http.ListenAndServe(":"+port, router); err != nil {
		slog.Error("server error", "error", err)
		os.Exit(1)
	}
}
