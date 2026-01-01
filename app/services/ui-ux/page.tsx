import { Metadata } from 'next'
import UIUXPage from '@/components/services/UIUXPage'

export const metadata: Metadata = {
    title: 'UI/UX Design Services | User Experience & Interface Design India',
    description: 'Professional UI/UX design agency in India. Create stunning user interfaces and seamless experiences. Expert product design, wireframing, prototyping, and design systems.',
    keywords: [
        'UI UX design services India',
        'user experience design',
        'user interface design',
        'product design agency',
        'UX research services',
        'wireframing and prototyping',
        'design system creation',
        'mobile app design',
        'web app design',
        'SaaS UI design',
        'UX audit services',
        'Figma design services',
        'interaction design',
        'visual design India',
    ],
    openGraph: {
        title: 'UI/UX Design Services | User Experience & Interface Design',
        description: 'Professional UI/UX design agency in India. Create stunning user interfaces and seamless experiences.',
        url: 'https://www.bluquoise.com/services/ui-ux',
        images: ['/images/og-image.jpg'],
    },
    alternates: {
        canonical: 'https://www.bluquoise.com/services/ui-ux',
    },
}

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'UI/UX Design Services',
    provider: {
        '@type': 'Organization',
        name: 'Bluquoise',
        url: 'https://www.bluquoise.com',
    },
    description: 'Create stunning user interfaces and seamless user experiences with professional design services.',
    serviceType: 'UI/UX Design',
    areaServed: { '@type': 'Country', name: 'India' },
    hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Design Services',
        itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'User Experience Design' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'User Interface Design' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Design System Creation' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'UX Research' } },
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
            <UIUXPage />
        </>
    )
}
