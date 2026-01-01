import type { Metadata } from 'next'
import CareersPageClient from '@/components/careers/CareersPageClient'

export const metadata: Metadata = {
    title: 'Careers',
    description: 'Join the Bluquoise team. Explore exciting career opportunities and help us build the future of technology.',
}

export default function CareersPage() {
    return <CareersPageClient />
}
