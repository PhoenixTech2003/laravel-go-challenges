import { eclipseExcerpt, formatDate } from "@/lib/helpers";

export default function ArticleCard({ title, publishedAt, excerpt }: { title: string, publishedAt: Date, excerpt: string }) {
    return (
        <a className="row" href="article.html">
            <span className="meta">{formatDate(publishedAt)}</span>
            <div>
                <h2>{title}</h2>
                <p>{eclipseExcerpt(excerpt)}</p>

            </div>
            <svg viewBox="0 0 240 200" aria-hidden="true"><rect width="240" height="200" fill="#ff7433" /><circle cx="240" cy="200" r="36.66666666666667" fill="#1c120c" /><circle cx="240" cy="200" r="83.33333333333334" fill="none" stroke="#1c120c" stroke-width="33.333333333333336" /><circle cx="240" cy="200" r="150" fill="none" stroke="#1c2fe0" stroke-width="33.333333333333336" /></svg>
        </a>
    )
}