'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import {
    Globe, Zap, Shield, Search, ArrowRight, Check,
    ChevronDown, Server, Layout, Gauge
} from 'lucide-react'
import styles from './ServiceDetailPage.module.css'
import CaseStudyCard from '@/components/case-studies/CaseStudyCard'
import { getCaseStudiesByService } from '@/data/caseStudiesData'
import TechStackGrid from '@/components/shared/TechStackGrid'
import { blogPosts } from '@/data/blogsData'
import { Calendar, Clock } from 'lucide-react'

const benefits = [
    {
        icon: Zap,
        title: 'Lightning Fast',
        description: 'Optimized performance with modern frameworks for sub-second page loads.',
    },
    {
        icon: Search,
        title: 'SEO Optimized',
        description: 'Built-in SEO best practices to maximize your organic search visibility.',
    },
    {
        icon: Shield,
        title: 'Secure & Reliable',
        description: 'Enterprise-grade security with 99.9% uptime and robust error handling.',
    },
    {
        icon: Gauge,
        title: 'Scalable Architecture',
        description: 'Systems designed to grow with your business from startup to enterprise.',
    },
]

const features = [
    {
        title: 'Full-Stack Web Applications',
        description: 'We build complete web applications from frontend to backend utilizing modern frameworks like Next.js, React, and Node.js. Our full-stack approach ensures seamless integration and optimal performance.',
        points: [
            'React & Next.js development',
            'Node.js & Python backends',
            'RESTful & GraphQL APIs',
            'Real-time features with WebSockets',
        ],
    },
    {
        title: 'Progressive Web Apps (PWA)',
        description: 'Create app-like experiences on the web with offline support, push notifications, and home screen installation. PWAs offer the best of both web and mobile.',
        points: [
            'Offline-first architecture',
            'Push notifications',
            'App-like experience',
            'Installable on devices',
        ],
    },
    {
        title: 'E-Commerce & Marketplaces',
        description: 'Build high-converting e-commerce platforms with secure payments, inventory management, and seamless checkout experiences that drive revenue.',
        points: [
            'Payment integration (Stripe, etc.)',
            'Inventory management',
            'Order processing',
            'Analytics & reporting',
        ],
    },
]

const processSteps = [
    {
        number: '01',
        title: 'Requirements & Planning',
        description: 'Define scope, architecture, and technology choices.',
    },
    {
        number: '02',
        title: 'Design & Prototyping',
        description: 'Create wireframes and visual designs for approval.',
    },
    {
        number: '03',
        title: 'Agile Development',
        description: 'Iterative development with regular demos and feedback.',
    },
    {
        number: '04',
        title: 'Testing & Deployment',
        description: 'Comprehensive testing and production deployment.',
    },
]

const techStack = [
    'React', 'Next.js', 'Vue.js', 'TypeScript', 'Node.js', 'Python',
    'PostgreSQL', 'MongoDB', 'Redis', 'GraphQL', 'REST APIs', 'Prisma',
    'AWS', 'Vercel', 'Docker', 'Kubernetes', 'GitHub Actions', 'Stripe',
]

const faqs = [
    {
        question: 'What technologies do you use for web development?',
        answer: 'We primarily use React and Next.js for frontend development, with Node.js or Python for backend services. For databases, we work with PostgreSQL, MongoDB, and Redis. The specific stack is chosen based on your project requirements.',
    },
    {
        question: 'How do you ensure website performance?',
        answer: 'We implement best practices including code splitting, image optimization, CDN usage, caching strategies, and server-side rendering. We target Core Web Vitals metrics and continuously monitor performance.',
    },
    {
        question: 'Can you integrate with existing systems?',
        answer: 'Absolutely! We have extensive experience integrating with CRMs, ERPs, payment systems, third-party APIs, and legacy systems. We can build custom integrations or use existing connectors.',
    },
    {
        question: 'Do you provide hosting and maintenance?',
        answer: 'Yes, we offer managed hosting solutions on AWS, Vercel, or your preferred cloud provider. Our maintenance packages include security updates, performance monitoring, and ongoing feature development.',
    },
]

