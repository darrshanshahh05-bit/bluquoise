import { Metadata } from 'next'
import UIUXPage from '@/components/services/UIUXPage'

export const metadata: Metadata = {
    title: 'Hire UI/UX Designers India | Modern Interface & Experience Design',
    description: 'Expert UI/UX design agency in India. Create high-conversion interfaces and seamless user experiences. Vetted designers for Figma, design systems, and UX research.',
    keywords: [
        'Hire UI UX designers India', 'user experience design agency', 'user interface design Mumbai',
        'product design agency India', 'UX research services', 'vetted Figma designers',
        'design system creation India', 'mobile app UI UX design', 'SaaS interface design',
        'conversion rate optimization', 'UX audit services India', 'hire product designers',
        'responsive UI design India', 'enterprise UX design', 'top design agency Mumbai'
    ],
    openGraph: {
        title: 'Expert UI/UX Design Services India | High-Conversion Design',
        description: 'Transform your digital product with user-centric design. UI/UX audits, wireframing, and Figma design systems.',
        url: 'https://www.bluquoise.com/services/ui-ux/',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        type: 'website',
        siteName: 'Bluquoise',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'UI/UX Design Services India | Bluquoise',
        description: 'Create high-fidelity interfaces and seamless user journeys with vetted designers. Ready to scale in 48 hours.',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        creator: '@bluquoise',
        site: '@bluquoise',
    },
    alternates: {
        canonical: 'https://www.bluquoise.com/services/ui-ux/',
    },
}

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'UI/UX Design Services',
    provider: {
        '@type': 'Organization',
        name: 'Bluquoise',
        url: 'https://www.bluquoise.com/',
    },
    description: 'Create stunning user interfaces and seamless user experiences with professional design services.',
    serviceType: 'UI/UX Design',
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
        name: 'Design Services',
        itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'User Experience Design' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'User Interface Design' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Design System Creation' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'UX Research & Testing' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Wireframing & Prototyping' } },
        ],
    },
}

const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        {
            '@type': 'Question',
            name: 'How long does a full UI/UX redesign take?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'A complete UI/UX redesign typically takes 4-8 weeks depending on scope. This includes UX research (1-2 weeks), wireframing (1 week), high-fidelity design (2-3 weeks), and usability testing (1 week).'
            }
        },
        {
            '@type': 'Question',
            name: 'Do you work with Figma?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, Figma is our primary design tool. We deliver fully interactive Figma prototypes with developer-ready specs, auto-layout components, and reusable design systems that your team can maintain.'
            }
        },
        {
            '@type': 'Question',
            name: 'Can you create a design system for our product?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Absolutely. We build scalable design systems with reusable components, typography scales, color tokens, and spacing guidelines. Our design systems integrate seamlessly with React, Next.js, and other frontend frameworks.'
            }
        },
        {
            '@type': 'Question',
            name: 'What is the cost of UI/UX design services?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'UI/UX design costs vary based on project scope. A single screen redesign starts from $500, while a full product design engagement ranges from $5,000 to $25,000. Contact us for a free consultation and detailed estimate.'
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
        { '@type': 'ListItem', position: 3, name: 'UI/UX Design', item: 'https://www.bluquoise.com/services/ui-ux/' },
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
            <UIUXPage />
        </>
    )
}
