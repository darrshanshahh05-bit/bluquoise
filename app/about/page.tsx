import type { Metadata } from 'next'
import AboutPageClient from '@/components/about/AboutPageClient'

export const metadata: Metadata = {
    title: 'About Bluquoise | Leading AI & Software Development Company',
    description: 'Expert AI and digital transformation partner in India. Over 2+ years of excellence delivering high-impact solutions. Meet our team of vetted software engineers and architects.',
    keywords: [
        'About Bluquoise IT Solutions', 'top software company India', 'vetted software engineers Mumbai',
        'AI development company India', 'digital transformation partner Mumbai', 'Bluquoise mission and vision',
        'expert development team India', 'hire software development agency', 'custom software Mumbai',
        'offshore development partner India', 'IT outsourcing company Mumbai', 'software engineering excellence'
    ],
    alternates: {
        canonical: 'https://www.bluquoise.com/about/',
    },
    openGraph: {
        title: 'About Bluquoise | Leading Software Development Company',
        description: 'Scale your business with our team of elite engineers. Over 2+ years of delivering AI, web, and mobile excellence globally.',
        url: 'https://www.bluquoise.com/about/',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        type: 'website',
        siteName: 'Bluquoise',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'About Bluquoise | Elite Software Engineering Team',
        description: '15+ vetted engineers delivering high-performance AI, web, and mobile solutions in 5+ countries.',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        creator: '@bluquoise',
        site: '@bluquoise',
    },
}

// JSON-LD Structured Data for Organization
const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Bluquoise',
    url: 'https://www.bluquoise.com/',
    logo: 'https://www.bluquoise.com/images/bluquoise-logo.png',
    description: 'Leading software development company offering AI development, web & mobile app development, UI/UX design, and MVP development.',
    foundingDate: '2022',
    founder: {
        '@type': 'Person',
        name: 'Darshan Shah',
        jobTitle: 'Founder & CEO',
        sameAs: [
            'https://www.linkedin.com/in/darshan-shah-bluquoise/'
        ]
    },
    knowsAbout: [
        'Artificial Intelligence',
        'Large Language Models (LLM)',
        'Agentic Workflows',
        'Next.js Development',
        'Mobile App Architecture',
        'SaaS MVP Development',
        'Scaleable Software Systems'
    ],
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
        'https://twitter.com/bluquoise',
        'https://www.instagram.com/bluquoise/'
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
