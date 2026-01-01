import { Metadata } from 'next'
import AIDevelopmentPage from '@/components/services/AIDevelopmentPage'

export const metadata: Metadata = {
    title: 'AI Development Services | Machine Learning & LLM Solutions India',
    description: 'Build production-ready AI solutions with LLM integration, RAG pipelines, chatbots, and autonomous agents. Expert AI development company in India. Transform your business with artificial intelligence.',
    keywords: [
        'AI development services India',
        'machine learning development',
        'LLM integration services',
        'ChatGPT integration',
        'AI chatbot development',
        'RAG pipeline development',
        'artificial intelligence solutions',
        'AI consulting India',
        'GPT-4 integration',
        'custom AI development',
        'AI automation',
        'natural language processing',
        'computer vision development',
        'AI MVP development',
    ],
    openGraph: {
        title: 'AI Development Services | Machine Learning & LLM Solutions',
        description: 'Build production-ready AI solutions with LLM integration, RAG pipelines, and autonomous agents. Expert AI development in India.',
        url: 'https://www.bluquoise.com/services/ai-development',
        images: ['/images/og-image.jpg'],
    },
    alternates: {
        canonical: 'https://www.bluquoise.com/services/ai-development',
    },
}

// Structured data for AI Development Service
const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'AI Development Services',
    provider: {
        '@type': 'Organization',
        name: 'Bluquoise',
        url: 'https://www.bluquoise.com',
    },
    description: 'Build production-ready AI solutions with LLM integration, RAG pipelines, chatbots, and autonomous agents.',
    serviceType: 'AI Development',
    areaServed: {
        '@type': 'Country',
        name: 'India',
    },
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

export default function Page() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <AIDevelopmentPage />
        </>
    )
}
