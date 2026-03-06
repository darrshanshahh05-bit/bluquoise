import type { Metadata } from 'next'
import ContactPageClient from '@/components/contact/ContactPageClient'

export const metadata: Metadata = {
    title: 'Get a Free Quote | Hire Expert AI & Software Developers',
    description: 'Ready to scale? Contact Bluquoise for a free 30-min AI & Software consultation. We respond in 24 hours. Call +91 7304568249 or email support@bluquoise.com today!',
    keywords: [
        'Contact Bluquoise IT Solutions', 'software development quote India', 'hire developers Mumbai',
        'free AI consultation Mumbai', 'software project estimate India', 'book tech consultation',
        'offshore development inquiry', 'IT services Mumbai', 'hire dedicated engineers',
        'MVP development quote', 'mobile app inquiry India', 'SaaS project consultation'
    ],
    alternates: {
        canonical: 'https://www.bluquoise.com/contact/',
    },
    openGraph: {
        title: 'Contact Bluquoise | Get Your Free 30-Min Consultation',
        description: 'Scale your business with expert AI and software solutions. Contact us today for a free project estimate within 24 hours.',
        url: 'https://www.bluquoise.com/contact/',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        type: 'website',
        siteName: 'Bluquoise',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Get a Software Development Quote | Bluquoise',
        description: 'Vetted engineering team ready to build your next big idea. 24-hour response time. Free consultation.',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        creator: '@bluquoise',
        site: '@bluquoise',
    },
}

// JSON-LD Structured Data for Contact Page
const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Bluquoise',
    description: 'Get in touch with Bluquoise for software development services',
    mainEntity: {
        '@type': 'ProfessionalService',
        name: 'Bluquoise',
        telephone: '+91-7304568249',
        email: 'support@bluquoise.com',
        address: {
            '@type': 'PostalAddress',
            addressLocality: 'Mumbai',
            addressRegion: 'Maharashtra',
            addressCountry: 'IN'
        },
        geo: {
            '@type': 'GeoCoordinates',
            latitude: '19.0760',
            longitude: '72.8777'
        },
        areaServed: [
            { '@type': 'Country', 'name': 'IN' },
            { '@type': 'Country', 'name': 'US' },
            { '@type': 'Country', 'name': 'GB' },
            { '@type': 'Country', 'name': 'AE' }
        ],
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
