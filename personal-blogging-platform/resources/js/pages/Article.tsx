export default function ArticleDetails() {
    return (
        <main>
            <div className="wrap"><article className="read">
                <a href="index.html">All articles</a>
                <h1>I deleted half my side project and it got better</h1>
                <p className="meta">14 Dec 2026, projects, code</p>
                <div className="body">
                    <p>The settings page had nineteen options. I had used three of them, and I was the only user.</p>
                    <p>So I spent a Saturday removing things. Each time I took out a feature, two bugs went with it. By the evening the whole app fitted in my head again.</p>
                    <p>The rule I'm keeping: if I can't remember why something is there, it goes on a list. If nobody asks about it for a month, it goes.</p>
                </div>
                <div className="acts"><a className="btn main" href="edit.html">Edit</a><a className="btn bad" href="article-delete.html">Delete</a></div>
            </article></div>
        </main>
    )
}