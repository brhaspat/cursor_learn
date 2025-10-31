package models

type Video struct {
	ID          string `json:"id"`
	Title       string `json:"title"`
	Description string `json:"description"`
	S3URL       string `json:"s3_url"`
}