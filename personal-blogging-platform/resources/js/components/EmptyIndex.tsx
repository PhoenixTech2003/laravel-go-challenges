import { Link } from "@inertiajs/react";


export default function EmptyIndexSection() {
    return (
        <div className="state">
            <h2>Nothing published yet</h2>
            <Link prefetch="mount" className="btn main" href="/write" component="Write">Write your first article</Link>
        </div>
    )
}