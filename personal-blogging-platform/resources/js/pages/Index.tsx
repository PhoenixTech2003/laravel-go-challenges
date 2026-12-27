import ArticlesSection from "@/components/ArticlesSection";
import EmptyHero from "@/components/EmptyHero";
import EmptyIndexSection from "@/components/EmptyIndex";
import Hero from "@/components/Hero";
import SearchBar from "@/components/SearchBar";
import { Article } from "@/types";

export default function Index({ articles, latestArticle }: { articles: Article[], latestArticle: Article[] }) {
    const noArticlesAvailable = articles.length === 0
    const noLatestArticleAvailable = latestArticle.length === 0
    const heroArticle = noLatestArticleAvailable ? null : latestArticle[0]

    return (
        <main>
            {heroArticle ? <Hero id={heroArticle.id} title={heroArticle.title} excerpt={heroArticle.excerpt} publishedAt={heroArticle.published_at} /> : <EmptyHero />}
            <div className="wrap">
                <SearchBar />

                {noArticlesAvailable ? <EmptyIndexSection /> : <ArticlesSection articles={articles} />}

            </div>
        </main>
    );
}



