import type { Metadata } from 'next'
import ContactPageClient from '@/components/contact/ContactPageClient'

export const metadata: Metadata = {
    title: 'Contact Us - Get a Free Consultation',
    description: 'Contact Bluquoise for your software development needs. Get a free 30-minute consultation. We respond within 24 hours. Call +91 7304568249 or email support@bluquoise.com.',
    keywords: [
        'contact Bluquoise',
        'software development consultation',
        'hire developers India',
        'IT consulting contact',
        'project inquiry'
    ],
    alternates: {
        canonical: '/contact',
    },
    openGraph: {
        title: 'Contact Bluquoise - Get a Free Consultation',
        description: 'Contact Bluquoise for your software development needs. Get a free 30-minute consultation. We respond within 24 hours.',
        url: '/contact',
    },
}

// JSON-LD Structured Data for Contact Page
const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Bluquoise',
    description: 'Get in touch with Bluquoise for software development services',
    mainEntity: {
        '@type': 'Organization',
        name: 'Bluquoise',
        telephone: '+91-7304568249',
        email: 'support@bluquoise.com',
        address: {
            '@type': 'PostalAddress',
            addressLocality: 'Mumbai',
            addressRegion: 'Maharashtra',
            addressCountry: 'IN'
        },
        openingHoursSpecification: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '09:00',
            closes: '18:00'
        }
    }
}

export default function ContactPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <ContactPageClient />
        </>
    )
}
