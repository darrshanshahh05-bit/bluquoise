import type { Metadata } from 'next'
import CareersPageClient from '@/components/careers/CareersPageClient'

export const metadata: Metadata = {
    title: 'Careers at Bluquoise | Join Our Engineering Team',
    description: 'Join Bluquoise. Explore career opportunities in React, Node.js, AI/ML, and UI/UX. Remote-first culture, competitive pay, and growth. Apply now!',
    keywords: [
        'jobs at Bluquoise', 'software developer openings India', 'remote developer jobs India',
        'Node.js jobs Mumbai', 'React developer careers', 'AI ML developer vacancies',
        'UI UX designer openings', 'engineering careers India', 'tech jobs for seniors',
        'software engineering internships', 'Bluquoise team culture', 'remote-first IT jobs',
        'hiring React developers India', 'full-stack developer vacancies', 'Bluquoise hiring 2026'
    ],
    alternates: {
        canonical: 'https://www.bluquoise.com/careers/',
    },
    openGraph: {
        title: 'Careers at Bluquoise | Join Our Engineering Team',
        description: 'Explore exciting career opportunities in React, Node.js, AI/ML, and design. Remote-first. Apply now!',
        url: 'https://www.bluquoise.com/careers/',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        type: 'website',
        siteName: 'Bluquoise',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Careers at Bluquoise | We Are Hiring!',
        description: 'Join our remote-first engineering team. React, Node.js, AI/ML, and design roles available.',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        creator: '@bluquoise',
        site: '@bluquoise',
    },
}

export default function CareersPage() {
    return <CareersPageClient />
}
