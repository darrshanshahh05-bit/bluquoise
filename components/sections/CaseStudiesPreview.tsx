'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Building2, TrendingUp, Sparkles } from 'lucide-react'
import styles from './CaseStudiesPreview.module.css'
import { caseStudies } from '@/data/caseStudiesData'

// Get featured case studies (one from each service type)
const featuredStudies = [
    caseStudies.find(cs => cs.serviceSlug === 'ai-development'),
    caseStudies.find(cs => cs.serviceSlug === 'mobile'),
    caseStudies.find(cs => cs.serviceSlug === 'web'),
].filter(Boolean).slice(0, 3)

export default function CaseStudiesPreview() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <span className={styles.label}>
                        <Sparkles size={14} />
                        Customer Success Stories
                    </span>
                    <h2 className={styles.title}>Real Results From Real Partnerships</h2>
                    <p className={styles.description}>
                        See how we've helped businesses across industries achieve breakthrough results
                        through innovative technology solutions.
                    </p>
                </motion.div>

                <div className={styles.grid}>
                    {featuredStudies.map((study, i) => study && (
                        <motion.article
                            key={study.slug}
                            className={styles.card}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <Link href={`/case-studies/${study.slug}/`} className={styles.cardLink}>
                                {/* Header */}
                                <div className={styles.cardHeader}>
                                    <span className={styles.industry}>
                                        <Building2 size={14} />
                                        {study.industry}
                                    </span>
                                    <span className={styles.serviceBadge}>{study.service}</span>
                                </div>

                                {/* Content */}
                                <h3 className={styles.cardTitle}>{study.title}</h3>
                                <p className={styles.cardClient}>for {study.client}</p>
                                <p className={styles.cardDescription}>{study.summary}</p>

                                {/* Metrics */}
                                <div className={styles.metrics}>
                                    {study.results.slice(0, 3).map((result) => (
                                        <div key={result.metric} className={styles.metric}>
                                            <TrendingUp size={14} className={styles.metricIcon} />
                                            <div>
                                                <span className={styles.metricValue}>{result.value}</span>
                                                <span className={styles.metricLabel}>{result.metric}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Tech Stack */}
                                <div className={styles.cardFooter}>
                                    <div className={styles.techStack}>
                                        {study.techStack.slice(0, 3).map((tech) => (
                                            <span key={tech} className={styles.techBadge}>{tech}</span>
                                        ))}
                                        {study.techStack.length > 3 && (
                                            <span className={styles.techMore}>+{study.techStack.length - 3}</span>
                                        )}
                                    </div>
                                    <span className={styles.cardCta}>
                                        View <ArrowRight size={14} />
                                    </span>
                                </div>
                            </Link>
                        </motion.article>
                    ))}
                </div>

                <motion.div
                    className={styles.cta}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <Link href="/case-studies/" className={styles.ctaBtn}>
                        View All Success Stories <ArrowRight size={18} />
                    </Link>
                </motion.div>
            </div>
        </section>
    )
}
