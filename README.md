# Laravel for Go Challenges

I'm learning [Laravel for Go](https://laravel.com/go/docs) by building backend project challenges with it. Each challenge is a self-contained application in its own folder, with its own README covering the brief, what I built and how to run it.

## Challenges

| # | Challenge | Difficulty | What it covers | Status |
| --- | --- | --- | --- | --- |
| 1 | [Personal Blogging Platform](personal-blogging-platform) | Easy | CRUD, PostgreSQL, validation, search and date filters, Inertia + React UI | Completed |

### 1. Personal Blogging Platform

The brief was a RESTful API for a personal blog: list, view, create, update and delete articles, with filters on the list. I built those operations as a full-stack app with an Inertia and React UI, including title search and a publishing date filter.

[Read more](personal-blogging-platform/README.md)

## Running a challenge

You need Go 1.27+, Node.js, PostgreSQL and the [Laravel CLI](https://laravel.com/go/docs/installation).

```shell
git clone https://github.com/PhoenixTech2003/laravel-go-challenges.git
cd laravel-go-challenges/personal-blogging-platform
```

Then follow the setup steps in that challenge's README.
