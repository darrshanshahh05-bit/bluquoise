import { Metadata } from 'next'
import ProductStrategyPage from '@/components/services/ProductStrategyPage'

export const metadata: Metadata = {
    title: 'Hire Product Strategy Consultants India | Digital Transformation Expert',
    description: 'Transform your business with expert product strategy and consulting. Hire vetted consultants for technology roadmaps, GTM planning, and digital transformation. Increase ROI today!',
    keywords: [
        'Product strategy consulting India', 'digital transformation Mumbai', 'vetted tech consultants India',
        'product roadmap development', 'startup strategy consulting Mumbai', 'hire product managers india',
        'technology advisory services', 'digital strategy services India', 'GTM strategy consulting',
        'product audit services', 'CTO advisory services India', 'enterprise digital transformation',
        'scaling technology platforms', 'business-IT alignment India', 'strategic tech planning'
    ],
    openGraph: {
        title: 'Product Strategy & Consulting India | Accelerate Growth',
        description: 'Bridge the gap between vision and execution. Expert product strategy and technology consulting for global brands.',
        url: 'https://www.bluquoise.com/services/product-strategy/',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        type: 'website',
        siteName: 'Bluquoise',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Product Strategy & Digital Transformation | Bluquoise',
        description: 'Build scalable roadmaps and high-impact digital products. Expert strategy consulting with 48-hour team scale-up.',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        creator: '@bluquoise',
        site: '@bluquoise',
    },
    alternates: {
        canonical: 'https://www.bluquoise.com/services/product-strategy/',
    },
}

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Product Strategy & Consulting',
    provider: {
        '@type': 'Organization',
        name: 'Bluquoise',
        url: 'https://www.bluquoise.com/',
    },
    description: 'Expert product strategy and consulting services. Transform your business with digital strategy and technology consulting.',
    serviceType: 'Product Strategy',
    areaServed: [
        { '@type': 'Country', name: 'India' },
        { '@type': 'Country', name: 'United States' },
        { '@type': 'Country', name: 'United Kingdom' },
        { '@type': 'Country', name: 'United Arab Emirates' },
        { '@type': 'Country', name: 'Australia' },
        { '@type': 'Country', name: 'Canada' },
        { '@type': 'Country', name: 'Singapore' },
    ],
    hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Strategy Services',
        itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Product Strategy' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Digital Transformation' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Technology Consulting' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Product Roadmapping' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Go-to-Market Strategy' } },
        ],
    },
}

const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        {
            '@type': 'Question',
            name: 'What does a product strategy consultant do?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'A product strategy consultant helps you define your product vision, create technology roadmaps, validate market opportunities, and plan go-to-market strategies. We bridge the gap between business goals and technical execution to maximize ROI.'
            }
        },
        {
            '@type': 'Question',
            name: 'How can product strategy help my startup?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Product strategy helps startups avoid building the wrong thing. We help you validate assumptions, prioritize features based on user research, define your MVP scope, and create a scalable architecture plan — saving months of development time and thousands in costs.'
            }
        },
        {
            '@type': 'Question',
            name: 'What is included in a digital transformation engagement?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Our digital transformation service includes technology audit, legacy system assessment, cloud migration planning, API strategy, team training, and a phased implementation roadmap. We tailor each engagement to your specific business needs and maturity level.'
            }
        },
        {
            '@type': 'Question',
            name: 'How long does a product strategy engagement take?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'A typical product strategy engagement takes 2-4 weeks. This includes stakeholder interviews, competitive analysis, user research synthesis, roadmap creation, and a detailed recommendations report with prioritized next steps.'
            }
        },
    ]
}

const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bluquoise.com' },
        { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.bluquoise.com/services/' },
        { '@type': 'ListItem', position: 3, name: 'Product Strategy', item: 'https://www.bluquoise.com/services/product-strategy/' },
    ]
}

export default function Page() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
            />
            <ProductStrategyPage />
        </>
    )
}
