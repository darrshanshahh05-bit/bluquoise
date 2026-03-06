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

    // SEO Limit: Title < 60 chars (suffix is 13-15 chars)
    const seoTitle = caseStudy.title.length > 40 ? `${caseStudy.title.substring(0, 37)}...` : caseStudy.title
    const seoDescription = caseStudy.summary.length > 155 ? `${caseStudy.summary.substring(0, 152)}...` : caseStudy.summary

    return {
        title: `${seoTitle} | Case Study | Bluquoise`,
        description: seoDescription,
        keywords: [
            ...caseStudy.techStack,
            caseStudy.industry,
            caseStudy.service,
            'case study',
            'software development project',
            'Bluquoise portfolio',
        ],
        openGraph: {
            title: `${caseStudy.title} | Case Study`,
            description: caseStudy.summary,
            url: `https://www.bluquoise.com/case-studies/${caseStudy.slug}/`,
            type: 'article',
            siteName: 'Bluquoise',
            images: [caseStudy.heroImage || caseStudy.thumbnail || 'https://www.bluquoise.com/images/og-image.jpg'],
        },
        twitter: {
            card: 'summary_large_image',
            title: `${caseStudy.title} | Bluquoise Case Study`,
            description: caseStudy.summary,
            images: [caseStudy.heroImage || caseStudy.thumbnail || 'https://www.bluquoise.com/images/og-image.jpg'],
            creator: '@bluquoise',
            site: '@bluquoise',
        },
        alternates: {
            canonical: `https://www.bluquoise.com/case-studies/${caseStudy.slug}/`,
        },
    }
}

export default async function Page({ params }: PageProps) {
    const { slug } = await params
    const caseStudy = getCaseStudyBySlug(slug)

    if (!caseStudy) {
        notFound()
    }

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: caseStudy.title,
        description: caseStudy.summary,
        url: `https://www.bluquoise.com/case-studies/${caseStudy.slug}/`,
        author: {
            '@type': 'Organization',
            name: 'Bluquoise',
            url: 'https://www.bluquoise.com/',
        },
        publisher: {
            '@type': 'Organization',
            name: 'Bluquoise',
            logo: {
                '@type': 'ImageObject',
                url: 'https://www.bluquoise.com/images/bluquoise-logo.png'
            }
        },
        datePublished: '2024-01-01',
        dateModified: new Date().toISOString().split('T')[0],
        about: {
            '@type': 'Thing',
            name: caseStudy.industry,
        },
        mentions: caseStudy.techStack.map(tech => ({
            '@type': 'Thing',
            name: tech
        })),
        keywords: caseStudy.techStack.join(', ')
    }

    const breadcrumbLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://www.bluquoise.com',
            },
            {
                '@type': 'ListItem',
                position: 2,
                name: 'Case Studies',
                item: 'https://www.bluquoise.com/case-studies/',
            },
            {
                '@type': 'ListItem',
                position: 3,
                name: caseStudy.title,
                item: `https://www.bluquoise.com/case-studies/${caseStudy.slug}/`,
            },
        ],
    }

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
            />
            <CaseStudyDetailPage caseStudy={caseStudy} />
        </>
    )
}
