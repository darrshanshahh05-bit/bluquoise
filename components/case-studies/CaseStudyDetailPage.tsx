'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock, Building2, Quote, TrendingUp, Target, Zap, Sparkles, CheckCircle2, Users, Award } from 'lucide-react'
import styles from './CaseStudyDetailPage.module.css'
import type { CaseStudy } from '@/data/caseStudiesData'
import { getRelatedCaseStudies } from '@/data/caseStudiesData'
import { getTechConfig } from '@/data/techStackConfig'
import { getTechIcon } from '@/data/techIcons'

interface CaseStudyDetailPageProps {
    caseStudy: CaseStudy;
}

export default function CaseStudyDetailPage({ caseStudy }: CaseStudyDetailPageProps) {
    const relatedCaseStudies = getRelatedCaseStudies(caseStudy.relatedCaseStudies);

    return (
        <div className={styles.page}>
            {/* Hero Section - Impactful Dark Design */}
            <section className={styles.hero}>
                <div className={styles.heroBackground}>
                    <div className={styles.heroOverlay} />
                </div>
                <div className={styles.container}>
                    <Link href="/case-studies" className={styles.backLink}>
                        <ArrowLeft size={18} /> Back to Success Stories
                    </Link>

                    <div className={styles.heroGrid}>
                        <motion.div
                            className={styles.heroContent}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div className={styles.badges}>
                                <span className={styles.industryBadge}>
                                    <Building2 size={14} />
                                    {caseStudy.industry}
                                </span>
                                <span className={styles.serviceBadge}>{caseStudy.service}</span>
                            </div>

                            <h1 className={styles.title}>{caseStudy.title}</h1>

                            <div className={styles.clientInfo}>
                                <span className={styles.clientLabel}>Client:</span>
                                <span className={styles.clientName}>{caseStudy.client}</span>
                                <span className={styles.divider}>•</span>
                                <Clock size={14} />
                                <span>{caseStudy.duration}</span>
                                <span className={styles.divider}>•</span>
                                <Calendar size={14} />
                                <span>{caseStudy.year}</span>
                            </div>

                            <p className={styles.summary}>{caseStudy.summary}</p>

                            <div className={styles.heroCtas}>
                                <Link href="/contact" className={styles.primaryBtn}>
                                    Start Similar Project <ArrowRight size={18} />
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div
                            className={styles.heroVisual}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            {/* Project Overview Card */}
                            <div className={styles.projectCard}>
                                <div className={styles.projectHeader}>
                                    <Sparkles size={18} />
                                    <span>Project Highlights</span>
                                </div>
                                <div className={styles.projectDetails}>
                                    <div className={styles.projectItem}>
                                        <Clock size={16} />
                                        <div>
                                            <span className={styles.projectLabel}>Duration</span>
                                            <span className={styles.projectValue}>{caseStudy.duration}</span>
                                        </div>
                                    </div>
                                    <div className={styles.projectItem}>
                                        <Users size={16} />
                                        <div>
                                            <span className={styles.projectLabel}>Team Size</span>
                                            <span className={styles.projectValue}>4-6 Engineers</span>
                                        </div>
                                    </div>
                                </div>
                                <div className={styles.projectTech}>
                                    <span className={styles.projectLabel}>Tech Stack</span>
                                    <div className={styles.techTags}>
                                        {caseStudy.techStack.slice(0, 4).map((tech) => (
                                            <span key={tech} className={styles.techTag}>{tech}</span>
                                        ))}
                                        {caseStudy.techStack.length > 4 && (
                                            <span className={styles.techMore}>+{caseStudy.techStack.length - 4}</span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Success Indicator Graphic */}
                            <div className={styles.successGraphic}>
                                <div className={styles.successIcon}>
                                    <Award size={32} />
                                </div>
                                <div className={styles.successContent}>
                                    <span className={styles.successTitle}>Project Completed</span>
                                    <span className={styles.successStatus}>
                                        <span className={styles.statusDot} />
                                        Delivered Successfully
                                    </span>
                                </div>
                                <div className={styles.successBadge}>
                                    <CheckCircle2 size={16} />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Key Results - Prominent Display */}
            <section className={styles.resultsSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.resultsHeader}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className={styles.sectionLabel}>
                            <TrendingUp size={14} />
                            Key Results
                        </span>
                        <h2 className={styles.sectionTitle}>Measurable Impact</h2>
                        <p className={styles.sectionDescription}>
                            Our partnership delivered transformative results that exceeded expectations
                            and set new benchmarks for success in the {caseStudy.industry.toLowerCase()} industry.
                        </p>
                    </motion.div>

                    <div className={styles.resultsGrid}>
                        {caseStudy.results.map((result, i) => (
                            <motion.div
                                key={result.metric}
                                className={styles.resultCard}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <span className={styles.resultValue}>{result.value}</span>
                                <span className={styles.resultMetric}>{result.metric}</span>
                                <span className={styles.resultDescription}>{result.description}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Overview Section - More Context */}
            <section className={styles.overviewSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.overviewGrid}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className={styles.overviewItem}>
                            <Users size={24} className={styles.overviewIcon} />
                            <h4>Project Scope</h4>
                            <p>
                                {caseStudy.service} engagement spanning {caseStudy.duration},
                                delivering end-to-end solutions tailored to {caseStudy.client}'s
                                unique business requirements in the {caseStudy.industry} sector.
                            </p>
                        </div>
                        <div className={styles.overviewItem}>
                            <Award size={24} className={styles.overviewIcon} />
                            <h4>Our Approach</h4>
                            <p>
                                We employed agile methodologies with bi-weekly sprints, continuous
                                stakeholder communication, and iterative development to ensure
                                alignment with business objectives at every stage.
                            </p>
                        </div>
                        <div className={styles.overviewItem}>
                            <CheckCircle2 size={24} className={styles.overviewIcon} />
                            <h4>Key Deliverables</h4>
                            <p>
                                Comprehensive solution including architecture design, development,
                                testing, deployment, documentation, and ongoing support to ensure
                                long-term success and maintainability.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Challenge & Solution - Side by Side */}
            <section className={styles.contentSection}>
                <div className={styles.container}>
                    <div className={styles.contentGrid}>
                        {/* Challenge */}
                        <motion.div
                            className={styles.contentCard}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className={styles.contentCardHeader}>
                                <Target size={24} className={styles.contentIcon} />
                                <h3>The Challenge</h3>
                            </div>
                            <p className={styles.contentCardText}>{caseStudy.challenge}</p>
                            <div className={styles.contentHighlights}>
                                <h5>Key Pain Points:</h5>
                                <ul>
                                    <li>Legacy systems limiting scalability and performance</li>
                                    <li>Manual processes causing operational inefficiencies</li>
                                    <li>Need for real-time data insights and decision-making</li>
                                    <li>Competitive pressure requiring rapid innovation</li>
                                </ul>
                            </div>
                        </motion.div>

                        {/* Solution */}
                        <motion.div
                            className={styles.contentCard}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className={styles.contentCardHeader}>
                                <Zap size={24} className={styles.contentIcon} />
                                <h3>Our Solution</h3>
                            </div>
                            <p className={styles.contentCardText}>{caseStudy.solution}</p>
                            <div className={styles.contentHighlights}>
                                <h5>Solution Highlights:</h5>
                                <ul>
                                    <li>Modern architecture designed for scale and flexibility</li>
                                    <li>Automated workflows reducing manual intervention</li>
                                    <li>Real-time analytics dashboard for actionable insights</li>
                                    <li>Seamless integration with existing infrastructure</li>
                                </ul>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Tech Stack Section - With Logos */}
            <section className={styles.techSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.techHeader}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className={styles.sectionLabel}>
                            <CheckCircle2 size={14} />
                            Technologies Used
                        </span>
                        <h2 className={styles.sectionTitle}>Our Tech Stack</h2>
                        <p className={styles.sectionDescription}>
                            We carefully selected cutting-edge technologies to build a robust,
                            scalable, and maintainable solution that meets both current needs
                            and future growth requirements.
                        </p>
                    </motion.div>

                    <motion.div
                        className={styles.techGrid}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        {caseStudy.techStack.map((tech, i) => {
                            const techConfig = getTechConfig(tech);
                            const TechIcon = getTechIcon(tech, techConfig.category);

                            return (
                                <motion.div
                                    key={tech}
                                    className={styles.techCard}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.05 }}
                                    whileHover={{ y: -4, scale: 1.02 }}
                                    style={{
                                        '--tech-color': techConfig.color,
                                        '--tech-bg': techConfig.bgColor,
                                    } as React.CSSProperties}
                                >
                                    <div className={styles.techIconWrapper}>
                                        <TechIcon size={28} />
                                    </div>
                                    <span className={styles.techName}>{techConfig.name}</span>
                                    <span className={styles.techCategory}>{techConfig.category}</span>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </section>

            {/* Testimonial */}
            {caseStudy.testimonial && (
                <section className={styles.testimonialSection}>
                    <div className={styles.container}>
                        <motion.div
                            className={styles.testimonialCard}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <Quote size={32} className={styles.quoteIcon} />
                            <blockquote className={styles.quote}>
                                "{caseStudy.testimonial.quote}"
                            </blockquote>
                            <div className={styles.author}>
                                <div className={styles.authorAvatar}>
                                    {caseStudy.testimonial.author.charAt(0)}
                                </div>
                                <div className={styles.authorInfo}>
                                    <span className={styles.authorName}>{caseStudy.testimonial.author}</span>
                                    <span className={styles.authorRole}>{caseStudy.testimonial.role}</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>
            )}

            {/* Related Customer Success Stories - Glassmorphism */}
            <section className={styles.relatedSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.relatedHeader}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div>
                            <span className={styles.relatedLabel}>
                                <Sparkles size={14} />
                                More Stories
                            </span>
                            <h2 className={styles.relatedTitle}>Related Customer Success Stories</h2>
                            <p className={styles.relatedDescription}>
                                Explore more examples of how we've helped businesses achieve extraordinary results.
                            </p>
                        </div>
                        <Link href="/case-studies" className={styles.viewAllLink}>
                            View All <ArrowRight size={16} />
                        </Link>
                    </motion.div>

                    <div className={styles.relatedGrid}>
                        {relatedCaseStudies.slice(0, 2).map((cs, i) => (
                            <motion.article
                                key={cs.slug}
                                className={styles.relatedCard}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Link href={`/case-studies/${cs.slug}`} className={styles.relatedCardLink}>
                                    <div className={styles.relatedCardHeader}>
                                        <span className={styles.relatedIndustry}>
                                            <Building2 size={14} />
                                            {cs.industry}
                                        </span>
                                        <span className={styles.relatedService}>{cs.service}</span>
                                    </div>

                                    <h3 className={styles.relatedCardTitle}>{cs.title}</h3>
                                    <p className={styles.relatedCardClient}>for {cs.client}</p>
                                    <p className={styles.relatedCardSummary}>{cs.summary}</p>

                                    <div className={styles.relatedMetrics}>
                                        {cs.results.slice(0, 2).map((result) => (
                                            <div key={result.metric} className={styles.relatedMetric}>
                                                <TrendingUp size={12} />
                                                <span className={styles.relatedMetricValue}>{result.value}</span>
                                                <span className={styles.relatedMetricLabel}>{result.metric}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <span className={styles.relatedCta}>
                                        Read Story <ArrowRight size={14} />
                                    </span>
                                </Link>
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
                        <h2>Ready to Build Your Success Story?</h2>
                        <p>Let's discuss how we can help you achieve similar results.</p>
                        <Link href="/contact" className={styles.ctaBtn}>
                            Start Your Project <ArrowRight size={18} />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
