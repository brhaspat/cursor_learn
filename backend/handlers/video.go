package handlers

import (
	"encoding/json"
	"net/http"
	"backend/models"
	"backend/utils"
)

// GET /api/videos
func VideosHandler(w http.ResponseWriter, r *http.Request) {
	if r.Method == http.MethodGet {
		// Example: Return dummy video list
		videos := []models.Video{
			{ID: "1", Title: "Sample Video", Description: "First video", S3URL: "https://your-s3-url/video1.mp4"},
		}
		json.NewEncoder(w).Encode(videos)
		return
	}
	http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
}

// POST /api/upload-url
func UploadURLHandler(w http.ResponseWriter, r *http.Request) {
	if r.Method == http.MethodPost {
		// Parse request, e.g., get filename from frontend
		var req struct{ Filename string }
		json.NewDecoder(r.Body).Decode(&req)
		url, err := utils.GeneratePresignedUploadURL(req.Filename)
		if err != nil {
			http.Error(w, "Error generating upload URL", http.StatusInternalServerError)
			return
		}
		json.NewEncoder(w).Encode(map[string]string{"url": url})
		return
	}
	http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
}