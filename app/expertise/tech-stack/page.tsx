import type { Metadata } from 'next'
import TechStackClient from '@/components/expertise/TechStack'

export const metadata: Metadata = {
    title: 'Technology Stack',
    description: 'A detailed look at the frameworks, languages, and tools we use to build software.',
}

export default function TechStackPage() {
    return <TechStackClient />
}
