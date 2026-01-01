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

    return {
        title: `${post.title} | Blog`,
        description: post.excerpt,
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

    return <BlogDetailPage post={post} />
}
