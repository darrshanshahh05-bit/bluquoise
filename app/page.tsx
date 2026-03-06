import dynamic from 'next/dynamic'
import Hero from '@/components/sections/Hero'
import Stats from '@/components/sections/Stats'
import WhatWeBuild from '@/components/sections/WhatWeBuild'
import HowWeWork from '@/components/sections/HowWeWork'
import TechStackSlider from '@/components/sections/TechStackSlider'

// Lazy load below-fold components for faster initial page load
const CaseStudiesPreview = dynamic(() => import('@/components/sections/CaseStudiesPreview'), {
    loading: () => <div style={{ minHeight: '400px' }} />,
})
const Testimonials = dynamic(() => import('@/components/sections/Testimonials'), {
    loading: () => <div style={{ minHeight: '400px' }} />,
})
const HomeContact = dynamic(() => import('@/components/sections/HomeContact'), {
    loading: () => <div style={{ minHeight: '400px' }} />,
})

// JSON-LD Structured Data for Homepage
const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Bluquoise',
    alternateName: 'Bluquoise IT Solutions',
    url: 'https://www.bluquoise.com',
    description: 'Hire vetted AI & software developers in India. Expert React, Next.js, and AI/ML engineering. Deployed in 48 hours.',
    keywords: [
        'Artificial Intelligence', 'Large Language Models', 'Agentic AI',
        'React Development', 'Next.js Experts', 'Custom Software India'
    ],
    mainEntity: {
        '@type': 'Service',
        name: 'AI & Software Development',
        serviceType: 'Software Engineering',
        areaServed: 'Worldwide'
    },
    publisher: {
        '@type': 'Organization',
        name: 'Bluquoise',
        logo: {
            '@type': 'ImageObject',
            url: 'https://www.bluquoise.com/images/bluquoise-logo.png'
        }
    }
}

// Local Business Schema for better local SEO
const localBusinessJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Bluquoise',
    description: 'Leading software development company offering AI development, web & mobile app development, UI/UX design, and MVP development.',
    url: 'https://www.bluquoise.com',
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
    priceRange: '$$',
    openingHoursSpecification: [
        {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '09:00',
            closes: '18:00'
        }
    ],
    aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        reviewCount: '50',
        bestRating: '5'
    }
}

export default function HomePage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
            />
            <Hero />
            <Stats />
            <WhatWeBuild />
            <HowWeWork />
            <TechStackSlider />
            <CaseStudiesPreview />
            <Testimonials />
            <HomeContact />
        </>
    )
}
