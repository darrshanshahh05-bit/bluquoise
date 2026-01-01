import type { Metadata } from 'next'
import ServicesPageClient from '@/components/services/ServicesPageClient'

export const metadata: Metadata = {
    title: 'Our Services - AI, Web, Mobile & UI/UX Development',
    description: 'Explore Bluquoise services: AI development, web development, mobile app development, UI/UX design, product strategy, and MVP development. Expert solutions for startups and enterprises.',
    keywords: [
        'AI development services',
        'web development services India',
        'mobile app development',
        'UI/UX design services',
        'MVP development',
        'product strategy consulting',
        'software development services'
    ],
    alternates: {
        canonical: '/services',
    },
    openGraph: {
        title: 'Our Services - AI, Web, Mobile & UI/UX Development',
        description: 'Explore Bluquoise services: AI development, web development, mobile app development, UI/UX design, and MVP development.',
        url: '/services',
    },
}

// JSON-LD Structured Data for Services
const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: [
        {
            '@type': 'Service',
            position: 1,
            name: 'AI Development',
            description: 'Custom LLM integration, RAG pipelines, and agentic workflows powered by GPT-4, Claude, and open-source models.',
            provider: { '@type': 'Organization', name: 'Bluquoise' },
            url: 'https://www.bluquoise.com/services/ai-development'
        },
        {
            '@type': 'Service',
            position: 2,
            name: 'Web Development',
            description: 'Scalable web applications built with Next.js, React, and modern backend technologies.',
            provider: { '@type': 'Organization', name: 'Bluquoise' },
            url: 'https://www.bluquoise.com/services/web'
        },
        {
            '@type': 'Service',
            position: 3,
            name: 'Mobile Development',
            description: 'Native iOS/Android and cross-platform apps using React Native, Swift, and Kotlin.',
            provider: { '@type': 'Organization', name: 'Bluquoise' },
            url: 'https://www.bluquoise.com/services/mobile'
        },
        {
            '@type': 'Service',
            position: 4,
            name: 'UI/UX Design',
            description: 'User-centered design, design systems, and high-fidelity prototypes that convert.',
            provider: { '@type': 'Organization', name: 'Bluquoise' },
            url: 'https://www.bluquoise.com/services/ui-ux'
        },
        {
            '@type': 'Service',
            position: 5,
            name: 'MVP Development',
            description: 'Rapid 48-hour prototyping and MVP builds to validate your ideas and secure funding.',
            provider: { '@type': 'Organization', name: 'Bluquoise' },
            url: 'https://www.bluquoise.com/services/mvp'
        }
    ]
}

export default function ServicesPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <ServicesPageClient />
        </>
    )
}
