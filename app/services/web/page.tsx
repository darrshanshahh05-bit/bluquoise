import { Metadata } from 'next'
import WebPage from '@/components/services/WebPage'

export const metadata: Metadata = {
    title: 'Web Development Services | React, Next.js & Full-Stack Solutions India',
    description: 'Expert web development company in India. Build scalable React, Next.js, and full-stack web applications. Custom enterprise web solutions with modern technologies.',
    keywords: [
        'web development company India',
        'React development services',
        'Next.js development India',
        'full-stack web development',
        'custom web application',
        'enterprise web development',
        'Node.js development',
        'TypeScript development',
        'progressive web app development',
        'responsive web design',
        'web app development India',
        'SaaS development',
        'ecommerce web development',
        'headless CMS development',
    ],
    openGraph: {
        title: 'Web Development Services | React, Next.js & Full-Stack Solutions',
        description: 'Expert web development company in India. Build scalable React, Next.js, and full-stack web applications.',
        url: 'https://www.bluquoise.com/services/web',
        images: ['/images/og-image.jpg'],
    },
    alternates: {
        canonical: 'https://www.bluquoise.com/services/web',
    },
}

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Web Development Services',
    provider: {
        '@type': 'Organization',
        name: 'Bluquoise',
        url: 'https://www.bluquoise.com',
    },
    description: 'Build scalable React, Next.js, and full-stack web applications with modern technologies.',
    serviceType: 'Web Development',
    areaServed: { '@type': 'Country', name: 'India' },
    hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Web Development Services',
        itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'React Development' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Next.js Development' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Full-Stack Development' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Enterprise Web Applications' } },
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
            <WebPage />
        </>
    )
}
