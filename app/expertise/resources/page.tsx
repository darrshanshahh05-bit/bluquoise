import type { Metadata } from 'next'
import ResourcesClient from '@/components/expertise/Resources'

export const metadata: Metadata = {
    title: 'Talent Resources | Hire Expert Engineers & Specialists',
    description: 'Access vetted top-tier engineering talent. Hire dedicated React, Node.js, Python, and AI developers from India for staff augmentation and team extension.',
    keywords: [
        'hire software developers India', 'dedicated development team', 'IT staff augmentation India',
        'offshore developers Mumbai', 'remote tech talent India', 'hire React developers',
        'hire Node.js engineers', 'hire Python developers', 'hire AI ML engineers',
        'hire Mobile app developers', 'vetted tech talent', 'flexible developer hiring',
        'staff augmentation services', 'managed IT teams India', 'contract developers India'
    ],
    alternates: {
        canonical: 'https://www.bluquoise.com/expertise/resources/',
    },
    openGraph: {
        title: 'Talent Resources | Hire Expert Engineers',
        description: 'Access vetted top-tier engineering talent from India. Hire dedicated developers ready to scale your project effectively.',
        url: 'https://www.bluquoise.com/expertise/resources/',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        type: 'website',
        siteName: 'Bluquoise',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Hire Expert Engineers | Bluquoise Talent Resources',
        description: 'Vetted React, Node.js, Python, and AI developers ready to deploy in 48 hours.',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        creator: '@bluquoise',
        site: '@bluquoise',
    },
}

export default function ResourcesPage() {
    return <ResourcesClient />
}
