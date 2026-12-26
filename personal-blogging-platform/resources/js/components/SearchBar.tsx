import { useQueryState } from "nuqs"

export default function SearchBar() {
    const [search, setSearch] = useQueryState("q", {
        shallow: false
    })
    return (
        <div className="filters">
            <input value={search || ""} onChange={e => setSearch(e.target.value)} placeholder="Search" />
            <div className="dates">
                <label htmlFor="from">Published from<input type="date" id="from" /></label>
                <label htmlFor="to">Published to<input type="date" id="to" /></label>
                <button className="btn" type="button" disabled>Clear</button>
            </div>
        </div>
    )
}