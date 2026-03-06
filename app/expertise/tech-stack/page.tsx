import type { Metadata } from 'next'
import TechStackClient from '@/components/expertise/TechStack'

export const metadata: Metadata = {
    title: 'Technology Stack | Frameworks, Languages & Tools We Use',
    description: 'Frameworks and tools Bluquoise uses to build software: React, Next.js, Node.js, Python, TypeScript, AWS, Docker, Kubernetes, and more.',
    keywords: [
        'modern technology stack', 'React Next.js development', 'Node.js TypeScript backend',
        'Python AI ML engineering', 'AWS cloud infrastructure', 'Docker Kubernetes DevOps',
        'PostgreSQL MongoDB databases', 'React Native Flutter mobile', 'frontend backend frameworks',
        'software development tools India', 'full-stack tech stack', 'cloud native architecture',
        'CI CD pipeline tools', 'microservices technology', 'enterprise tech solutions'
    ],
    alternates: {
        canonical: 'https://www.bluquoise.com/expertise/tech-stack/',
    },
    openGraph: {
        title: 'Technology Stack | Frameworks, Languages & Tools',
        description: 'Modern tech stack: React, Next.js, Node.js, Python, AWS, Docker - the engines behind our high-performance software solutions.',
        url: 'https://www.bluquoise.com/expertise/tech-stack/',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        type: 'website',
        siteName: 'Bluquoise',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Our Technology Stack | Bluquoise',
        description: 'React, Next.js, Node.js, Python, AWS, Docker — the modern tech stack behind our solutions.',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        creator: '@bluquoise',
        site: '@bluquoise',
    },
}

export default function TechStackPage() {
    return <TechStackClient />
}
