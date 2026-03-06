import { Metadata } from 'next'
import MobilePage from '@/components/services/MobilePage'

export const metadata: Metadata = {
    title: 'Hire Mobile App Developers India | iOS, Android & React Native',
    description: 'Top mobile app development company for startups and enterprises. Hire vetted iOS, Android, and React Native developers. High-performance mobile solutions. Get a free quote!',
    keywords: [
        'Hire mobile developers India', 'iOS app development Mumbai', 'Android app development company',
        'React Native developers India', 'Flutter development services', 'cross-platform app development',
        'vetted mobile app developers', 'custom mobile solutions India', 'mobile UI UX design',
        'enterprise mobile development', 'hire iOS engineers India', 'fintech mobile app development',
        'healthcare app development India', 'native app experts India', 'hire flutter developers'
    ],
    openGraph: {
        title: 'Hire Top Mobile App Developers India | iOS & Android Experts',
        description: 'Scale your mobile presence with high-performance native and cross-platform apps. Expert iOS and Android development.',
        url: 'https://www.bluquoise.com/services/mobile/',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        type: 'website',
        siteName: 'Bluquoise',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Mobile App Development Services India | Bluquoise',
        description: 'Build feature-rich mobile apps with vetted developers. iOS, Android, and React Native experts. 48-hour onboarding.',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        creator: '@bluquoise',
        site: '@bluquoise',
    },
    alternates: {
        canonical: 'https://www.bluquoise.com/services/mobile/',
    },
}

const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Mobile App Development Services',
    provider: {
        '@type': 'Organization',
        name: 'Bluquoise',
        url: 'https://www.bluquoise.com/',
    },
    description: 'Build native iOS, Android, and cross-platform React Native mobile applications.',
    serviceType: 'Mobile App Development',
    areaServed: [
        { '@type': 'Country', name: 'India' },
        { '@type': 'Country', name: 'United States' },
        { '@type': 'Country', name: 'United Kingdom' },
    ],
    hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Mobile Development Services',
        itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'iOS App Development' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Android App Development' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'React Native Development' } },
        ],
    },
}

const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        {
            '@type': 'Question',
            name: 'Do you build apps for both iOS and Android?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, we specialize in native iOS and Android development as well as cross-platform solutions like React Native and Flutter.'
            }
        },
        {
            '@type': 'Question',
            name: 'Can you help with App Store and Play Store publishing?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Absolutely. We handle the entire submission process, including metadata optimization and compliance checks for both Apple App Store and Google Play Store.'
            }
        }
    ]
}

const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bluquoise.com' },
        { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.bluquoise.com/services/' },
        { '@type': 'ListItem', position: 3, name: 'Mobile App Development', item: 'https://www.bluquoise.com/services/mobile/' },
    ]
}

export default function Page() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
            />
            <MobilePage />
        </>
    )
}
