'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import {
    Target, TrendingUp, ArrowRight, Check,
    ChevronDown, LineChart, Compass, Users, BarChart3, Activity,
    Heart, Thermometer, Calendar, Search
} from 'lucide-react'
import styles from './ServiceDetailPage.module.css'
import CaseStudyCard from '@/components/case-studies/CaseStudyCard'
import { getCaseStudiesByService } from '@/data/caseStudiesData'
import TechStackGrid from '@/components/shared/TechStackGrid'
import { blogPosts } from '@/data/blogsData'
import { Clock } from 'lucide-react'

const benefits = [
    {
        icon: Compass,
        title: 'Clear Roadmap',
        description: 'A prioritized plan for product development that aligns with your business goals.',
    },
    {
        icon: Users,
        title: 'User-Centric',
        description: 'Strategies driven by deep empathy for your users and their pain points.',
    },
    {
        icon: BarChart3,
        title: 'Market Analysis',
        description: 'Competitive research and market positioning to give you a winning edge.',
    },
    {
        icon: TrendingUp,
        title: 'Growth Focused',
        description: 'Strategies designed to maximize user acquisition, retention, and revenue.',
    },
]

const features = [
    {
        title: 'Product Discovery',
        description: 'We uncover high-impact opportunities through research and experimentation. We help you move from ambiguity to a clear product vision.',
        points: [
            'Market & competitor research',
            'User persona development',
            'Hypothesis testing',
            'Value proposition design',
        ],
    },
    {
        title: 'Roadmap & Prioritization',
        description: 'Turning vision into execution with a structured roadmap. We help you focus on the features that deliver the most value to your users and business.',
        points: [
            'Strategic goal setting (OKRs)',
            'Feature prioritization frameworks',
            'Phased rollout planning',
            'Resource allocation strategy',
        ],
    },
    {
        title: 'Product Analytics & Optimization',
        description: 'Defining and tracking the North Star metrics that matter. We use data to iterate on your product and drive continuous improvement.',
        points: [
            'Tracking plan design',
            'A/B testing strategy',
            'Funnel & retention analysis',
            'Data-driven decision making',
        ],
    },
]

const processSteps = [
    {
        number: '01',
        title: 'Audit & Analysis',
        description: 'Deep dive into your current product, market, and user data.',
    },
    {
        number: '02',
        title: 'Strategy Workshops',
        description: 'Collaborative sessions to define vision, goals, and positioning.',
    },
    {
        number: '03',
        title: 'Roadmap Development',
        description: 'Crafting a prioritized, actionable plan for product growth.',
    },
    {
        number: '04',
        title: 'Execution Support',
        description: 'Ongoing guidance to ensure successful strategy implementation.',
    },
]

const techStack = [
    'Amplitude', 'Mixpanel', 'Hotjar', 'Google Analytics',
    'Productboard', 'Jira', 'Notion', 'Miro', 'FigJam',
    'Airtable', 'Looker', 'Coda.io', 'Asana', 'Salesforce', 'Make', 'Zapier',
]

const faqs = [
    {
        question: 'When is the best time to hire a product strategist?',
        answer: 'The earlier the better, but especially when you are planning a new product, or if your current product has stalled in growth or user engagement. Strategists help ensure you are building the right thing.',
    },
    {
        question: 'How do you measure the success of a strategy?',
        answer: 'We define clear OKRs (Objectives and Key Results) at the start. Success is measured by improved user metrics (retention, conversion), achieved milestones, and business growth.',
    },
    {
        question: 'Do you help with feature prioritization?',
        answer: 'Yes, it\'s one of our core services. We use frameworks like RICE or Kano to help you objectively decide what to build next based on value, effort, and impact.',
    },
    {
        question: 'Is product strategy different from business strategy?',
        answer: 'They are closely linked. Product strategy is specifically focused on how the product will achieve the business goals by solving user problems in a sustainable way.',
    },
]

