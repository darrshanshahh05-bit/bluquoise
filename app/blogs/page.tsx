import type { Metadata } from 'next'
import BlogPageClient from '@/components/blog/BlogPageClient'

export const metadata: Metadata = {
    title: 'Blog & Insights',
    description: 'Latest updates, tech insights, and company news from the Bluquoise team.',
}

export default function BlogPage() {
    return <BlogPageClient />
}
