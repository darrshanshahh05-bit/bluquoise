import type { Metadata } from 'next'
import ExpertisePageClient from '@/components/expertise/ExpertisePageClient'

export const metadata: Metadata = {
    title: 'Our Expertise - Tech Stack & Development Capabilities',
    description: 'Explore Bluquoise technical expertise: React, Next.js, Node.js, Python, AI/ML, Cloud (AWS, GCP), Mobile (React Native, Flutter). 15+ expert engineers ready to deploy.',
    keywords: [
        'React development',
        'Next.js development',
        'Node.js development',
        'Python development',
        'AI ML development',
        'AWS cloud services',
        'React Native development',
        'Flutter development',
        'tech stack',
        'development capabilities'
    ],
    alternates: {
        canonical: '/expertise',
    },
    openGraph: {
        title: 'Our Expertise - Tech Stack & Development Capabilities',
        description: 'Explore Bluquoise technical expertise in React, Next.js, Node.js, Python, AI/ML, and Cloud technologies.',
        url: '/expertise',
    },
}

export default function ExpertisePage() {
    return <ExpertisePageClient />
}
