package factories

import (
	"uuid"

	"go.laravel.com/date"
	"go.laravel.com/factory"

	"app/models"
)

var Article = factory.New(func(fake *factory.Faker) models.Articles {
	return models.Articles{
		ID:          uuid.NewV4().String(),
		Title:       fake.Sentence(),
		Excerpt:     fake.Paragraph(),
		PublishedAt: date.Of(fake.Now()),
	}
})
