import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import CaseStudyDetailPage from '@/components/case-studies/CaseStudyDetailPage'
import { caseStudies, getCaseStudyBySlug } from '@/data/caseStudiesData'

interface PageProps {
    params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
    return caseStudies.map((cs) => ({
        slug: cs.slug,
    }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params
    const caseStudy = getCaseStudyBySlug(slug)

    if (!caseStudy) {
        return {
            title: 'Case Study Not Found | Bluquoise',
        }
    }

    return {
        title: `${caseStudy.title} | Case Study | Bluquoise`,
        description: caseStudy.summary,
    }
}

export default async function Page({ params }: PageProps) {
    const { slug } = await params
    const caseStudy = getCaseStudyBySlug(slug)

    if (!caseStudy) {
        notFound()
    }

    return <CaseStudyDetailPage caseStudy={caseStudy} />
}
