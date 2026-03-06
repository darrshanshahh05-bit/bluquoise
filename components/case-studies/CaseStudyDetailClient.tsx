'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ChevronLeft, Building2, Tag, ArrowRight } from 'lucide-react'
import styles from './CaseStudyDetail.module.css'

interface CaseStudy {
    id: string
    title: string
    client: string
    industry: string
    industrySlug: string
    service: string
    serviceSlug: string
    category: string
    excerpt: string
    challenge: {
        description: string
        painPoints: string[]
    }
    approach: {
        description: string
        phases: { title: string; description: string }[]
    }
    solution: {
        description: string
        features: string[]
    }
    outcomes: {
        description: string
        metrics: { label: string; value: string }[]
    }
    techStack: { name: string; category: string }[]
    tags: string[]
}

interface RelatedStudy {
    slug: string
    title: string
    client: string
    industry: string
    excerpt: string
}

export default function CaseStudyDetailClient({
    study,
    relatedStudies
}: {
    study: CaseStudy
    relatedStudies: RelatedStudy[]
}) {
    return (
        <div className={styles.page}>
            {/* Hero */}
            <section className={styles.hero}>
                <div className={styles.container}>
                    <Link href="/case-studies" className={styles.backLink}>
                        <ChevronLeft size={18} />
                        Back to Case Studies
                    </Link>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className={styles.tags}>
                            {study.tags.map((tag) => (
                                <span key={tag} className={styles.tag}>{tag}</span>
                            ))}
                        </div>

                        <h1 className={styles.title}>{study.title}</h1>

                        <div className={styles.meta}>
                            <span><Building2 size={16} /> {study.client}</span>
                            <span><Tag size={16} /> {study.industry}</span>
                            <Link href={`/services/${study.serviceSlug}`} className={styles.serviceLink}>
                                <Tag size={16} /> {study.service}
                            </Link>
                        </div>

                        <p className={styles.excerpt}>{study.excerpt}</p>
                    </motion.div>
                </div>
            </section>

            {/* Challenge */}
            <section className={styles.section}>
                <div className={styles.container}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className={styles.sectionLabel}>The Challenge</span>
                        <h2 className={styles.sectionTitle}>Understanding the Problem</h2>
                        <p className={styles.sectionDescription}>{study.challenge.description}</p>

                        <div className={styles.painPoints}>
                            <h3>Pain Points Identified</h3>
                            <ul>
                                {study.challenge.painPoints.map((point, i) => (
                                    <li key={i}>
                                        <span className={styles.pointNumber}>{i + 1}</span>
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Approach */}
            <section className={`${styles.section} ${styles.bgLight}`}>
                <div className={styles.container}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className={styles.sectionLabel}>Our Approach</span>
                        <h2 className={styles.sectionTitle}>How We Tackled It</h2>
                        <p className={styles.sectionDescription}>{study.approach.description}</p>

                        <div className={styles.phases}>
                            {study.approach.phases.map((phase, i) => (
                                <div key={i} className={styles.phase}>
                                    <div className={styles.phaseNumber}>{i + 1}</div>
                                    <div className={styles.phaseContent}>
                                        <h4>{phase.title}</h4>
                                        <p>{phase.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Tech Stack */}
            <section className={styles.section}>
                <div className={styles.container}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className={styles.sectionLabel}>Technology</span>
                        <h2 className={styles.sectionTitle}>Tech Stack</h2>

                        <div className={styles.techGrid}>
                            {study.techStack.map((tech, i) => (
                                <div key={i} className={styles.techItem}>
                                    <span className={styles.techName}>{tech.name}</span>
                                    <span className={styles.techCategory}>{tech.category}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Solution */}
            <section className={`${styles.section} ${styles.bgLight}`}>
                <div className={styles.container}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className={styles.sectionLabel}>The Solution</span>
                        <h2 className={styles.sectionTitle}>What We Built</h2>
                        <p className={styles.sectionDescription}>{study.solution.description}</p>

                        <div className={styles.features}>
                            {study.solution.features.map((feature, i) => (
                                <div key={i} className={styles.feature}>
                                    <span className={styles.featureIcon}>✓</span>
                                    {feature}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Outcomes */}
            <section className={styles.section}>
                <div className={styles.container}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className={styles.sectionLabel}>The Results</span>
                        <h2 className={styles.sectionTitle}>Key Outcomes</h2>
                        <p className={styles.sectionDescription}>{study.outcomes.description}</p>

                        <div className={styles.metrics}>
                            {study.outcomes.metrics.map((metric, i) => (
                                <div key={i} className={styles.metric}>
                                    <span className={styles.metricValue}>{metric.value}</span>
                                    <span className={styles.metricLabel}>{metric.label}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Related */}
            {relatedStudies.length > 0 && (
                <section className={`${styles.section} ${styles.bgDark}`}>
                    <div className={styles.container}>
                        <h2 className={styles.relatedTitle}>Related Case Studies</h2>
                        <div className={styles.relatedGrid}>
                            {relatedStudies.map((related) => (
                                <Link
                                    key={related.slug}
                                    href={`/case-studies/${related.slug}`}
                                    className={styles.relatedCard}
                                >
                                    <span className={styles.relatedIndustry}>{related.industry}</span>
                                    <h3>{related.title}</h3>
                                    <p>{related.excerpt}</p>
                                    <span className={styles.relatedLink}>
                                        View Case Study <ArrowRight size={16} />
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* CTA */}
            <section className={styles.cta}>
                <div className={styles.container}>
                    <h2>Ready to Build Something Great?</h2>
                    <p>Let's discuss how we can help transform your business.</p>
                    <Link href="/contact" className={styles.ctaBtn}>
                        Start a Project <ArrowRight size={18} />
                    </Link>
                </div>
            </section>
        </div>
    )
}
