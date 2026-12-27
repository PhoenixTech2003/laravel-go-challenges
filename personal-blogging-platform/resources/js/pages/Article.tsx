import { formatDate } from "@/lib/helpers";
import { Article } from "@/types";
import { Link } from "@inertiajs/react";

export default function ArticleDetails({ article }: { article: Article }) {
    return (
        <main>
            <div className="wrap"><article className="read">
                <Link href="/">All articles</Link>
                <h1>{article.title}</h1>
                <p className="meta">{formatDate(article.published_at)}</p>
                <div className="body">{article.excerpt}
                </div>
                <div className="acts"><a className="btn main" href="edit.html">Edit</a><a className="btn bad" href="article-delete.html">Delete</a></div>
            </article></div>
        </main>
    )
}