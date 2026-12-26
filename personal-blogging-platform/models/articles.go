package models

import (
	"go.laravel.com/date"
	"go.laravel.com/model"
)

type Articles struct {
	model.Model
	ID          string    `json:"id" db:",default"`
	Title       string    `json:"title" search:"text"`
	Excerpt     string    `json:"excerpt"`
	Author      *string   `json:"author"`
	PublishedAt date.Date `json:"published_at" search:"sortable,filterable"`
}
