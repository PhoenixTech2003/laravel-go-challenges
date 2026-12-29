package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createTasksTable(ctx context.Context) error {
	return schema.Create(ctx, "tasks", func(table *schema.Blueprint) {
		table.UUID("id").Primary()
		table.ForeignID("user_id").Constrained().CascadeOnDelete()
		table.Text("title")
		table.Enum("status", "completed", "pending", "in_progress").Default("pending")
		table.Timestamp("created_at")
		table.Timestamp("updated_at")
	})
}
