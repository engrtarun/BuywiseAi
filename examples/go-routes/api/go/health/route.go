package route

import (
	"encoding/json"
	"net/http"
	"time"
)

func GET(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store")
	_ = json.NewEncoder(w).Encode(map[string]string{
		"status":    "ok",
		"runtime":   "go",
		"timestamp": time.Now().UTC().Format(time.RFC3339),
	})
}
