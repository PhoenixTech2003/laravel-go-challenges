package articles

import (
	"app/models"

	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"
)

func Index(r *web.Request) *web.Response {
	return inertia.Render("Index")
}

func Write(r *web.Request) *web.Response {
	return inertia.Render("Write")
}

func Create(r *web.Request) *web.Response {
	form, err := r.Validate[WriteArticle]()
	if err != nil {
		return web.Fail(err)
	}

	article := models.Articles{Title: form.Title, Author: &form.Author, PublishedAt: form.PublishedAt, Excerpt: form.Article}
	if err := model.Create(r, &article); err != nil {
		web.Fail(err)
	}

	return web.Redirect("/")
}
