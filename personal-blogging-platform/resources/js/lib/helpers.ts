export function formatDate(date: Date): string {
    const formattedDate = new Date(date).toLocaleDateString(undefined, {
        dateStyle: "medium"
    })

    return formattedDate
}

export function eclipseExcerpt(excerpt: string): string {
    return `${excerpt.slice(0, 100)}...`
}