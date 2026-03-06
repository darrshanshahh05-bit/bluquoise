import { Metadata } from 'next'
import AIDevelopmentPage from '@/components/services/AIDevelopmentPage'

export const metadata: Metadata = {
    title: 'Hire Top AI Developers India | Custom Machine Learning & LLM Solutions',
    description: 'Transform your business with production-ready AI. Hire expert developers for LLM integration, RAG pipelines, and AI chatbots. Deployed in 48 hours. Get a free AI consultation today!',
    keywords: [
        'Hire AI developers India', 'custom AI solutions for business', 'LLM integration services',
        'machine learning development Mumbai', 'RAG pipeline experts', 'AI chatbot development company',
        'hire generative AI engineers', 'AI automation services India', 'enterprise AI strategy',
        'NLP development company', 'AI MVP development', 'GPT-4 integration services',
        'AI consulting Mumbai', 'best AI agency India', 'scaling AI solutions'
    ],
    openGraph: {
        title: 'Hire Top AI Developers India | LLM, RAG & Chatbot Solutions',
        description: 'Scale your business with production-ready AI solutions. Experts in LLM, RAG, and AI agents. Get started with Bluquoise.',
        url: 'https://www.bluquoise.com/services/ai-development/',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        type: 'website',
        siteName: 'Bluquoise',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Hire Expert AI Developers India | Bluquoise',
        description: 'Accelerate your AI roadmap with our expert engineers. LLM, RAG, and custom ML models. 48-hour onboarding.',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        creator: '@bluquoise',
        site: '@bluquoise',
    },
    alternates: {
        canonical: 'https://www.bluquoise.com/services/ai-development/',
    },
}

const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'AI Development Services',
    provider: {
        '@type': 'Organization',
        name: 'Bluquoise',
        url: 'https://www.bluquoise.com/',
    },
    description: 'Build production-ready AI solutions with LLM integration, RAG pipelines, chatbots, and autonomous agents.',
    serviceType: 'AI Development',
    areaServed: [
        { '@type': 'Country', name: 'India' },
        { '@type': 'Country', name: 'United States' },
        { '@type': 'Country', name: 'United Kingdom' },
    ],
    hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'AI Development Services',
        itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'LLM Integration' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'RAG Pipeline Development' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI Chatbot Development' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Machine Learning Solutions' } },
        ],
    },
}

const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        {
            '@type': 'Question',
            name: 'How long does it take to build an AI solution?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Timelines vary based on complexity. A simple chatbot can be deployed in 2-4 weeks, while complex RAG systems or custom ML models typically take 2-3 months.'
            }
        },
        {
            '@type': 'Question',
            name: 'How do you ensure data privacy and security?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'We implement enterprise-grade security practices including data encryption, access controls, and audit logging. We can deploy solutions on your private cloud or on-premise infrastructure.'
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
        { '@type': 'ListItem', position: 3, name: 'AI Development', item: 'https://www.bluquoise.com/services/ai-development/' },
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
            <AIDevelopmentPage />
        </>
    )
}
