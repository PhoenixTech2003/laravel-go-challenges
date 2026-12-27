package feature_test

import (
	"testing"
	"uuid"

	"go.laravel.com/factory"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func TestTheArticlesIndexRenders(t *testing.T) {
	client := tests.New(t)

	client.Get("/").AssertOK().AssertInertia("Index")
}

func TestEditingAMissingArticleReturnsNotFound(t *testing.T) {
	client := tests.New(t)

	client.Get("/article/" + uuid.NewV4().String() + "/edit").AssertNotFound()
}

func TestTheFirstLoadIncludesTheArticles(t *testing.T) {
	client := tests.New(t)
	article := client.Create(factories.Article)

	client.Get("/").
		AssertProp("latestArticle.0.id", article.ID).
		AssertProp("articles.0.id", article.ID)
}

func TestInAppVisitsDeferTheArticles(t *testing.T) {
	client := tests.New(t)
	article := client.Create(factories.Article)

	client.Get("/").Reload().
		AssertProp("latestArticle.0.id", article.ID).
		AssertDeferred("articles").
		AssertPropMissing("articles").
		LoadDeferredProps().
		AssertProp("articles.0.id", article.ID)
}

func TestPrefetchingTheArticlesIndexIncludesTheList(t *testing.T) {
	client := tests.New(t)
	article := client.Create(factories.Article)

	client.WithHeader("Purpose", "prefetch").Get("/").Reload().AssertProp("articles.0.id", article.ID)
}

func TestFilteringArticlesByTitle(t *testing.T) {
	client := tests.New(t)
	match := client.Create(factories.Article.State(titled("Learning Go")))
	client.Create(factories.Article.State(titled("Baking bread")))

	client.Get("/?q=learning").
		AssertPropCount("articles", 1).
		AssertProp("articles.0.id", match.ID)
}

func titled(title string) func(*factory.Faker, *models.Articles) {
	return func(_ *factory.Faker, article *models.Articles) {
		article.Title = title
	}
}
