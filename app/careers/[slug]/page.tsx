import type { Metadata } from 'next'
import CareerDetailClient from '@/components/careers/CareerDetailClient'

// Sample job data (in production this would come from database)
const jobs: Record<string, {
    id: string
    title: string
    department: string
    location: string
    type: string
    experience: string
    vacancies: number
    description: string
    responsibilities: string[]
    requirements: string[]
    skills: string[]
    benefits: string[]
    tags: string[]
}> = {
    'senior-react-developer': {
        id: '1',
        title: 'Senior React Developer',
        department: 'Engineering',
        location: 'Remote',
        type: 'Full-time',
        experience: '5+ years',
        vacancies: 3,
        description: 'We are looking for a Senior React Developer with strong expertise in building modern web applications. You will be responsible for developing and maintaining high-quality React applications, collaborating with cross-functional teams, and mentoring junior developers.',
        responsibilities: [
            'Develop and maintain high-quality React applications with TypeScript',
            'Collaborate with designers and backend engineers to implement features',
            'Write clean, maintainable, and well-documented code',
            'Participate in code reviews and provide constructive feedback',
            'Mentor junior developers and share knowledge with the team',
            'Optimize applications for maximum performance',
            'Stay up-to-date with emerging technologies and best practices',
        ],
        requirements: [
            '5+ years of experience in frontend development',
            'Strong proficiency in React and TypeScript',
            'Experience with state management (Redux, Zustand, etc.)',
            'Familiarity with modern build tools (Vite, Webpack)',
            'Understanding of RESTful APIs and GraphQL',
            'Experience with testing frameworks (Jest, React Testing Library)',
            'Excellent problem-solving and communication skills',
        ],
        skills: ['React', 'TypeScript', 'Next.js', 'Redux', 'GraphQL'],
        benefits: [
            'Remote-first company with flexible hours',
            '100% company-paid health insurance for you & dependents',
            'Unlimited paid vacation and company holidays',
            'Monthly performance bonus',
            'Weekly 5-day work week (2 days off)',
            'Annual salary reviews',
            'Professional development budget',
            'Latest equipment provided',
        ],
        tags: ['React', 'TypeScript', 'Full-time', 'Remote'],
    },
    'nodejs-backend-engineer': {
        id: '2',
        title: 'Node.js Backend Engineer',
        department: 'Engineering',
        location: 'Remote',
        type: 'Full-time',
        experience: '4+ years',
        vacancies: 2,
        description: 'Join our backend team to build scalable APIs and microservices. You will work on designing and implementing robust server-side solutions that power our client applications.',
        responsibilities: [
            'Design and implement scalable microservices architecture',
            'Build RESTful and GraphQL APIs',
            'Optimize database queries and application performance',
            'Implement security best practices',
            'Write comprehensive unit and integration tests',
            'Collaborate with frontend teams on API design',
            'Participate in on-call rotation for production support',
        ],
        requirements: [
            '4+ years of Node.js backend development experience',
            'Strong knowledge of Express.js or NestJS',
            'Experience with PostgreSQL and MongoDB',
            'Understanding of microservices architecture',
            'Familiarity with Docker and Kubernetes',
            'Experience with message queues (RabbitMQ, Kafka)',
            'Knowledge of CI/CD pipelines',
        ],
        skills: ['Node.js', 'TypeScript', 'PostgreSQL', 'MongoDB', 'Docker'],
        benefits: [
            'Remote-first company with flexible hours',
            '100% company-paid health insurance',
            'Unlimited paid vacation',
            'Monthly performance bonus',
            'Professional development budget',
        ],
        tags: ['Node.js', 'Backend', 'Full-time', 'Remote'],
    },
    'ui-ux-designer': {
        id: '3',
        title: 'UI/UX Designer',
        department: 'Design',
        location: 'Remote',
        type: 'Full-time',
        experience: '3+ years',
        vacancies: 2,
        description: 'Create exceptional user experiences that delight our clients and their users. You will lead the design process from research to final handoff, collaborating closely with product and engineering teams.',
        responsibilities: [
            'Lead design projects from concept to delivery',
            'Conduct user research and usability testing',
            'Create wireframes, prototypes, and high-fidelity designs',
            'Build and maintain design systems',
            'Collaborate with developers on implementation',
            'Present designs to stakeholders and clients',
            'Stay current with design trends and tools',
        ],
        requirements: [
            '3+ years of UI/UX design experience',
            'Strong portfolio demonstrating design process',
            'Proficiency in Figma and design tools',
            'Experience with design systems',
            'Understanding of accessibility standards',
            'Excellent communication and presentation skills',
            'Ability to work in a fast-paced environment',
        ],
        skills: ['Figma', 'UI Design', 'UX Research', 'Prototyping', 'Design Systems'],
        benefits: [
            'Remote-first company',
            'Creative freedom and ownership',
            'Health insurance coverage',
            'Professional development budget',
            'Latest design tools and software',
        ],
        tags: ['UI/UX', 'Design', 'Full-time', 'Remote'],
    },
}

