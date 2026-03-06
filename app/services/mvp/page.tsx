import { Metadata } from 'next'
import MVPPage from '@/components/services/MVPPage'

export const metadata: Metadata = {
    title: 'MVP Development for Startups India | Build & Launch in 4-8 Weeks',
    description: 'Accelerate your startup with expert MVP development. Launch in 4-8 weeks. Hire vetted developers for rapid prototyping and market validation. Get a free MVP quote!',
    keywords: [
        'MVP development for startups', 'hire MVP developers India', 'minimum viable product Mumbai',
        'rapid prototyping services', 'lean startup development India', 'vetted startup developers',
        'startup tech partner India', 'fast MVP launch Mumbai', 'POC development services',
        'SaaS MVP development', 'hire react native developers india', 'hire nextjs developers',
        'startup consulting India', 'MVP cost optimization', 'agile startup development'
    ],
    openGraph: {
        title: 'MVP Development Services | Startup Launch in 4-8 Weeks',
        description: 'Go from idea to market-ready product in 4-8 weeks. Expert MVP development for startups funded by top VCs.',
        url: 'https://www.bluquoise.com/services/mvp/',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        type: 'website',
        siteName: 'Bluquoise',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'MVP Development for Startups | Bluquoise',
        description: 'Build your MVP fast with vetted developers. Launch and scale in weeks, not months. 48-hour onboarding.',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        creator: '@bluquoise',
        site: '@bluquoise',
    },
    alternates: {
        canonical: 'https://www.bluquoise.com/services/mvp/',
    },
}

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'MVP Development Services',
    provider: {
        '@type': 'Organization',
        name: 'Bluquoise',
        url: 'https://www.bluquoise.com/',
    },
    description: 'Fast MVP development for startups. Launch your minimum viable product in 4-8 weeks.',
    serviceType: 'MVP Development',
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
        name: 'MVP Development Services',
        itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'MVP Design & Development' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Rapid Prototyping' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Product Validation' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'MVP to Scale' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Startup Technical Consulting' } },
        ],
    },
}

const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        {
            '@type': 'Question',
            name: 'How much does MVP development cost?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'MVP development costs range from $5,000 to $50,000 depending on complexity. A simple web MVP starts around $5,000-$15,000, while a mobile app MVP with backend typically costs $15,000-$40,000. We provide a free detailed estimate after understanding your requirements.'
            }
        },
        {
            '@type': 'Question',
            name: 'How long does it take to build an MVP?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Most MVPs are built in 4-8 weeks. Simple web MVPs can be ready in 4 weeks, while more complex products with mobile apps and AI features take 6-8 weeks. We use agile sprints with weekly demos so you see progress from day one.'
            }
        },
        {
            '@type': 'Question',
            name: 'What happens after the MVP is built?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'After launch, we help you collect user feedback, analyze metrics, and iterate. We offer ongoing support packages for post-MVP scaling, feature additions, and performance optimization. Many of our clients continue with us from MVP to full product.'
            }
        },
        {
            '@type': 'Question',
            name: 'Do you help with fundraising and investor pitches?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, we help prepare technical architecture documentation, product demos, and pitch deck support that investors expect. Our MVPs are built to demonstrate traction and scalability, which are key factors VCs evaluate.'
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
        { '@type': 'ListItem', position: 3, name: 'MVP Development', item: 'https://www.bluquoise.com/services/mvp/' },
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
            <MVPPage />
        </>
    )
}
