import type { Metadata } from 'next'
import ResourcesClient from '@/components/expertise/Resources'

export const metadata: Metadata = {
    title: 'Talent Resources',
    description: 'Access our pool of vetted top-tier engineering talent and product experts.',
}

export default function ResourcesPage() {
    return <ResourcesClient />
}
