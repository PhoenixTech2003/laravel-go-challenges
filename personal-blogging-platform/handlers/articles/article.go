package articles

import (
	"app/models"
	"fmt"
	"uuid"

	"go.laravel.com/db"
	"go.laravel.com/head"
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/search"
	"go.laravel.com/web"
)

func Index(r *web.Request) *web.Response {
	params, err := r.Query[ArticleFilters]()
	if err != nil {
		return web.Fail(err)
	}

	latestArticle := model.Query[models.Articles]().Latest("published_at").Limit(1)
	articles := search.Query[models.Articles](params.Q)
	if params.From != nil && params.To != nil {
		articles = articles.WhereGe("published_at", params.From).WhereLe("published_at", params.To)
	}

	head.Merge(r, head.Head{Title: "Blog app"})

	props := inertia.Props{
		"latestArticle": latestArticle.Get,
		"articles":      inertia.Lazy(articles.Get).Rescue(),
	}
	// Only in-app visits show the skeleton. A first load would wait for another
	// round trip, and a prefetch already runs in the background.
	if r.Header.Get("X-Inertia") != "" && !r.IsPrefetch() {
		props["articles"] = inertia.Defer(articles.Get).Rescue()
	}

	return inertia.Render("Index", props)
}

func Write(r *web.Request) *web.Response {
	head.Merge(r, head.Head{Title: "Blog app | New Blog"})
	return inertia.Render("Write")
}

func Create(r *web.Request) *web.Response {
	form, err := r.Validate[WriteArticle]()
	if err != nil {
		return web.Fail(err)
	}

	article := models.Articles{ID: uuid.NewV4().String(), Title: form.Title, Author: &form.Author, PublishedAt: form.PublishedAt, Excerpt: form.Article}
	if err := model.Create(r, &article); err != nil {
		return web.Fail(err)
	}

	return web.Redirect("/")
}

func Show(r *web.Request) *web.Response {
	article, err := model.FromRoute[models.Articles](r, "id")
	if err != nil {
		return web.Fail(err)
	}
	head.Merge(r, head.Head{Title: fmt.Sprintf("Blog app | %v", article.Title)})
	return inertia.Render("Article", inertia.Props{
		"article": article,
	})
}

func Delete(r *web.Request) *web.Response {
	article, err := model.FromRoute[models.Articles](r, "id")
	if err != nil {
		return web.Fail(err)
	}
	if err := model.Delete(r, &article); err != nil {
		return web.Fail(err)
	}
	return web.Redirect("/")
}

func Edit(r *web.Request) *web.Response {
	article, err := model.FromRoute[models.Articles](r, "id")
	if err != nil {
		return web.Fail(err)
	}

	head.Merge(r, head.Head{Title: "Blog app | Edit"})

	return inertia.Render("Edit", inertia.Props{
		"article": article,
	})
}

func Update(r *web.Request) *web.Response {
	article, err := model.FromRoute[models.Articles](r, "id")
	if err != nil {
		return web.Fail(err)
	}

	form, err := r.Validate[WriteArticle]()
	if err != nil {
		return web.Fail(err)
	}

	updateValues := db.Values{"title": form.Title, "author": form.Author, "excerpt": form.Article, "published_at": form.PublishedAt}
	if err := model.Update(r, &article, updateValues); err != nil {
		return web.Fail(err)
	}

	return web.Redirect("/")
}
