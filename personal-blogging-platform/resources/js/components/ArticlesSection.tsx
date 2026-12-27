import { Article } from "@/types"
import ArticleCard from "./ArticleCard"

export default function ArticlesSection({ articles }: { articles: Article[] }) {
    return (
        articles.map((article) => {
            return (

                <ArticleCard key={article.id} id={article.id} title={article.title} publishedAt={article.published_at} excerpt={article.excerpt} />
            )
        })
    )
}