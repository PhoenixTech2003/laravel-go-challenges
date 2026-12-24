package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createArticlesTable(ctx context.Context) error {
	return schema.Create(ctx, "articles", func(table *schema.Blueprint) {
		table.UUID("id").Primary()
		table.String("title")
		table.String("excerpt").Nullable()
		table.String("author").Nullable()
		table.Timestamp("published_at")

	})
}
