package articles

import (
	"go.laravel.com/date"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
)

type WriteArticle struct {
	Title       string    `json:"title"`
	Article     string    `json:"article"`
	Author      string    `json:"author"`
	PublishedAt date.Date `json:"published_at"`
}

func (f *WriteArticle) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Title, rule.Required, rule.Min(5)),
		rule.Field(&f.Article, rule.Required, rule.Min(20)),
		rule.Field(&f.Author, rule.Min(3)),
		rule.Field(&f.PublishedAt, rule.Required, rule.Date),
	)

}

type ArticleFilters struct {
	Q    string     `json:"q"`
	From *date.Date `json:"from"`
	To   *date.Date `json:"to"`
}

func (f *ArticleFilters) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Q, rule.String),
		rule.Field(&f.From, rule.Date),
		rule.Field(&f.To, rule.Date),
	)
}
