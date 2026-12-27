package migrations

import "go.laravel.com/db"

var All = []db.Migration{
	{Name: "0001_01_01_000000_create_users_table", Run: createUsersTable},
	{Name: "0001_01_01_000001_create_sessions_table", Run: createSessionsTable},
	{Name: "0001_01_01_000002_create_cache_table", Run: createCacheTable},
	{Name: "0001_01_01_000003_create_jobs_table", Run: createJobsTable},
	{Name: "2026_12_22_161830_create_articles_table", Run: createArticlesTable},
	{Name: "2026_12_24_155715_alter_article_id_to_have_default_value", Run: alterArticleIdToHaveDefaultValue},
	{Name: "2026_12_27_133452_alter_article_excerpt_to_be_text", Run: alterArticleExcerptToBeText},
}
