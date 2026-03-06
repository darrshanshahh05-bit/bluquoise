import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import BlogDetailPage from '@/components/blog/BlogDetailPage'
import { getBlogPostBySlug, blogPosts } from '@/data/blogsData'

interface BlogDetailProps {
    params: { slug: string }
}

export async function generateMetadata({ params }: BlogDetailProps): Promise<Metadata> {
    const post = getBlogPostBySlug(params.slug)

    if (!post) {
        return {
            title: 'Blog Post Not Found',
        }
    }

    // SEO Limit: Title < 60 chars, Description < 160 chars
    const seoTitle = post.title.length > 45 ? `${post.title.substring(0, 42)}...` : post.title
    const seoDescription = post.excerpt.length > 155 ? `${post.excerpt.substring(0, 152)}...` : post.excerpt

    return {
        title: `${seoTitle} | Bluquoise Blog`,
        description: seoDescription,
        keywords: [
            ...post.tags,
            'software development blog',
            'technology insights',
            'Bluquoise blog',
            post.category,
        ],
        openGraph: {
            title: post.title,
            description: post.excerpt,
            url: `https://www.bluquoise.com/blogs/${post.slug}/`,
            type: 'article',
            siteName: 'Bluquoise',
            images: [post.image || 'https://www.bluquoise.com/images/og-image.jpg'],
            publishedTime: post.date,
            authors: [post.author.name],
        },
        twitter: {
            card: 'summary_large_image',
            title: post.title,
            description: post.excerpt,
            images: [post.image || 'https://www.bluquoise.com/images/og-image.jpg'],
            creator: '@bluquoise',
            site: '@bluquoise',
        },
        alternates: {
            canonical: `https://www.bluquoise.com/blogs/${post.slug}/`,
        },
    }
}

export async function generateStaticParams() {
    return blogPosts.map((post) => ({
        slug: post.slug,
    }))
}

export default function BlogPostPage({ params }: BlogDetailProps) {
    const post = getBlogPostBySlug(params.slug)

    if (!post) {
        notFound()
    }

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        abstract: post.excerpt,
        author: {
            '@type': 'Person',
            name: post.author.name,
            jobTitle: post.author.role || 'Expert Contributor',
            worksFor: {
                '@type': 'Organization',
                name: 'Bluquoise'
            }
        },
        publisher: {
            '@type': 'Organization',
            name: 'Bluquoise',
            url: 'https://www.bluquoise.com/',
        },
        datePublished: post.date,
        dateModified: new Date().toISOString().split('T')[0],
        url: `https://www.bluquoise.com/blogs/${post.slug}/`,
        image: post.image,
        keywords: post.tags.join(', '),
        genre: post.category,
        wordCount: post.excerpt.split(' ').length > 200 ? '1200+' : '800+',
        inLanguage: 'en-US'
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
                name: 'Blog',
                item: 'https://www.bluquoise.com/blogs/',
            },
            {
                '@type': 'ListItem',
                position: 3,
                name: post.title,
                item: `https://www.bluquoise.com/blogs/${post.slug}/`,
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
            <BlogDetailPage post={post} />
        </>
    )
}
