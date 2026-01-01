'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Building2, Clock, TrendingUp } from 'lucide-react'
import styles from './CaseStudyCard.module.css'
import type { CaseStudy } from '@/data/caseStudiesData'

interface CaseStudyCardProps {
    caseStudy: CaseStudy;
    index?: number;
}

export default function CaseStudyCard({ caseStudy, index = 0 }: CaseStudyCardProps) {
    return (
        <motion.article
            className={styles.card}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
        >
            <Link href={`/case-studies/${caseStudy.slug}`} className={styles.cardLink}>
                {/* Card Header */}
                <div className={styles.cardHeader}>
                    <div className={styles.cardMeta}>
                        <span className={styles.industry}>
                            <Building2 size={14} />
                            {caseStudy.industry}
                        </span>
                        <span className={styles.duration}>
                            <Clock size={12} />
                            {caseStudy.duration}
                        </span>
                    </div>
                    <span className={styles.serviceBadge}>{caseStudy.service}</span>
                </div>

                {/* Card Body */}
                <div className={styles.cardBody}>
                    <h3 className={styles.title}>{caseStudy.title}</h3>
                    <p className={styles.client}>for {caseStudy.client}</p>
                    <p className={styles.summary}>{caseStudy.summary}</p>
                </div>

                {/* Metrics */}
                <div className={styles.metrics}>
                    {caseStudy.results.slice(0, 3).map((result) => (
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
                    {caseStudy.techStack.slice(0, 4).map((tech) => (
                        <span key={tech} className={styles.techBadge}>{tech}</span>
                    ))}
                    {caseStudy.techStack.length > 4 && (
                        <span className={styles.techMore}>+{caseStudy.techStack.length - 4}</span>
                    )}
                </div>

                {/* CTA */}
                <span className={styles.readMore}>
                    View Case Study <ArrowRight size={16} />
                </span>
            </Link>
        </motion.article>
    )
}
