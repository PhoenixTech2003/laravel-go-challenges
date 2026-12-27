import { Article } from '@/types';

export function formatDate(date: Date): string {
    const formattedDate = new Date(date).toLocaleDateString(undefined, {
        dateStyle: "medium"
    })

    return formattedDate
}

export function eclipseExcerpt(excerpt: string): string {
    return `${excerpt.slice(0, 100)}...`
}

// Lets the article page open with the text we already have while the server responds.
export function articlePageProps(article: Article) {
    return (_: unknown, sharedProps: object) => ({ ...sharedProps, article });
}
