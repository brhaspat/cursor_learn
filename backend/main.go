package main

import (
	"log"
	"net/http"
	"backend/handlers"
)

func main() {
	http.HandleFunc("/api/videos", handlers.VideosHandler)
	http.HandleFunc("/api/upload-url", handlers.UploadURLHandler)

	log.Println("Backend server running on http://localhost:8080")
	log.Fatal(http.ListenAndServe(":8080", nil))
}