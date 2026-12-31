export default function SignUpPage() {
    return (
        <main className="grid min-h-dvh lg:grid-cols-[1fr_30rem]">
            <div className="px-6 pt-10 pb-12 sm:px-12 lg:flex lg:flex-col lg:justify-center lg:py-12">
                <ul className="space-y-3 text-[clamp(2.25rem,6.5vw,5.5rem)] leading-[1.1] font-semibold tracking-tight">
                    <li data-status="doing"><h1 className="mark-status inline">Create an account</h1></li>
                    <li data-status="todo"><span className="mark-status inline">Add a task</span></li>
                    <li data-status="todo"><span className="mark-status inline">Cross it off</span></li>
                </ul>
            </div>
            <div className="bg-tint px-6 py-12 sm:px-12 lg:flex lg:flex-col lg:justify-center">
                <form className="max-w-md space-y-5" action="tasks.html">
                    <div>
                        <label htmlFor="name" className="mb-1.5 block font-semibold">Name</label><input id="name" type="text" className="field" />
                    </div>
                    <div>
                        <label htmlFor="email" className="mb-1.5 block font-semibold">Email</label>
                        <input id="email" type="email" className="field" />
                    </div>
                    <div>
                        <label htmlFor="password" className="mb-1.5 block font-semibold">Password (8 characters or more)</label>
                        <input id="password" type="password" className="field" />
                    </div>
                    <button className="btn-primary w-full py-3 text-lg">Create account</button>
                </form>
                <p className="mt-6 text-faded">
                    Already have an account?
                    <a href="sign-in.html" className="font-semibold text-ink underline underline-offset-4">Sign in</a>
                </p>
            </div>
        </main>
    )
}