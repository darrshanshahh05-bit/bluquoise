import type { Metadata } from 'next'
import CaseStudiesListPage from '@/components/case-studies/CaseStudiesListPage'

export const metadata: Metadata = {
    title: 'Case Studies | Success Stories & Project Portfolio',
    description: 'Explore 50+ successful projects from Bluquoise in healthcare, fintech, e-commerce, and logistics. See real results with 98% client satisfaction.',
    keywords: [
        'software development case studies', 'Successfully delivered projects India', 'Bluquoise portfolio',
        'healthcare software results', 'fintech project success', 'ecommerce platform delivery',
        'AI implementation case studies', 'startup MVP success stories', 'digital transformation portfolio',
        'enterprise software results India', 'client success stories Mumbai', 'software ROI case studies',
        'bespoke web solutions portfolio', 'high-performance mobile app results', 'Bluquoise project excellence'
    ],
    alternates: {
        canonical: 'https://www.bluquoise.com/case-studies/',
    },
    openGraph: {
        title: 'Case Studies | Success Stories & Project Portfolio',
        description: 'Explore 50+ successful projects by Bluquoise across healthcare, fintech, e-commerce, and more.',
        url: 'https://www.bluquoise.com/case-studies/',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        type: 'website',
        siteName: 'Bluquoise',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Case Studies & Portfolio | Bluquoise',
        description: '50+ successful projects across healthcare, fintech, e-commerce, logistics, and education.',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        creator: '@bluquoise',
        site: '@bluquoise',
    },
}

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Bluquoise Case Studies',
    description: 'Explore successful projects across healthcare, fintech, e-commerce, logistics, and education.',
    url: 'https://www.bluquoise.com/case-studies/',
    publisher: {
        '@type': 'Organization',
        name: 'Bluquoise',
        url: 'https://www.bluquoise.com/',
    },
}

export default function CaseStudiesPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <CaseStudiesListPage />
        </>
    )
}
