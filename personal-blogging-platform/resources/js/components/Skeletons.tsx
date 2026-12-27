export function HeroSkeleton() {
    return (
        <div className="hero"><div className="wrap">
            <div className="text" role="status" aria-label="Loading latest article">
                <div className="bone h-12 w-11/12" />
                <div className="bone h-12 w-2/3" />
                <div className="bone w-3/4" />
            </div>
            <svg viewBox="0 0 240 200" aria-hidden="true"><rect width="240" height="200" fill="#ff7433" /><circle cx="240" cy="200" r="36.66666666666667" fill="#1c120c" /><circle cx="240" cy="200" r="83.33333333333334" fill="none" stroke="#1c120c" strokeWidth="33.333333333333336" /><circle cx="240" cy="200" r="150" fill="none" stroke="#1c2fe0" strokeWidth="33.333333333333336" /></svg>
        </div></div>
    )
}

export function ArticlesSkeleton() {
    return (
        <div role="status" aria-label="Loading articles">
            {[1, 2, 3, 4].map((row) => (
                <div className="row" key={row}>
                    <div className="bone w-24" />
                    <div>
                        <div className="bone h-7 w-3/5" />
                        <div className="bone w-11/12" />
                    </div>
                    <div className="bone h-20" />
                </div>
            ))}
        </div>
    )
}

export function ArticleFormSkeleton({ title }: { title: string }) {
    return (
        <div className="wrap"><div className="edit">
            <h1>{title}</h1>
            <div className="fields" role="status" aria-label="Loading article">
                <div className="stackv">
                    <div className="bone h-12" />
                    <div className="bone h-80" />
                </div>
                <div className="stackv">
                    <div className="bone h-12" />
                    <div className="bone h-12" />
                    <div className="bone h-12" />
                </div>
            </div>
        </div></div>
    )
}
