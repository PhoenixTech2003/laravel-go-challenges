import { Form } from "@inertiajs/react"

interface ArticleForm {
    title: string,
    article: string,
    author: string,
    publishedAt: Date
}

export default function Write() {
    return (
        <main>
            <div className="wrap"><div className="edit">
                <h1>New article</h1>
                <Form<ArticleForm> action="/write" method="post">
                    {({ errors, processing }) => (
                        <>
                            <div className="stackv">
                                <div>
                                    <label htmlFor="title">Title</label>
                                    <input id="title" name="title" />
                                    {errors.title && <p className="text-red-700">{errors.title}</p>}
                                </div>
                                <div>
                                    <label htmlFor="article">Article</label>
                                    <textarea id="article" name="article"></textarea>
                                    <p className="hint">Leave a blank line to start a new paragraph.</p>
                                    {errors.article && <p className="text-red-700">{errors.article}</p>}
                                </div>
                            </div>
                            <div className="stackv">
                                <div>
                                    <label htmlFor="author">Author</label>
                                    <input id="author" name="author" />
                                    {errors.author && <p className="text-red-700">{errors.author}</p>}

                                </div>
                                <div>
                                    <label htmlFor="published_at">Publishing date</label>
                                    <input type="date" id="published_at" name="published_at" value="2026-12-24" />
                                    {errors.publishedAt && <p className="text-red-700">{errors.publishedAt}</p>}
                                </div>
                                <div className="acts"><button disabled={processing} className="btn main" type="submit">{processing ? "Publishing article" : "Publish article"}</button><a className="btn" href="index.html">Cancel</a></div>
                            </div>
                        </>
                    )}

                </Form>
            </div></div>
        </main>
    )
}