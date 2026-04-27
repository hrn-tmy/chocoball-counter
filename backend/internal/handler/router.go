package handler

import (
	"log/slog"
	"net/http"
	"time"
)

func NewRouter(
	recordHandler *RecordHandler,
	nicknameHandler *NicknameHandler,
	flavorHandler *FlavorHandler,
) http.Handler {
	mux := http.NewServeMux()

	mux.HandleFunc("GET /records/summary", recordHandler.Summary)
	mux.HandleFunc("GET /records", recordHandler.List)
	mux.HandleFunc("POST /records", recordHandler.Create)
	mux.HandleFunc("PUT /records/{id}", recordHandler.Update)
	mux.HandleFunc("DELETE /records/{id}", recordHandler.Delete)

	mux.HandleFunc("GET /nicknames", nicknameHandler.List)
	mux.HandleFunc("GET /flavors", flavorHandler.List)

	return corsMiddleware(requestLogger(mux))
}

func corsMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "http://localhost:3000")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		next.ServeHTTP(w, r)
	})
}

func requestLogger(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		start := time.Now()
		rw := &responseWriter{ResponseWriter: w, status: http.StatusOK}
		next.ServeHTTP(rw, r)
		slog.Info("request",
			"method", r.Method,
			"path", r.URL.Path,
			"status", rw.status,
			"latency_ms", time.Since(start).Milliseconds(),
		)
	})
}

type responseWriter struct {
	http.ResponseWriter
	status int
}

func (rw *responseWriter) WriteHeader(status int) {
	rw.status = status
	rw.ResponseWriter.WriteHeader(status)
}
