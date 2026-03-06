import { Metadata } from 'next'
import WebPage from '@/components/services/WebPage'

export const metadata: Metadata = {
    title: 'Hire Expert Web Developers India | React, Next.js & Full-Stack',
    description: 'Build scalable React and Next.js applications. Hire vetted full-stack developers in India. Trusted by startups and enterprises. Get your free web consultation today!',
    keywords: [
        'Hire web developers India', 'React development services Mumbai', 'Next.js development company',
        'full-stack developers India', 'custom web app development', 'SaaS product development',
        'ecommerce website development', 'vetted React engineers India', 'enterprise web solutions',
        'PWA development India', 'Node.js development services', 'Next.js experts India',
        'frontend architecture consulting', 'scalable web applications', 'hire offshore web team'
    ],
    openGraph: {
        title: 'Hire Top Web Developers India | React, Next.js & Full-Stack',
        description: 'Scale your business with high-performance web applications. Expert React and Next.js development. Trusted by global brands.',
        url: 'https://www.bluquoise.com/services/web/',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        type: 'website',
        siteName: 'Bluquoise',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Expert Web Development Services India | Bluquoise',
        description: 'Build scalable web applications with vetted developers. React, Next.js, and Full-Stack experts. 48-hour onboarding.',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        creator: '@bluquoise',
        site: '@bluquoise',
    },
    alternates: {
        canonical: 'https://www.bluquoise.com/services/web/',
    },
}

const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Web Development Services',
    provider: {
        '@type': 'Organization',
        name: 'Bluquoise',
        url: 'https://www.bluquoise.com/',
    },
    description: 'Build scalable React, Next.js, and full-stack web applications with modern technologies.',
    serviceType: 'Web Development',
    areaServed: [
        { '@type': 'Country', name: 'India' },
        { '@type': 'Country', name: 'United States' },
        { '@type': 'Country', name: 'United Kingdom' },
    ],
    hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Web Development Services',
        itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'React Development' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Next.js Development' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Full-Stack Development' } },
        ],
    },
}

const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        {
            '@type': 'Question',
            name: 'Which tech stack do you use for web development?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'We primarily use React, Next.js, Node.js, and TypeScript to build high-performance, scalable web applications.'
            }
        },
        {
            '@type': 'Question',
            name: 'Do you offer maintenance and support?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, we provide 24/7 maintenance, performance monitoring, and ongoing support after your web application is launched.'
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
        { '@type': 'ListItem', position: 3, name: 'Web Development', item: 'https://www.bluquoise.com/services/web/' },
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
            <WebPage />
        </>
    )
}
