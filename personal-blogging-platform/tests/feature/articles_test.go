package feature_test

import (
	"testing"
	"uuid"

	"app/tests"
)

func TestTheArticlesIndexRenders(t *testing.T) {
	client := tests.New(t)

	client.Get("/").AssertOK().AssertInertia("Index")
}

func TestEditingAMissingArticleReturnsNotFound(t *testing.T) {
	client := tests.New(t)

	client.Get("/article/" + uuid.NewV4().String() + "/edit").AssertNotFound()
}
