import ArticleForm from "@/components/ArticleForm";

export default function EditArticlePage() {
    return (
        <main>

            <ArticleForm props={{
                title: "Update Article",
                toastErrorTitle: "Failed to update article",
                toastErrorDescription: "We failed to update your article please try again",
                toastSuccessTitle: "Article Updated Successfully",
                toastSuccessDescription: "Your article was updated successfully"
            }} />
        </main>
    )
}