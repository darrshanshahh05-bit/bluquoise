import type { Metadata } from 'next'
import CaseStudiesListPage from '@/components/case-studies/CaseStudiesListPage'

export const metadata: Metadata = {
    title: 'Case Studies - Success Stories & Project Portfolio',
    description: 'Explore 50+ successful projects by Bluquoise across healthcare, fintech, e-commerce, logistics, and education. See real results with 98% client satisfaction.',
    keywords: [
        'software development case studies',
        'project portfolio',
        'success stories',
        'client testimonials',
        'healthcare software',
        'fintech development',
        'e-commerce solutions',
        'mobile app case studies'
    ],
    alternates: {
        canonical: '/case-studies',
    },
    openGraph: {
        title: 'Case Studies - Success Stories & Project Portfolio',
        description: 'Explore 50+ successful projects by Bluquoise across healthcare, fintech, e-commerce, and more.',
        url: '/case-studies',
    },
}

export default function CaseStudiesPage() {
    return <CaseStudiesListPage />
}
