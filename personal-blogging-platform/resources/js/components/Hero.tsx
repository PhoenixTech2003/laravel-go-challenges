import { articlePageProps, eclipseExcerpt, formatDate } from "@/lib/helpers";
import { Link } from "@inertiajs/react";

export default function Hero({ id, title, excerpt, publishedAt }: { title: string, excerpt: string, publishedAt: Date, id: string }) {
    return (
        <div className="hero"><div className="wrap">
            <div className="text">
                <Link prefetch="mount" href={`/article/${id}`} component="Article" pageProps={articlePageProps({ id, title, excerpt, published_at: publishedAt })}><h1>{title}</h1></Link>
                <p>{eclipseExcerpt(excerpt)}</p>
                <p>Latest,{formatDate(publishedAt)} </p>
            </div>
            <svg viewBox="0 0 240 200" aria-hidden="true"><rect width="240" height="200" fill="#ff7433" /><circle cx="240" cy="200" r="36.66666666666667" fill="#1c120c" /><circle cx="240" cy="200" r="83.33333333333334" fill="none" stroke="#1c120c" strokeWidth="33.333333333333336" /><circle cx="240" cy="200" r="150" fill="none" stroke="#1c2fe0" strokeWidth="33.333333333333336" /></svg>
        </div></div>
    )
}