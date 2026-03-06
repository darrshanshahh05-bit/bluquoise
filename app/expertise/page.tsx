import type { Metadata } from 'next'
import ExpertisePageClient from '@/components/expertise/ExpertisePageClient'

export const metadata: Metadata = {
    title: 'Expertise in AI, React, & Cloud | Bluquoise Tech Stack',
    description: 'Explore our high-performance tech stack: React, Next.js, Node.js, AI/ML (Python), and Cloud (AWS/GCP). Hire expert developers ready to transform your business in 48 hours.',
    keywords: [
        'Software development expertise India', 'hire React Next.js developers', 'AI ML engineering experts',
        'Node.js backend developers Mumbai', 'Python AI ML company', 'cloud native infrastructure AWS',
        'vetted engineering team India', 'hiring software developers', 'modern tech stack consulting',
        'scalable software architecture India', 'enterprise application developers', 'DevOps CI CD experts',
        'Next.js experts Mumbai', 'hire dedicated developers India', 'IT modernization company'
    ],
    alternates: {
        canonical: 'https://www.bluquoise.com/expertise/',
    },
    openGraph: {
        title: 'Our Technical Expertise | High-Performance Tech Solutions',
        description: 'Deep technical expertise in React, Next.js, AI/ML, and Cloud architecture. Build scalable digital products with Bluquoise.',
        url: 'https://www.bluquoise.com/expertise/',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        type: 'website',
        siteName: 'Bluquoise',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Bluquoise Expertise | AI, Web & Mobile Tech Stack',
        description: 'Vetted engineers specializing in React, Next.js, AI, and Cloud. Deploy your team in 2 business days.',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        creator: '@bluquoise',
        site: '@bluquoise',
    },
}

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Bluquoise Technical Expertise',
    description: 'Technologies and frameworks we specialize in.',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'React & Next.js', description: 'Modern frontend development with React ecosystem' },
        { '@type': 'ListItem', position: 2, name: 'Node.js & TypeScript', description: 'Scalable backend development' },
        { '@type': 'ListItem', position: 3, name: 'Python & AI/ML', description: 'Artificial intelligence and machine learning' },
        { '@type': 'ListItem', position: 4, name: 'React Native & Flutter', description: 'Cross-platform mobile development' },
        { '@type': 'ListItem', position: 5, name: 'AWS & Google Cloud', description: 'Cloud infrastructure and DevOps' },
    ],
}

export default function ExpertisePage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <ExpertisePageClient />
        </>
    )
}
