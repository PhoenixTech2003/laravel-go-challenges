import { router } from "@inertiajs/react";

export default function ArticlesError({ reloading }: { reloading: boolean }) {
    return (
        <div className="state" role="alert">
            <h2>Couldn't load your articles</h2>
            <p>Something went wrong on our side. Please try again.</p>
            <button className="btn" type="button" disabled={reloading} onClick={() => router.reload({ only: ["articles"] })}>{reloading ? "Trying again" : "Try again"}</button>
        </div>
    )
}
