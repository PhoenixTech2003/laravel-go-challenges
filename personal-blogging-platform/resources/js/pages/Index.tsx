import ArticlesSection from "@/components/ArticlesSection";
import EmptyIndexSection from "@/components/EmptyIndex";
import { eclipseExcerpt, formatDate } from "@/lib/helpers";
import { Link } from "@inertiajs/react";




export default function Index({ articles }: { articles: Article[] }) {
    const heroArticle = articles[0]
    const noArticlesAvailable = articles.length === 0

    return (
        <main>
            <div className="hero"><div className="wrap">
                <div className="text">
                    <Link href="article.html"><h1>{heroArticle.title}</h1></Link>
                    <p>{eclipseExcerpt(heroArticle.excerpt)}</p>
                    <p>Latest,{formatDate(heroArticle.published_at)} </p>
                </div>
                <svg viewBox="0 0 240 200" aria-hidden="true"><rect width="240" height="200" fill="#ff7433" /><circle cx="240" cy="200" r="36.66666666666667" fill="#1c120c" /><circle cx="240" cy="200" r="83.33333333333334" fill="none" stroke="#1c120c" stroke-width="33.333333333333336" /><circle cx="240" cy="200" r="150" fill="none" stroke="#1c2fe0" stroke-width="33.333333333333336" /></svg>
            </div></div>
            <div className="wrap">
                <div className="filters">
                    <div className="chips" role="group" aria-label="Filter by tag">
                        <button type="button" className="chip" aria-pressed="true">All</button>
                        <button type="button" className="chip" aria-pressed="false">code</button>
                        <button type="button" className="chip" aria-pressed="false">databases</button>
                        <button type="button" className="chip" aria-pressed="false">life</button>
                        <button type="button" className="chip" aria-pressed="false">projects</button>
                        <button type="button" className="chip" aria-pressed="false">writing</button>
                    </div>
                    <div className="dates">
                        <label htmlFor="from">Published from<input type="date" id="from" /></label>
                        <label htmlFor="to">Published to<input type="date" id="to" /></label>
                        <button className="btn" type="button" disabled>Clear</button>
                    </div>
                </div>

                {noArticlesAvailable ? <EmptyIndexSection /> : <ArticlesSection articles={articles} />}

            </div>
        </main>
    );
}



