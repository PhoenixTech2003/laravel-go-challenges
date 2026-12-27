import DeleteDialog from "@/components/DeleteDialog";
import { formatDate } from "@/lib/helpers";
import { Article } from "@/types";
import { Link } from "@inertiajs/react";

export default function ArticleDetails({ article }: { article: Article }) {
    return (
        <main>
            <div className="wrap"><article className="read">
                <Link prefetch="mount" href="/" component="Index">All articles</Link>
                <h1>{article.title}</h1>
                <p className="meta">{formatDate(article.published_at)}</p>
                <div className="body">{article.excerpt}
                </div>
                <div className="acts"><Link prefetch="mount" className="btn main" href={`/article/${article.id}/edit`} component="Edit">Edit</Link><DeleteDialog id={article.id} /></div>
            </article></div>
        </main>
    )
}