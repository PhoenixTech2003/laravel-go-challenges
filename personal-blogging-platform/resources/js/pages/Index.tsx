export default function Index() {
    return (
        <main>
            <div className="hero"><div className="wrap">
                <div className="text">
                    <a href="article.html"><h1>I deleted half my side project and it got better</h1></a>
                    <p>The settings page had nineteen options. I had used three of them, and I was the only user.</p>
                    <p>Latest, 14 Dec 2026</p>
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
                <a className="row" href="article.html">
                    <span className="meta">14 Dec 2026</span>
                    <div>
                        <h2>I deleted half my side project and it got better</h2>
                        <p>The settings page had nineteen options. I had used three of them, and I was the only user.</p>
                        <p className="meta">projects, code</p>
                    </div>
                    <svg viewBox="0 0 240 200" aria-hidden="true"><rect width="240" height="200" fill="#ff7433" /><circle cx="240" cy="200" r="36.66666666666667" fill="#1c120c" /><circle cx="240" cy="200" r="83.33333333333334" fill="none" stroke="#1c120c" stroke-width="33.333333333333336" /><circle cx="240" cy="200" r="150" fill="none" stroke="#1c2fe0" stroke-width="33.333333333333336" /></svg>
                </a>
                <a className="row" href="article.html">
                    <span className="meta">29 Nov 2026</span>
                    <div>
                        <h2>What a slow database query taught me about indexes</h2>
                        <p>The page was fine with fifty rows. With fifty thousand it felt broken.</p>
                        <p className="meta">code, databases</p>
                    </div>
                    <svg viewBox="0 0 240 200" aria-hidden="true"><rect width="240" height="200" fill="#ff7433" /><circle cx="0" cy="200" r="22" fill="#1c120c" /><circle cx="0" cy="200" r="50" fill="none" stroke="#fff" stroke-width="20" /><circle cx="0" cy="200" r="90" fill="none" stroke="#1c120c" stroke-width="20" /><circle cx="0" cy="200" r="130" fill="none" stroke="#1c2fe0" stroke-width="20" /><circle cx="0" cy="200" r="170" fill="none" stroke="#fff" stroke-width="20" /></svg>
                </a>
                <a className="row" href="article.html">
                    <span className="meta">8 Nov 2026</span>
                    <div>
                        <h2>A small desk is a good editor</h2>
                        <p>There's room on mine htmlFor a laptop, a notebook and one cup. Anything else has to earn its place.</p>
                        <p className="meta">writing</p>
                    </div>
                    <svg viewBox="0 0 240 200" aria-hidden="true"><rect width="240" height="200" fill="#ff7433" /><circle cx="240" cy="200" r="27.500000000000004" fill="#1c120c" /><circle cx="240" cy="200" r="62.5" fill="none" stroke="#1c2fe0" stroke-width="25" /><circle cx="240" cy="200" r="112.5" fill="none" stroke="#fff" stroke-width="25" /><circle cx="240" cy="200" r="162.5" fill="none" stroke="#1c120c" stroke-width="25" /></svg>
                </a>
                <a className="row" href="article.html">
                    <span className="meta">19 Oct 2026</span>
                    <div>
                        <h2>Notes from my first month of running</h2>
                        <p>Week one was mostly walking. Week two was mostly complaining.</p>
                        <p className="meta">life</p>
                    </div>
                    <svg viewBox="0 0 240 200" aria-hidden="true"><rect width="240" height="200" fill="#ff7433" /><circle cx="0" cy="200" r="36.66666666666667" fill="#1c120c" /><circle cx="0" cy="200" r="83.33333333333334" fill="none" stroke="#1c120c" stroke-width="33.333333333333336" /><circle cx="0" cy="200" r="150" fill="none" stroke="#1c2fe0" stroke-width="33.333333333333336" /></svg>
                </a>
                <a className="row" href="article.html">
                    <span className="meta">3 Sept 2026</span>
                    <div>
                        <h2>Naming things, one year later</h2>
                        <p>I reopened some old code and found a function called handleStuff. It handled stuff.</p>
                        <p className="meta">code, writing</p>
                    </div>
                    <svg viewBox="0 0 240 200" aria-hidden="true"><rect width="240" height="200" fill="#ff7433" /><circle cx="240" cy="200" r="22" fill="#1c120c" /><circle cx="240" cy="200" r="50" fill="none" stroke="#fff" stroke-width="20" /><circle cx="240" cy="200" r="90" fill="none" stroke="#1c120c" stroke-width="20" /><circle cx="240" cy="200" r="130" fill="none" stroke="#1c2fe0" stroke-width="20" /><circle cx="240" cy="200" r="170" fill="none" stroke="#fff" stroke-width="20" /></svg>
                </a>
                <a className="row" href="article.html">
                    <span className="meta">16 Aug 2026</span>
                    <div>
                        <h2>Why I'm starting a blog</h2>
                        <p>I keep solving the same problems twice because I never write down the first answer.</p>
                        <p className="meta">life, writing</p>
                    </div>
                    <svg viewBox="0 0 240 200" aria-hidden="true"><rect width="240" height="200" fill="#ff7433" /><circle cx="0" cy="200" r="27.500000000000004" fill="#1c120c" /><circle cx="0" cy="200" r="62.5" fill="none" stroke="#1c2fe0" stroke-width="25" /><circle cx="0" cy="200" r="112.5" fill="none" stroke="#fff" stroke-width="25" /><circle cx="0" cy="200" r="162.5" fill="none" stroke="#1c120c" stroke-width="25" /></svg>
                </a>
            </div>
        </main>
    );
}



