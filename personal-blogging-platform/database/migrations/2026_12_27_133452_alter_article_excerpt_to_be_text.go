package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func alterArticleExcerptToBeText(ctx context.Context) error {
	return schema.Alter(ctx, "articles", func(table *schema.Blueprint) {
		table.Text("excerpt").Change()
	})
}
