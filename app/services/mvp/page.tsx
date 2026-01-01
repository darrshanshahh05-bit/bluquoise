import { Metadata } from 'next'
import MVPPage from '@/components/services/MVPPage'

export const metadata: Metadata = {
    title: 'MVP Development Services | Build Your Startup MVP in 4-8 Weeks India',
    description: 'Fast MVP development for startups in India. Launch your minimum viable product in 4-8 weeks. Expert startup development partner with proven track record of successful launches.',
    keywords: [
        'MVP development India',
        'startup MVP development',
        'minimum viable product development',
        'rapid prototyping',
        'lean startup development',
        'product validation',
        'startup development partner',
        'fast MVP launch',
        'startup tech partner India',
        'agile MVP development',
        'proof of concept development',
        'startup software development',
        'seed stage product development',
        'MVP to scale development',
    ],
    openGraph: {
        title: 'MVP Development Services | Build Your Startup MVP in 4-8 Weeks',
        description: 'Fast MVP development for startups in India. Launch your minimum viable product in 4-8 weeks.',
        url: 'https://www.bluquoise.com/services/mvp',
        images: ['/images/og-image.jpg'],
    },
    alternates: {
        canonical: 'https://www.bluquoise.com/services/mvp',
    },
}

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'MVP Development Services',
    provider: {
        '@type': 'Organization',
        name: 'Bluquoise',
        url: 'https://www.bluquoise.com',
    },
    description: 'Fast MVP development for startups. Launch your minimum viable product in 4-8 weeks.',
    serviceType: 'MVP Development',
    areaServed: { '@type': 'Country', name: 'India' },
    hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'MVP Development Services',
        itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'MVP Design & Development' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Rapid Prototyping' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Product Validation' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'MVP to Scale' } },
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
            <MVPPage />
        </>
    )
}
