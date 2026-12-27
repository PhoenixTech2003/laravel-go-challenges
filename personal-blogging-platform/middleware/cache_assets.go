package middleware

import (
	"net/http"
	"strings"

	"go.laravel.com/web"
)

// CacheAssets lets browsers and Vercel's CDN keep the files Vite builds for a
// year. A file's name changes with its content, so a copy never goes stale.
type CacheAssets struct{}

func (CacheAssets) Handle(r *web.Request, next web.Next) *web.Response {
	res := next(r)
	// A zero status means 200.
	found := res.Status == 0 || res.Status == http.StatusOK
	if found && strings.HasPrefix(r.URL.Path, "/build/assets/") {
		res.Header.Set("Cache-Control", "public, max-age=31536000, s-maxage=31536000, immutable")
	}

	return res
}
