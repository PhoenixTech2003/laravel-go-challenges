package feature_test

import (
	"net/http"
	"net/http/httptest"
	"testing"

	"go.laravel.com/web"

	"app/middleware"
)

func TestOnlyBuiltAssetsAreCachedForAYear(t *testing.T) {
	const year = "public, max-age=31536000, s-maxage=31536000, immutable"

	for _, test := range []struct {
		path   string
		status int
		want   string
	}{
		{"/build/assets/app-abc123.js", http.StatusOK, year},
		{"/build/assets/missing.js", http.StatusNotFound, ""},
		{"/", http.StatusOK, ""},
	} {
		r := &web.Request{Request: httptest.NewRequest(http.MethodGet, test.path, nil)}
		res := middleware.CacheAssets{}.Handle(r, func(*web.Request) *web.Response {
			return &web.Response{Status: test.status, Header: http.Header{}}
		})

		if got := res.Header.Get("Cache-Control"); got != test.want {
			t.Errorf("%s (%d): Cache-Control = %q, want %q", test.path, test.status, got, test.want)
		}
	}
}
