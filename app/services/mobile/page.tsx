import { Metadata } from 'next'
import MobilePage from '@/components/services/MobilePage'

export const metadata: Metadata = {
    title: 'Mobile App Development Services | iOS, Android & React Native India',
    description: 'Top mobile app development company in India. Build native iOS, Android, and cross-platform React Native apps. Expert mobile developers delivering high-performance applications.',
    keywords: [
        'mobile app development India',
        'iOS app development',
        'Android app development',
        'React Native development',
        'cross-platform app development',
        'Flutter development',
        'mobile app design',
        'enterprise mobile apps',
        'mobile app development company',
        'app development services India',
        'custom mobile applications',
        'mobile app UI/UX',
        'fintech app development',
        'healthcare app development',
    ],
    openGraph: {
        title: 'Mobile App Development Services | iOS, Android & React Native',
        description: 'Top mobile app development company in India. Build native iOS, Android, and cross-platform React Native apps.',
        url: 'https://www.bluquoise.com/services/mobile',
        images: ['/images/og-image.jpg'],
    },
    alternates: {
        canonical: 'https://www.bluquoise.com/services/mobile',
    },
}

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Mobile App Development Services',
    provider: {
        '@type': 'Organization',
        name: 'Bluquoise',
        url: 'https://www.bluquoise.com',
    },
    description: 'Build native iOS, Android, and cross-platform React Native mobile applications.',
    serviceType: 'Mobile App Development',
    areaServed: { '@type': 'Country', name: 'India' },
    hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Mobile Development Services',
        itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'iOS App Development' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Android App Development' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'React Native Development' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Cross-Platform Development' } },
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
            <MobilePage />
        </>
    )
}