function AnalyticsMacbookProto() {
    const [screen, setScreen] = useState(0)

    useEffect(() => {
        const timer = setInterval(() => {
            setScreen((prev) => (prev + 1) % 3)
        }, 4000)
        return () => clearInterval(timer)
    }, [])

    return (
        <div className={styles.macbookFrame}>
            <div className={styles.macbookScreen}>
                <div className={styles.macbookDisplay}>
                    <AnimatePresence mode="wait">
                        {screen === 0 && (
                            <motion.div
                                key="dash"
                                className={styles.analyticsDash}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <div className={styles.analyticsHeader}>
                                    <span>Analytics Dashboard</span>
                                    <div className={styles.analyticsLive}>● Live</div>
                                </div>
                                <div className={styles.analyticsMetrics}>
                                    <div className={styles.analyticsCard}>
                                        <span>Visitors</span>
                                        <strong>24.5K</strong>
                                        <small className={styles.analyticsUp}>+12%</small>
                                    </div>
                                    <div className={styles.analyticsCard}>
                                        <span>Revenue</span>
                                        <strong>$89.2K</strong>
                                        <small className={styles.analyticsUp}>+23%</small>
                                    </div>
                                </div>
                                <div className={styles.analyticsChart}>
                                    {[30, 45, 35, 55, 48, 65, 58, 75, 70, 85].map((h, idx) => (
                                        <div
                                            key={idx}
                                            className={styles.analyticsBar}
                                            style={{ height: `${h}%` }}
                                        />
                                    ))}
                                </div>
                            </motion.div>
                        )}
                        {screen === 1 && (
                            <motion.div
                                key="data"
                                className={styles.analyticsDash}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <div className={styles.analyticsHeader}>
                                    <span>Real-time Logs</span>
                                    <div className={styles.analyticsLive}>● Active</div>
                                </div>
                                <div className={styles.dataTable}>
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className={styles.dataRow}>
                                            <div className={styles.dataDot} />
                                            <div className={styles.dataLine} />
                                            <div className={styles.dataValue}>200 OK</div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                        {screen === 2 && (
                            <motion.div
                                key="settings"
                                className={styles.analyticsDash}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <div className={styles.analyticsHeader}>
                                    <span>User Engagement</span>
                                </div>
                                <div className={styles.engagementGrid}>
                                    {[1, 2, 3, 4, 5, 6].map(i => (
                                        <div key={i} className={styles.engagementBox} />
                                    ))}
                                </div>
                                <div style={{ marginTop: '20px', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}>
                                    <motion.div
                                        style={{ height: '100%', background: 'var(--primary)', borderRadius: '2px' }}
                                        animate={{ width: ['0%', '85%'] }}
                                        transition={{ duration: 2 }}
                                    />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
            <div className={styles.macbookBottom}>
                <div className={styles.macbookNotch} />
            </div>
        </div>
    )
}

export default function WebPage() {
    const [openFaq, setOpenFaq] = useState<number | null>(null)
    const caseStudies = getCaseStudiesByService('web')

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
                                <Globe size={16} /> Web Development
                            </span>
                            <h1 className={styles.heroTitle}>
                                Web Applications That{' '}
                                <span className={styles.gradient}>Scale & Perform</span>
                            </h1>
                            <p className={styles.heroDescription}>
                                We build fast, secure, and scalable web applications using modern
                                technologies. From landing pages to complex SaaS platforms.
                            </p>
                            <div className={styles.heroCtas}>
                                <Link href="/contact/" className={styles.primaryBtn}>
                                    Start Your Project <ArrowRight size={18} />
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
                                src="/images/web-hero.jpg"
                                alt="Web application development showcase"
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
                        <span className={styles.sectionLabel}>Why Web Development</span>
                        <h2 className={styles.sectionTitle}>Built for Performance & Growth</h2>
                        <p className={styles.sectionDescription}>
                            Our web applications are engineered for speed, security, and scalability.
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
                            <span className={styles.sectionLabel}>Success Stories</span>
                            <h2>Web Development Case Studies</h2>
                        </div>
                        <Link href="/case-studies/?service=web" className={styles.viewAllLink}>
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
                        <h2 className={styles.sectionTitle}>What We Build</h2>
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
                                        {i === 0 && <Server size={24} />}
                                        {i === 1 && <Globe size={24} />}
                                        {i === 2 && <Layout size={24} />}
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
                        <h2 className={styles.sectionTitle}>Our Development Process</h2>
                        <p className={styles.sectionDescription}>
                            Agile methodology for predictable, high-quality delivery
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
                        title="Our Web Stack"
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
                            .filter(post => post.category === 'Engineering' || post.category === 'Product')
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
                        <h2>Ready to Build Your Web Application?</h2>
                        <p>
                            Let's discuss your project and create a scalable solution for your business.
                        </p>
                        <Link href="/contact/" className={styles.ctaBtn}>
                            Start Your Project <ArrowRight size={18} />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
