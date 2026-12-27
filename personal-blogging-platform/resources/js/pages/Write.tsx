import ArticleForm from "@/components/ArticleForm"

export default function Write() {
    return (
        <main>
            <ArticleForm props={{
                title: "New Article",
                toastErrorTitle: "Failed to create article",
                toastErrorDescription: "Please verify your submission and submit once again",
                toastSuccessTitle: "Article created successfully",
                toastSuccessDescription: "Your article has been created Successfully",
                action: "/write",
                method: "post"
            }} />
        </main>
    )
}