export async function generateStaticParams() {
    return Object.keys(jobs).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params
    const job = jobs[slug]
    if (!job) return { title: 'Job Not Found' }
    // SEO Limit: Title < 60 chars, Description < 160 chars
    const seoTitle = job.title.length > 40 ? `${job.title.substring(0, 37)}...` : job.title
    const seoDescription = job.description.length > 155 ? `${job.description.substring(0, 152)}...` : job.description

    return {
        title: `${seoTitle} | Careers at Bluquoise`,
        description: seoDescription,
        keywords: [
            ...job.skills,
            ...job.tags,
            'job opening',
            'career opportunity',
            'Bluquoise careers',
            `${job.department} jobs`,
            `${job.location} developer jobs`,
        ],
        openGraph: {
            title: `${job.title} | Careers at Bluquoise`,
            description: job.description,
            url: `https://www.bluquoise.com/careers/${slug}/`,
            type: 'website',
            siteName: 'Bluquoise',
            images: ['https://www.bluquoise.com/images/og-image.jpg'],
        },
        twitter: {
            card: 'summary_large_image',
            title: `${job.title} | We're Hiring!`,
            description: `${job.type} · ${job.location} · ${job.experience} experience`,
            images: ['https://www.bluquoise.com/images/og-image.jpg'],
            creator: '@bluquoise',
            site: '@bluquoise',
        },
        alternates: {
            canonical: `https://www.bluquoise.com/careers/${slug}/`,
        },
    }
}

export default async function CareerDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const job = jobs[slug]

    if (!job) {
        return (
            <div style={{ padding: '200px 20px', textAlign: 'center' }}>
                <h1>Job Not Found</h1>
                <p>The position you're looking for doesn't exist or has been filled.</p>
            </div>
        )
    }

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'JobPosting',
        title: job.title,
        description: job.description,
        datePosted: '2026-02-12',
        validThrough: '2026-06-30',
        employmentType: job.type === 'Full-time' ? 'FULL_TIME' : 'PART_TIME',
        hiringOrganization: {
            '@type': 'Organization',
            name: 'Bluquoise',
            sameAs: 'https://www.bluquoise.com/',
            logo: 'https://www.bluquoise.com/images/bluquoise-logo.png',
        },
        jobLocation: {
            '@type': 'Place',
            address: {
                '@type': 'PostalAddress',
                addressLocality: 'Mumbai',
                addressRegion: 'Maharashtra',
                addressCountry: 'IN',
            },
        },
        jobLocationType: 'TELECOMMUTE',
        applicantLocationRequirements: {
            '@type': 'Country',
            name: 'India',
        },
        skills: job.skills.join(', '),
        experienceRequirements: job.experience,
        qualifications: job.requirements.join('; '),
    }

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <CareerDetailClient job={job} />
        </>
    )
}
