package routes

import (
	"net/http"

	"go.laravel.com/config"
	"go.laravel.com/routing"
	"go.laravel.com/web"

	"app/handlers/articles"
)

func Web(route *routing.Router, cfg *config.Config) {
	route.Get("/", articles.Index)
	route.Get("/write", articles.Write)
	route.Post("/write", articles.Create)
	route.Get("/article/{id}", articles.Show)
	route.Delete("/article/{id}", articles.Delete)
	route.Get("article/{id}/edit", articles.Edit)
	route.Patch("article/{id}/edit", articles.Update)

	route.Fallback(func(*web.Request) *web.Response {
		return web.Abort(http.StatusNotFound)
	})
}
