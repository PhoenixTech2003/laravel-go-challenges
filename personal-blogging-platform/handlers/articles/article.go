package articles

import (
	"app/models"
	"context"

	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/search"
	"go.laravel.com/task"
	"go.laravel.com/web"
)

func Index(r *web.Request) *web.Response {

	latestArticle, articles, err := task.Both(r,
		func(ctx context.Context) ([]models.Articles, error) {
			return model.Query[models.Articles]().Latest("published_at").Limit(1).Get(ctx)
		}, func(ctx context.Context) ([]models.Articles, error) {
			return search.Query[models.Articles]("x").Latest("published_at").Get(ctx)
		})

	if err != nil {
		return web.Fail(err)
	}
	return inertia.Render("Index", inertia.Props{
		"articles":      articles,
		"latestArticle": latestArticle,
	})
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
