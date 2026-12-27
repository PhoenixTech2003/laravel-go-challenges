import { Form, Link } from "@inertiajs/react";
import { toast } from "./ui/toast";
import { Article } from "@/types";

interface ArticleForm {
    title: string,
    article: string,
    author: string,
    published_at: Date
}

type ArticleFormProps = {
    title: string,
    toastErrorTitle: string,
    toastErrorDescription: string,
    toastSuccessTitle: string,
    toastSuccessDescription: string,
    action: string,
    method: "post" | "patch"

}

export default function ArticleForm({ props, articleValues }: { props: ArticleFormProps, articleValues?: Article }) {
    const publishedAt = articleValues?.published_at ? new Date(articleValues.published_at).toISOString().split("T")[0] : undefined

    return (
        <div className="wrap"><div className="edit">
            <h1>{props.title}</h1>
            <Form<ArticleForm> action={props.action} method={props.method} onError={() => toast.add({
                title: <>{props.toastErrorTitle}</>,
                type: "error",
                description: <>{props.toastErrorDescription}</>
            })} onSuccess={() => toast.add({
                title: <>{props.toastSuccessTitle}</>,
                type: "success",
                description: <>{props.toastSuccessDescription}</>
            })}>
                {({ errors, processing }) => (
                    <>
                        <div className="stackv">
                            <div>
                                <label htmlFor="title">Title</label>
                                <input id="title" name="title" defaultValue={articleValues?.title} />
                                {errors.title && <p className="text-red-700">{errors.title}</p>}
                            </div>
                            <div>
                                <label htmlFor="article">Article</label>
                                <textarea id="article" defaultValue={articleValues?.excerpt} name="article"></textarea>
                                <p className="hint">Leave a blank line to start a new paragraph.</p>
                                {errors.article && <p className="text-red-700">{errors.article}</p>}
                            </div>
                        </div>
                        <div className="stackv">
                            <div>
                                <label htmlFor="author">Author</label>
                                <input id="author" defaultValue={articleValues?.author} name="author" />
                                {errors.author && <p className="text-red-700">{errors.author}</p>}

                            </div>
                            <div>
                                <label htmlFor="published_at">Publishing date</label>
                                <input type="date" defaultValue={publishedAt} id="published_at" name="published_at" />
                                {errors.published_at && <p className="text-red-700">{errors.published_at}</p>}
                            </div>
                            <div className="acts"><button disabled={processing} className="btn main" type="submit">{processing ? "Publishing article" : "Publish article"}</button><Link prefetch="mount" className="btn" href="/" component="Index">Cancel</Link></div>
                        </div>
                    </>
                )}

            </Form>
        </div></div>
    )
}