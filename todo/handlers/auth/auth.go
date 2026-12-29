package auth

import (
	"go.laravel.com/inertia"
	"go.laravel.com/web"
)

func SignUpShow(r *web.Request) *web.Response {
	return inertia.Render("SignUp")
}
