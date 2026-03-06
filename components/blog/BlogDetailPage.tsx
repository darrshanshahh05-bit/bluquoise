'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Calendar, Clock, User, Tag, Share2, Twitter, Linkedin, Facebook, ArrowRight } from 'lucide-react'
import styles from './BlogDetailPage.module.css'
import type { BlogPost } from '@/data/blogsData'
import { getRelatedBlogPosts } from '@/data/blogsData'

interface BlogDetailPageProps {
    post: BlogPost;
}

export default function BlogDetailPage({ post }: BlogDetailPageProps) {
    const relatedPosts = getRelatedBlogPosts(post.relatedPosts);

    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
    const shareTitle = post.title;

    return (
        <div className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.container}>
                    <Link href="/blogs" className={styles.backLink}>
                        <ArrowLeft size={18} /> Back to Blog
                    </Link>

                    <motion.div
                        className={styles.heroContent}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className={styles.categoryBadge}>{post.category}</div>

                        <h1 className={styles.title}>{post.title}</h1>

                        <p className={styles.excerpt}>{post.excerpt}</p>

                        <div className={styles.meta}>
                            <div className={styles.author}>
                                <div className={styles.authorAvatar}>
                                    {post.author.name.charAt(0)}
                                </div>
                                <div className={styles.authorInfo}>
                                    <span className={styles.authorName}>{post.author.name}</span>
                                    <span className={styles.authorRole}>{post.author.role}</span>
                                </div>
                            </div>
                            <div className={styles.metaDetails}>
                                <span className={styles.metaItem}>
                                    <Calendar size={16} /> {post.date}
                                </span>
                                <span className={styles.metaItem}>
                                    <Clock size={16} /> {post.readTime}
                                </span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Hero Image */}
                <motion.div
                    className={styles.heroImage}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <img
                        src={post.image}
                        alt={post.title}
                        className={styles.heroImageInner}
                    />
                </motion.div>
            </section>

            {/* Article Content */}
            <section className={styles.articleSection}>
                <div className={styles.articleContainer}>
                    {/* Sidebar */}
                    <aside className={styles.sidebar}>
                        <div className={styles.sidebarSticky}>
                            {/* Share */}
                            <div className={styles.shareBox}>
                                <h4 className={styles.shareTitle}>
                                    <Share2 size={16} /> Share this article
                                </h4>
                                <div className={styles.shareButtons}>
                                    <a
                                        href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.shareBtn}
                                        aria-label="Share on Twitter"
                                    >
                                        <Twitter size={18} />
                                    </a>
                                    <a
                                        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.shareBtn}
                                        aria-label="Share on LinkedIn"
                                    >
                                        <Linkedin size={18} />
                                    </a>
                                    <a
                                        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.shareBtn}
                                        aria-label="Share on Facebook"
                                    >
                                        <Facebook size={18} />
                                    </a>
                                </div>
                            </div>

                            {/* Related Services - Cross linking for SEO */}
                            <div className={styles.servicesBox}>
                                <h4 className={styles.servicesTitle}>
                                    <ArrowRight size={16} /> Related Services
                                </h4>
                                <div className={styles.serviceLinks}>
                                    <Link href="/services/ai-development/" className={styles.serviceLink}>
                                        AI Development <ArrowRight size={14} />
                                    </Link>
                                    <Link href="/services/web/" className={styles.serviceLink}>
                                        Web Development <ArrowRight size={14} />
                                    </Link>
                                    <Link href="/services/mobile/" className={styles.serviceLink}>
                                        Mobile App Dev <ArrowRight size={14} />
                                    </Link>
                                    <Link href="/services/ui-ux/" className={styles.serviceLink}>
                                        UI/UX Design <ArrowRight size={14} />
                                    </Link>
                                </div>
                            </div>

                            {/* Tags */}
                            <div className={styles.tagsBox}>
                                <h4 className={styles.tagsTitle}>
                                    <Tag size={16} /> Tags
                                </h4>
                                <div className={styles.tags}>
                                    {post.tags.map(tag => (
                                        <span key={tag} className={styles.tag}>{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <article className={styles.article}>
                        <motion.div
                            className={styles.articleBody}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            dangerouslySetInnerHTML={{ __html: post.content }}
                        />
                    </article>
                </div>
            </section>

            {/* Author Bio Section */}
            <section className={styles.authorBioSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.authorBioCard}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className={styles.authorBioAvatar}>
                            {post.author.name.charAt(0)}
                        </div>
                        <div className={styles.authorBioContent}>
                            <h3 className={styles.authorBioName}>{post.author.name}</h3>
                            <p className={styles.authorBioRole}>{post.author.role}</p>
                            <p className={styles.authorBioDescription}>
                                {post.author.name} is a {post.author.role.toLowerCase()} at Bluquoise with expertise in building
                                innovative digital products. They are passionate about sharing knowledge and helping
                                teams deliver exceptional results.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Related Posts */}
            <section className={styles.relatedSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.relatedHeader}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className={styles.sectionTitle}>Related Articles</h2>
                        <Link href="/blogs/" className={styles.viewAllLink}>
                            View All <ArrowRight size={16} />
                        </Link>
                    </motion.div>

                    <div className={styles.relatedGrid}>
                        {relatedPosts.map((relatedPost, i) => (
                            <motion.article
                                key={relatedPost.slug}
                                className={styles.relatedCard}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className={styles.relatedImageWrapper}>
                                    <img
                                        src={relatedPost.image}
                                        alt={relatedPost.title}
                                        className={styles.relatedImage}
                                    />
                                </div>
                                <div className={styles.relatedContent}>
                                    <span className={styles.relatedCategory}>{relatedPost.category}</span>
                                    <h3 className={styles.relatedTitle}>
                                        <Link href={`/blogs/${relatedPost.slug}/`}>
                                            {relatedPost.title}
                                        </Link>
                                    </h3>
                                    <div className={styles.relatedMeta}>
                                        <span>{relatedPost.date}</span>
                                        <span>•</span>
                                        <span>{relatedPost.readTime}</span>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className={styles.ctaSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.ctaContent}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2>Want to learn more?</h2>
                        <p>Subscribe to our newsletter for the latest insights, tutorials, and company updates.</p>
                        <div className={styles.ctaForm}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className={styles.ctaInput}
                            />
                            <button className={styles.ctaBtn}>
                                Subscribe <ArrowRight size={18} />
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
