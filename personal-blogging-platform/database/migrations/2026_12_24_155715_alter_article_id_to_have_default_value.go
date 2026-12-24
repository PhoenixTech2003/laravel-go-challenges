package migrations

import (
	"context"
	"uuid"

	"go.laravel.com/schema"
)

func alterArticleIdToHaveDefaultValue(ctx context.Context) error {
	return schema.Alter(ctx, "articles", func(table *schema.Blueprint) {
		table.UUID("id").Default(uuid.New().String()).Change()
	})
}
