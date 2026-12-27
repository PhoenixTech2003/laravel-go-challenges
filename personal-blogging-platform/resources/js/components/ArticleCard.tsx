import { articlePageProps, eclipseExcerpt, formatDate } from "@/lib/helpers";
import { Link } from "@inertiajs/react";

export default function ArticleCard({ id, title, publishedAt, excerpt }: { title: string, publishedAt: Date, excerpt: string, id: string }) {
    return (
        <Link prefetch="mount" className="row" href={`/article/${id}`} component="Article" pageProps={articlePageProps({ id, title, excerpt, published_at: publishedAt })}>
            <span className="meta">{formatDate(publishedAt)}</span>
            <div>
                <h2>{title}</h2>
                <p>{eclipseExcerpt(excerpt)}</p>

            </div>
            <svg viewBox="0 0 240 200" aria-hidden="true"><rect width="240" height="200" fill="#ff7433" /><circle cx="240" cy="200" r="36.66666666666667" fill="#1c120c" /><circle cx="240" cy="200" r="83.33333333333334" fill="none" stroke="#1c120c" strokeWidth="33.333333333333336" /><circle cx="240" cy="200" r="150" fill="none" stroke="#1c2fe0" strokeWidth="33.333333333333336" /></svg>
        </Link>
    )
}