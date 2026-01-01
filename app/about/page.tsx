import type { Metadata } from 'next'
import AboutPageClient from '@/components/about/AboutPageClient'

export const metadata: Metadata = {
    title: 'About Us - Our Story, Mission & Expert Team',
    description: 'Discover Bluquoise - a leading software development company with 2+ years of excellence. Meet our expert team of 15+ engineers delivering AI, web, and mobile solutions across 5+ countries.',
    keywords: ['about Bluquoise', 'software development team', 'IT company India', 'tech experts', 'development agency'],
    alternates: {
        canonical: '/about',
    },
    openGraph: {
        title: 'About Bluquoise - Our Story, Mission & Expert Team',
        description: 'Discover Bluquoise - a leading software development company with 2+ years of excellence, delivering AI and digital solutions.',
        url: '/about',
    },
}

// JSON-LD Structured Data for Organization
const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Bluquoise',
    url: 'https://www.bluquoise.com',
    logo: 'https://www.bluquoise.com/images/bluquoise-logo.png',
    description: 'Leading software development company offering AI development, web & mobile app development, UI/UX design, and MVP development.',
    foundingDate: '2022',
    address: {
        '@type': 'PostalAddress',
        addressLocality: 'Mumbai',
        addressRegion: 'Maharashtra',
        addressCountry: 'IN'
    },
    contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+91-7304568249',
        contactType: 'customer service',
        email: 'support@bluquoise.com',
        availableLanguage: ['English', 'Hindi']
    },
    sameAs: [
        'https://www.linkedin.com/company/bluquoise',
        'https://twitter.com/bluquoise'
    ]
}

export default function AboutPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <AboutPageClient />
        </>
    )
}
