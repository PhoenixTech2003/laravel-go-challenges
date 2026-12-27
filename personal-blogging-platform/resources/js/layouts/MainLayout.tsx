import { Link } from "@inertiajs/react";
import { ReactNode } from "react";
import { NuqsAdapter } from '@/lib/nuqs-inertia-adapter'
import { Toaster } from "@/components/ui/toast";

export default function Layout({ children }: { children: ReactNode }) {
    return (
        <>
            <header className="top"><div className="wrap">
                <Link prefetch="mount" className="logo" href="/" component="Index"><svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="5" cy="23" r="4" /><path d="M1 11a16 16 0 0 1 16 16M1 3a24 24 0 0 1 24 24" fill="none" stroke="currentColor" strokeWidth="4" /></svg>Offcuts</Link>
                <Link prefetch="mount" className="btn" href="/write" component="Write">Write</Link>
            </div></header>

            <NuqsAdapter>

                {children}
                <Toaster />
            </NuqsAdapter>
        </>

    )

}