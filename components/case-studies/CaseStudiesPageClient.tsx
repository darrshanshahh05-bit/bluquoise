'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Building2, Clock, TrendingUp, Sparkles } from 'lucide-react'
import styles from './CaseStudiesPage.module.css'
import { caseStudies } from '@/data/caseStudiesData'

// Get unique industries and services for filters
const industries = ['All', ...Array.from(new Set(caseStudies.map(cs => cs.industry)))]
const services = Array.from(new Set(caseStudies.map(cs => cs.service)))

export default function CaseStudiesPageClient() {
    const [activeFilter, setActiveFilter] = useState('All')

    const filteredStudies = activeFilter === 'All'
        ? caseStudies
        : caseStudies.filter(study => study.industry === activeFilter || study.service === activeFilter)

    return (
        <div className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.heroContent}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <span className={styles.label}>
                            <Sparkles size={14} />
                            Success Stories
                        </span>
                        <h1 className={styles.title}>
                            Real Results From <span className={styles.gradient}>Real Partnerships</span>
                        </h1>
                        <p className={styles.description}>
                            Explore how we've helped companies across industries achieve breakthrough results
                            through innovative technology solutions.
                        </p>
                    </motion.div>

                    {/* Stats Bar */}
                    <motion.div
                        className={styles.statsBar}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className={styles.stat}>
                            <span className={styles.statValue}>50+</span>
                            <span className={styles.statLabel}>Projects Delivered</span>
                        </div>
                        <div className={styles.stat}>
                            <span className={styles.statValue}>98%</span>
                            <span className={styles.statLabel}>Client Satisfaction</span>
                        </div>
                        <div className={styles.stat}>
                            <span className={styles.statValue}>15+</span>
                            <span className={styles.statLabel}>Industries Served</span>
                        </div>
                        <div className={styles.stat}>
                            <span className={styles.statValue}>$500M+</span>
                            <span className={styles.statLabel}>Client Revenue Generated</span>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Filters */}
            <section className={styles.filters}>
                <div className={styles.container}>
                    <div className={styles.filterList}>
                        {industries.slice(0, 8).map((filter) => (
                            <button
                                key={filter}
                                className={`${styles.filterBtn} ${activeFilter === filter ? styles.filterActive : ''}`}
                                onClick={() => setActiveFilter(filter)}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Case Studies Grid */}
            <section className={styles.studies}>
                <div className={styles.container}>
                    <div className={styles.grid}>
                        {filteredStudies.map((study, i) => (
                            <motion.article
                                key={study.slug}
                                className={styles.card}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05 }}
                            >
                                <Link href={`/case-studies/${study.slug}`} className={styles.cardLink}>
                                    {/* Card Header */}
                                    <div className={styles.cardHeader}>
                                        <div className={styles.cardMeta}>
                                            <span className={styles.industry}>
                                                <Building2 size={14} />
                                                {study.industry}
                                            </span>
                                            <span className={styles.duration}>
                                                <Clock size={12} />
                                                {study.duration}
                                            </span>
                                        </div>
                                        <span className={styles.serviceBadge}>{study.service}</span>
                                    </div>

                                    {/* Card Body */}
                                    <div className={styles.cardBody}>
                                        <h2 className={styles.cardTitle}>{study.title}</h2>
                                        <p className={styles.cardClient}>for {study.client}</p>
                                        <p className={styles.cardSummary}>{study.summary}</p>
                                    </div>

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

                                    {/* Tech Stack Preview */}
                                    <div className={styles.techStack}>
                                        {study.techStack.slice(0, 4).map((tech) => (
                                            <span key={tech} className={styles.techBadge}>{tech}</span>
                                        ))}
                                        {study.techStack.length > 4 && (
                                            <span className={styles.techMore}>+{study.techStack.length - 4}</span>
                                        )}
                                    </div>

                                    {/* CTA */}
                                    <span className={styles.cardCta}>
                                        View Case Study <ArrowRight size={16} />
                                    </span>
                                </Link>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className={styles.cta}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.ctaContent}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2>Ready to Be Our Next Success Story?</h2>
                        <p>Let's discuss how we can help transform your business with cutting-edge technology solutions.</p>
                        <Link href="/contact" className={styles.ctaBtn}>
                            Start Your Project <ArrowRight size={18} />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
