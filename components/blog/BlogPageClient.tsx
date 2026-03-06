'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Calendar, User, ArrowRight, Clock } from 'lucide-react'
import styles from './BlogPage.module.css'
import { blogPosts } from '@/data/blogsData'

export default function BlogPageClient() {
    return (
        <div className={styles.page}>
            {/* Hero */}
            <section className={styles.hero}>
                <div className={styles.container}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <span className={styles.label}>Our Blog</span>
                        <h1 className={styles.title}>Insights & Perspectives</h1>
                        <p className={styles.description}>
                            Thoughts on technology, design, and business from our team of experts.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Blog List */}
            <section className={styles.posts}>
                <div className={styles.container}>
                    <div className={styles.grid}>
                        {blogPosts.map((post, i) => (
                            <motion.article
                                key={post.slug}
                                className={styles.card}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className={styles.imageWrapper}>
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className={styles.postImage}
                                    />
                                </div>
                                <div className={styles.content}>
                                    <div className={styles.meta}>
                                        <span className={styles.category}>{post.category}</span>
                                        <span className={styles.date}>
                                            <Calendar size={14} /> {post.date}
                                        </span>
                                    </div>

                                    <h2 className={styles.postTitle}>
                                        <Link href={`/blogs/${post.slug}/`}>{post.title}</Link>
                                    </h2>
                                    <p className={styles.excerpt}>{post.excerpt}</p>

                                    <div className={styles.footer}>
                                        <div className={styles.author}>
                                            <User size={14} /> {post.author.name}
                                        </div>
                                        <Link href={`/blogs/${post.slug}/`} className={styles.readMore}>
                                            Read More <ArrowRight size={16} />
                                        </Link>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
