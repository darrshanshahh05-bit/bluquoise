import { Metadata } from 'next'
import ProductStrategyPage from '@/components/services/ProductStrategyPage'

export const metadata: Metadata = {
    title: 'Product Strategy & Consulting Services | Digital Transformation India',
    description: 'Expert product strategy and consulting services in India. Transform your business with digital strategy, product roadmapping, and technology consulting. Build products users love.',
    keywords: [
        'product strategy consulting India',
        'digital transformation services',
        'technology consulting India',
        'product roadmap development',
        'product management consulting',
        'business strategy consulting',
        'digital strategy services',
        'IT consulting India',
        'product discovery',
        'market research services',
        'competitive analysis',
        'go-to-market strategy',
        'product-market fit',
        'technology advisory',
    ],
    openGraph: {
        title: 'Product Strategy & Consulting Services | Digital Transformation',
        description: 'Expert product strategy and consulting services in India. Transform your business with digital strategy.',
        url: 'https://www.bluquoise.com/services/product-strategy',
        images: ['/images/og-image.jpg'],
    },
    alternates: {
        canonical: 'https://www.bluquoise.com/services/product-strategy',
    },
}

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Product Strategy & Consulting',
    provider: {
        '@type': 'Organization',
        name: 'Bluquoise',
        url: 'https://www.bluquoise.com',
    },
    description: 'Expert product strategy and consulting services. Transform your business with digital strategy and technology consulting.',
    serviceType: 'Product Strategy',
    areaServed: { '@type': 'Country', name: 'India' },
    hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Strategy Services',
        itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Product Strategy' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Digital Transformation' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Technology Consulting' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Product Roadmapping' } },
        ],
    },
}

export default function Page() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <ProductStrategyPage />
        </>
    )
}
