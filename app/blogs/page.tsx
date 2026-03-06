import type { Metadata } from 'next'
import BlogPageClient from '@/components/blog/BlogPageClient'

export const metadata: Metadata = {
    title: 'Blog & Insights | Software Development & AI Trends',
    description: 'Latest tech insights and industry analysis from the Bluquoise team. Read about AI development, React performance, fintech trends, and remote team scaling.',
    keywords: [
        'software development blog', 'AI development insights', 'React performance tips',
        'Next.js best practices', 'mobile app development blog', 'UI UX design trends',
        'MVP development strategies', 'startup growth tech', 'technology trends 2026',
        'microservices architecture', 'web performance optimization', 'fintech technology blog',
        'Bluquoise engineering', 'software architecture patterns', 'agile development practices',
    ],
    alternates: {
        canonical: 'https://www.bluquoise.com/blogs/',
    },
    openGraph: {
        title: 'Blog & Insights | Software Development & AI Trends',
        description: 'Latest tech insights, industry analysis, and development best practices from the Bluquoise team.',
        url: 'https://www.bluquoise.com/blogs/',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        type: 'website',
        siteName: 'Bluquoise',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Blog & Insights | Bluquoise',
        description: 'Tech insights, industry analysis, and development best practices from expert engineers.',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        creator: '@bluquoise',
        site: '@bluquoise',
    },
}

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Bluquoise Blog & Insights',
    description: 'Latest updates, tech insights, and industry analysis from the Bluquoise team.',
    url: 'https://www.bluquoise.com/blogs/',
    publisher: {
        '@type': 'Organization',
        name: 'Bluquoise',
        url: 'https://www.bluquoise.com/',
    },
}

export default function BlogPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <BlogPageClient />
        </>
    )
}