function HealthcareIOSProto() {
    const [screen, setScreen] = useState(0)

    useEffect(() => {
        const timer = setInterval(() => {
            setScreen((prev) => (prev + 1) % 3)
        }, 4000)
        return () => clearInterval(timer)
    }, [])

    return (
        <div className={styles.iphoneFrame}>
            <div className={styles.iphoneScreen}>
                <div className={styles.iosScreen}>
                    <div className={styles.iosStatus}>
                        <span>9:41</span>
                        <div className={styles.iosIcons} />
                    </div>
                    <AnimatePresence mode="wait">
                        {screen === 0 && (
                            <motion.div
                                key="dash"
                                className={styles.healthApp}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                            >
                                <div className={styles.healthHeader}>
                                    <div>
                                        <span>Good Morning,</span>
                                        <strong>Alex Smith</strong>
                                    </div>
                                    <div className={styles.healthProfile} />
                                </div>
                                <div className={styles.healthVitals}>
                                    <div className={styles.vitalCard}>
                                        <Heart size={20} color="#ef4444" />
                                        <span>Heart Rate</span>
                                        <strong>72 bpm</strong>
                                    </div>
                                    <div className={styles.vitalCard}>
                                        <Activity size={20} color="#3b82f6" />
                                        <span>Activity</span>
                                        <strong>2.4k kcal</strong>
                                    </div>
                                </div>
                                <div className={styles.healthPlan}>
                                    <div className={styles.planHeader}>Daily Plan</div>
                                    {[1, 2].map(i => (
                                        <div key={i} className={styles.planItem} />
                                    ))}
                                </div>
                            </motion.div>
                        )}
                        {screen === 1 && (
                            <motion.div
                                key="history"
                                className={styles.healthApp}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                            >
                                <div className={styles.healthHeader}>
                                    <strong>Vitals History</strong>
                                </div>
                                <div className={styles.analyticsChart} style={{ height: '120px', padding: '10px' }}>
                                    {[30, 50, 45, 80, 60, 85, 70].map((h, i) => (
                                        <div key={i} className={styles.analyticsBar} style={{ height: `${h}%`, background: 'var(--primary)' }} />
                                    ))}
                                </div>
                                <div className={styles.historyList}>
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className={styles.historyItem} />
                                    ))}
                                </div>
                            </motion.div>
                        )}
                        {screen === 2 && (
                            <motion.div
                                key="apt"
                                className={styles.healthApp}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                            >
                                <div className={styles.healthHeader}>
                                    <strong>Appointments</strong>
                                </div>
                                <div className={styles.aptSearch}>
                                    <Search size={16} />
                                    <span>Search doctors...</span>
                                </div>
                                <div className={styles.aptList}>
                                    <div className={styles.aptCard}>
                                        <Calendar size={18} />
                                        <div>
                                            <strong>Dr. Sarah Connor</strong>
                                            <span>Cardiologist</span>
                                        </div>
                                    </div>
                                    <div className={styles.aptCard}>
                                        <Calendar size={18} />
                                        <div>
                                            <strong>Dr. John Doe</strong>
                                            <span>General Surgeon</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                    <div className={styles.iosNav}>
                        <div className={styles.iosNavDot} />
                        <div className={styles.iosNavDot} />
                        <div className={styles.iosNavDot} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default function ProductStrategyPage() {
    const [openFaq, setOpenFaq] = useState<number | null>(null)
    const caseStudies = getCaseStudiesByService('product-strategy')

    return (
        <div className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.container}>
                    <div className={styles.heroGrid}>
                        <motion.div
                            className={styles.heroContent}
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <span className={styles.badge}>
                                <Target size={16} /> Product Strategy
                            </span>
                            <h1 className={styles.heroTitle}>
                                Build the <span className={styles.gradient}>Right Product</span> for the Right Market
                            </h1>
                            <p className={styles.heroDescription}>
                                We help you define, validate, and scale products that users love.
                                From market research to growth strategy, we ensure your product
                                success.
                            </p>
                            <div className={styles.heroCtas}>
                                <Link href="/contact/" className={styles.primaryBtn}>
                                    Define Your Strategy <ArrowRight size={18} />
                                </Link>
                                <Link href="#case-studies" className={styles.secondaryBtn}>
                                    View Case Studies
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div
                            className={styles.heroVisual}
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            style={{ background: 'linear-gradient(180deg, var(--bg-light) 0%, var(--bg-white) 100%)' }}
                        >
                            <img
                                src="/images/product-strategy-hero.jpg"
                                alt="Product strategy showcase"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'contain',
                                    borderRadius: 'var(--radius-2xl)'
                                }}
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section id="benefits" className={styles.benefitsSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.sectionHeader}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className={styles.sectionLabel}>Why Strategy Matters</span>
                        <h2 className={styles.sectionTitle}>Precision in Product Growth</h2>
                        <p className={styles.sectionDescription}>
                            A well-defined strategy is the difference between building
                            a product and building a successful business.
                        </p>
                    </motion.div>

                    <div className={styles.benefitsGrid}>
                        {benefits.map((benefit, i) => (
                            <motion.div
                                key={benefit.title}
                                className={styles.benefitCard}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className={styles.benefitIcon}>
                                    <benefit.icon size={28} />
                                </div>
                                <h3>{benefit.title}</h3>
                                <p>{benefit.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Case Studies Section */}
            <section id="case-studies" className={styles.caseStudiesSection}>
                <div className={styles.container}>
                    <div className={styles.caseStudiesHeader}>
                        <div>
                            <span className={styles.sectionLabel}>Stories</span>
                            <h2>Product Strategy Case Studies</h2>
                        </div>
                        <Link href="/case-studies/?service=product-strategy" className={styles.viewAllLink}>
                            View All <ArrowRight size={16} />
                        </Link>
                    </div>

                    <div className={styles.caseStudiesGrid}>
                        {caseStudies.slice(0, 4).map((cs, i) => (
                            <CaseStudyCard key={cs.slug} caseStudy={cs} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className={styles.featuresSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.sectionHeader}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className={styles.sectionLabel}>Capabilities</span>
                        <h2 className={styles.sectionTitle}>Strategic Services</h2>
                    </motion.div>

                    {features.map((feature, i) => (
                        <motion.div
                            key={feature.title}
                            className={styles.featureBlock}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className={styles.featureContent}>
                                <div>
                                    <h3>
                                        {i === 0 && <Compass size={24} />}
                                        {i === 1 && <LineChart size={24} />}
                                        {i === 2 && <TrendingUp size={24} />}
                                        {feature.title}
                                    </h3>
                                    <p>{feature.description}</p>
                                </div>
                                <ul className={styles.featureList}>
                                    {feature.points.map((point) => (
                                        <li key={point}>
                                            <Check size={16} /> {point}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Process Section */}
            <section className={styles.processSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.sectionHeader}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className={styles.sectionTitle}>Our Strategic Process</h2>
                        <p className={styles.sectionDescription}>
                            From discovery to execution, we ensure every step is data-driven.
                        </p>
                    </motion.div>

                    <div className={styles.processGrid}>
                        {processSteps.map((step, i) => (
                            <motion.div
                                key={step.number}
                                className={styles.processStep}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className={styles.stepNumber}>{step.number}</div>
                                <h3>{step.title}</h3>
                                <p>{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Tech Stack Section */}
            <section className={styles.techSection}>
                <div className={styles.container}>
                    <TechStackGrid
                        technologies={techStack}
                        title="Strategic Tools"
                    />
                </div>
            </section>

            {/* FAQ Section */}
            <section className={styles.faqSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.sectionHeader}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className={styles.sectionLabel}>FAQ</span>
                        <h2 className={styles.sectionTitle}>Common Questions</h2>
                    </motion.div>

                    <div className={styles.faqList}>
                        {faqs.map((faq, i) => (
                            <motion.div
                                key={i}
                                className={styles.faqItem}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <button
                                    className={`${styles.faqQuestion} ${openFaq === i ? styles.open : ''}`}
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                >
                                    {faq.question}
                                    <ChevronDown size={20} />
                                </button>
                                <AnimatePresence>
                                    {openFaq === i && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <p className={styles.faqAnswer}>{faq.answer}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Latest Insights Section */}
            <section className={styles.insightsSection}>
                <div className={styles.container}>
                    <div className={styles.insightsHeader}>
                        <div>
                            <span className={styles.sectionLabel}>Insights</span>
                            <h2 className={styles.sectionTitle}>Latest from our Blog</h2>
                        </div>
                        <Link href="/blogs/" className={styles.viewAllLink}>
                            View All <ArrowRight size={16} />
                        </Link>
                    </div>

                    <div className={styles.insightsGrid}>
                        {blogPosts
                            .filter(post => post.category === 'Product' || post.category === 'Management')
                            .slice(0, 3)
                            .map((post, i) => (
                                <motion.div
                                    key={post.slug}
                                    className={styles.insightCard}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <div className={styles.insightImageWrapper}>
                                        <img src={post.image} alt={post.title} className={styles.insightImage} />
                                    </div>
                                    <div className={styles.insightContent}>
                                        <span className={styles.insightCategory}>{post.category}</span>
                                        <h3 className={styles.insightTitle}>
                                            <Link href={`/blogs/${post.slug}/`}>{post.title}</Link>
                                        </h3>
                                        <div className={styles.insightMeta}>
                                            <span><Calendar size={14} /> {post.date}</span>
                                            <span><Clock size={14} /> {post.readTime}</span>
                                        </div>
                                    </div>
                                </motion.div>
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
                        <h2>Ready to Define Your Product Strategy?</h2>
                        <p>
                            Let's build a roadmap that leads to product-market fit and sustainable growth.
                        </p>
                        <Link href="/contact/" className={styles.ctaBtn}>
                            Start Strategy Audit <ArrowRight size={18} />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
