import { formatDate } from "@/lib/helpers"
import { parseAsIsoDate, useQueryState } from "nuqs"

export default function SearchBar() {
    const [search, setSearch] = useQueryState("q", {
        shallow: false
    })
    const [from, setFrom] = useQueryState("from", parseAsIsoDate.withOptions({
        shallow: false
    }))
    const [to, setTo] = useQueryState("to", parseAsIsoDate.withOptions({
        shallow: false
    }))
    function clearFilters() {
        setFrom(null)
        setTo(null)
        setSearch(null)
    }

    return (
        <div className="filters">
            <input value={search || ""} onChange={e => setSearch(e.target.value)} placeholder="Search" />
            <div className="dates">
                <label htmlFor="from">Published from<input type="date" onChange={e => setFrom(new Date(e.target.value))} id="from" /></label>
                <label htmlFor="to">Published to<input type="date" onChange={e => setTo(new Date(e.target.value))} id="to" /></label>
                <button className="btn" onClick={clearFilters} type="button">Clear</button>
            </div>
        </div>
    )
}