import ArticleForm from "@/components/ArticleForm";
import { ArticleFormSkeleton } from "@/components/Skeletons";
import { Article } from "@/types";

export default function EditArticlePage({ article }: { article?: Article }) {
    if (!article) {
        return <main><ArticleFormSkeleton title="Update Article" /></main>
    }

    return (
        <main>

            <ArticleForm
                props={{
                    title: "Update Article",
                    toastErrorTitle: "Failed to update article",
                    toastErrorDescription: "We failed to update your article please try again",
                    toastSuccessTitle: "Article Updated Successfully",
                    toastSuccessDescription: "Your article was updated successfully",
                    action: `/article/${article.id}/edit`,
                    method: "patch"
                }}
                articleValues={article}
            />
        </main>
    )
}