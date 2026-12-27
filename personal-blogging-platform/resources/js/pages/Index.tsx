import ArticlesError from "@/components/ArticlesError";
import ArticlesSection from "@/components/ArticlesSection";
import EmptyHero from "@/components/EmptyHero";
import EmptyIndexSection from "@/components/EmptyIndex";
import Hero from "@/components/Hero";
import SearchBar from "@/components/SearchBar";
import { ArticlesSkeleton, HeroSkeleton } from "@/components/Skeletons";
import { Article } from "@/types";
import { Deferred } from "@inertiajs/react";

// Both props are missing while an instant visit waits for the server.
export default function Index({ articles, latestArticle }: { articles?: Article[], latestArticle?: Article[] }) {
    return (
        <main>
            <LatestArticle latestArticle={latestArticle} />
            <div className="wrap">
                <SearchBar />

                <Deferred data="articles" fallback={<ArticlesSkeleton />} rescue={({ reloading }) => <ArticlesError reloading={reloading} />}>
                    {({ reloading }) => (
                        <div aria-busy={reloading} className={reloading ? "opacity-50 transition-opacity" : "transition-opacity"}>
                            {articles?.length ? <ArticlesSection articles={articles} /> : <EmptyIndexSection />}
                        </div>
                    )}
                </Deferred>
            </div>
        </main>
    );
}

function LatestArticle({ latestArticle }: { latestArticle?: Article[] }) {
    if (!latestArticle) {
        return <HeroSkeleton />
    }

    const [article] = latestArticle
    if (!article) {
        return <EmptyHero />
    }

    return <Hero id={article.id} title={article.title} excerpt={article.excerpt} publishedAt={article.published_at} />
}
