'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Search, Filter, Building2, Clock, TrendingUp, ArrowRight, Sparkles } from 'lucide-react'
import styles from './CaseStudiesListPage.module.css'
import { caseStudies } from '@/data/caseStudiesData'

const industries = ['All', 'Healthcare', 'E-Commerce', 'Logistics & Supply Chain', 'Education', 'Real Estate', 'Travel', 'FinTech', 'SaaS', 'Food & Beverage']
const services = ['All', 'ai-development', 'product-strategy', 'mobile', 'web', 'ui-ux', 'mvp']

const serviceLabels: Record<string, string> = {
    'All': 'All Services',
    'ai-development': 'AI Development',
    'product-strategy': 'Product Strategy',
    'mobile': 'Mobile Development',
    'web': 'Web Development',
    'ui-ux': 'UI/UX Design',
    'mvp': 'MVP Development',
}

export default function CaseStudiesListPage() {
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedIndustry, setSelectedIndustry] = useState('All')
    const [selectedService, setSelectedService] = useState('All')

    const filteredCaseStudies = useMemo(() => {
        return caseStudies.filter((cs) => {
            const matchesSearch = searchQuery === '' ||
                cs.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                cs.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
                cs.summary.toLowerCase().includes(searchQuery.toLowerCase())

            const matchesIndustry = selectedIndustry === 'All' || cs.industry === selectedIndustry
            const matchesService = selectedService === 'All' || cs.serviceSlug === selectedService

            return matchesSearch && matchesIndustry && matchesService
        })
    }, [searchQuery, selectedIndustry, selectedService])

    return (
        <div className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.heroContent}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className={styles.badge}>
                            <Sparkles size={14} />
                            Success Stories
                        </span>
                        <h1 className={styles.heroTitle}>
                            Real Results From <span className={styles.gradient}>Real Partnerships</span>
                        </h1>
                        <p className={styles.heroDescription}>
                            Explore our portfolio of successful projects across various industries.
                            Each case study showcases our approach and the measurable results delivered.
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
                            <span className={styles.statValue}>24/7</span>
                            <span className={styles.statLabel}>Support Available</span>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Filters Section */}
            <section className={styles.filtersSection}>
                <div className={styles.container}>
                    <div className={styles.filtersGrid}>
                        <div className={styles.searchBox}>
                            <Search size={20} />
                            <input
                                type="text"
                                placeholder="Search case studies..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        <div className={styles.filterGroup}>
                            <Filter size={18} />
                            <select
                                value={selectedIndustry}
                                onChange={(e) => setSelectedIndustry(e.target.value)}
                            >
                                {industries.map((industry) => (
                                    <option key={industry} value={industry}>
                                        {industry === 'All' ? 'All Industries' : industry}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className={styles.filterGroup}>
                            <Filter size={18} />
                            <select
                                value={selectedService}
                                onChange={(e) => setSelectedService(e.target.value)}
                            >
                                {services.map((service) => (
                                    <option key={service} value={service}>
                                        {serviceLabels[service]}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <p className={styles.resultsCount}>
                        Showing {filteredCaseStudies.length} of {caseStudies.length} case studies
                    </p>
                </div>
            </section>

            {/* Case Studies Grid */}
            <section className={styles.gridSection}>
                <div className={styles.container}>
                    {filteredCaseStudies.length > 0 ? (
                        <div className={styles.caseStudiesGrid}>
                            {filteredCaseStudies.map((cs, i) => (
                                <motion.article
                                    key={cs.slug}
                                    className={styles.card}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.05 }}
                                >
                                    <Link href={`/case-studies/${cs.slug}`} className={styles.cardLink}>
                                        {/* Header */}
                                        <div className={styles.cardHeader}>
                                            <span className={styles.industry}>
                                                <Building2 size={14} />
                                                {cs.industry}
                                            </span>
                                            <span className={styles.serviceBadge}>{cs.service}</span>
                                        </div>

                                        {/* Body */}
                                        <h2 className={styles.cardTitle}>{cs.title}</h2>
                                        <p className={styles.cardClient}>for {cs.client}</p>
                                        <p className={styles.cardSummary}>{cs.summary}</p>

                                        {/* Metrics */}
                                        <div className={styles.metrics}>
                                            {cs.results.slice(0, 3).map((result) => (
                                                <div key={result.metric} className={styles.metric}>
                                                    <TrendingUp size={14} className={styles.metricIcon} />
                                                    <div>
                                                        <span className={styles.metricValue}>{result.value}</span>
                                                        <span className={styles.metricLabel}>{result.metric}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Tech Stack & CTA */}
                                        <div className={styles.cardFooter}>
                                            <div className={styles.techStack}>
                                                {cs.techStack.slice(0, 3).map((tech) => (
                                                    <span key={tech} className={styles.techBadge}>{tech}</span>
                                                ))}
                                                {cs.techStack.length > 3 && (
                                                    <span className={styles.techMore}>+{cs.techStack.length - 3}</span>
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
                    ) : (
                        <div className={styles.noResults}>
                            <p>No case studies found matching your filters.</p>
                            <button onClick={() => {
                                setSearchQuery('')
                                setSelectedIndustry('All')
                                setSelectedService('All')
                            }}>
                                Clear Filters
                            </button>
                        </div>
                    )}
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
                        <p>Let's discuss how we can help transform your business.</p>
                        <Link href="/contact" className={styles.ctaBtn}>
                            Start Your Project <ArrowRight size={18} />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
