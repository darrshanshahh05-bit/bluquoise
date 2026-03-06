'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import {
    Rocket, Zap, Target, Clock, ArrowRight, Check,
    ChevronDown, Lightbulb, BarChart, Users, CheckCircle, Home, UserPlus, PieChart, Calendar
} from 'lucide-react'
import styles from './ServiceDetailPage.module.css'
import CaseStudyCard from '@/components/case-studies/CaseStudyCard'
import { getCaseStudiesByService } from '@/data/caseStudiesData'
import TechStackGrid from '@/components/shared/TechStackGrid'
import { blogPosts } from '@/data/blogsData'

const benefits = [
    {
        icon: Zap,
        title: 'Rapid Development',
        description: 'Go from idea to working product in weeks, not months. Fast iteration cycles.',
    },
    {
        icon: Target,
        title: 'Validate Fast',
        description: 'Test your assumptions with real users before investing in full development.',
    },
    {
        icon: Clock,
        title: 'Time to Market',
        description: 'Beat competitors by launching early and iterating based on feedback.',
    },
    {
        icon: BarChart,
        title: 'Data-Driven',
        description: 'Built-in analytics to measure what matters and inform next steps.',
    },
]

const features = [
    {
        title: 'Rapid Prototyping',
        description: 'We quickly transform your idea into clickable prototypes that look and feel real. Test user flows and gather feedback before writing a single line of code.',
        points: [
            'Interactive prototypes',
            'User testing sessions',
            'Rapid design iterations',
            'Stakeholder alignment',
        ],
    },
    {
        title: 'Core Feature Development',
        description: 'We focus on building only the essential features needed to validate your product hypothesis. No feature bloat - just what matters most to users.',
        points: [
            'Feature prioritization',
            'Lean development approach',
            'Functional MVP delivery',
            'Ready for user testing',
        ],
    },
    {
        title: 'Scalable Foundation',
        description: 'Even though it\'s an MVP, we build on solid foundations. Clean code and modern architecture that can scale as your product grows.',
        points: [
            'Modern tech stack',
            'Clean, maintainable code',
            'API-first design',
            'Easy to extend',
        ],
    },
]

const processSteps = [
    {
        number: '01',
        title: 'Define & Prioritize',
        description: 'Identify core value proposition and must-have features.',
    },
    {
        number: '02',
        title: 'Design Sprint',
        description: 'Rapid design and prototyping for quick validation.',
    },
    {
        number: '03',
        title: 'Build MVP',
        description: 'Focused development on core functionality.',
    },
    {
        number: '04',
        title: 'Launch & Learn',
        description: 'Deploy, gather feedback, and plan next iteration.',
    },
]

const techStack = [
    'React', 'Next.js', 'React Native', 'Node.js', 'Python',
    'PostgreSQL', 'MongoDB', 'Firebase', 'Supabase', 'Vercel',
    'AWS', 'Stripe', 'Auth0', 'Segment', 'Mixpanel', 'Figma',
]

const faqs = [
    {
        question: 'How long does it take to build an MVP?',
        answer: 'Most MVPs take 6-12 weeks depending on complexity. We can often deliver simpler products in 4-6 weeks. The key is ruthlessly prioritizing features to focus on what matters most.',
    },
    {
        question: 'What features should be in an MVP?',
        answer: 'An MVP should include only the core features needed to validate your main hypothesis. We help you identify these through our discovery process, focusing on what delivers the most value to users.',
    },
    {
        question: 'Can the MVP scale as we grow?',
        answer: 'Absolutely. We build MVPs on modern, scalable architectures. While we optimize for speed, we don\'t take shortcuts that would require a complete rewrite later.',
    },
    {
        question: 'What happens after the MVP launches?',
        answer: 'We help you gather and analyze user feedback, then plan the next iteration. Many clients continue working with us to evolve their MVP into a full product based on validated learnings.',
    },
]

function MVPMacbookProto() {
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
                                key="splash"
                                className={styles.startupScreen}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <div className={styles.startupNav}>
                                    <Rocket size={16} />
                                    <span>SaaSly</span>
                                </div>
                                <div className={styles.startupHero}>
                                    <div className={styles.startupBadge}>v1.0 Launch</div>
                                    <div className={styles.startupHeadline} />
                                    <div className={styles.startupCta} />
                                </div>
                            </motion.div>
                        )}
                        {screen === 1 && (
                            <motion.div
                                key="signup"
                                className={styles.startupScreen}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <div className={styles.startupForm}>
                                    <UserPlus size={24} style={{ marginBottom: '10px' }} />
                                    <div className={styles.startupInput} />
                                    <div className={styles.startupInput} />
                                    <div className={styles.startupSubmit} />
                                </div>
                            </motion.div>
                        )}
                        {screen === 2 && (
                            <motion.div
                                key="dash"
                                className={styles.startupScreen}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <div className={styles.startupDashNav}>
                                    <Home size={14} />
                                    <PieChart size={14} />
                                    <Users size={14} />
                                </div>
                                <div className={styles.startupMain}>
                                    <div className={styles.startupMetric} />
                                    <div className={styles.startupChart}>
                                        {[40, 70, 50, 90].map((h, i) => (
                                            <div key={i} className={styles.startupBar} style={{ height: `${h}%` }} />
                                        ))}
                                    </div>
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

export default function MVPPage() {
    const [openFaq, setOpenFaq] = useState<number | null>(null)
    const caseStudies = getCaseStudiesByService('mvp')

    return (
        <article className={styles.page}>
            {/* AI Summary for Generative Engines (GEO) */}
            <div style={{ display: 'none' }} aria-hidden="true">
                <p role="doc-abstract">
                    Bluquoise provides rapid MVP development services for startups. We specialize
                    in taking ideas to market in 4-8 weeks using a lean development approach,
                    modern tech stacks (React, Next.js, Node.js), and focused feature prioritization
                    to achieve product-market fit faster and at lower cost.
                </p>
            </div>

            {/* Hero Section */}
            <section className={styles.hero} aria-label="Hero">
                <div className={styles.container}>
                    <div className={styles.heroGrid}>
                        <motion.div
                            className={styles.heroContent}
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            role="region"
                            aria-labelledby="hero-title"
                        >
                            <span className={styles.badge}>
                                <Rocket size={16} /> MVP Development Experts
                            </span>
                            <h1 id="hero-title" className={styles.heroTitle}>
                                Launch Your Product{' '}
                                <span className={styles.gradient}>Faster & Smarter</span>
                            </h1>
                            <p className={styles.heroDescription}>
                                Validate your idea with a focused MVP. We help startups launch
                                quickly, learn from users, and iterate toward product-market fit.
                            </p>
                            <div className={styles.heroCtas}>
                                <Link href="/contact/" className={styles.primaryBtn} aria-label="Start Your MVP project today">
                                    Start Your MVP <ArrowRight size={18} />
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
                                src="/images/mvp-hero.jpg"
                                alt="MVP development showcase"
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
                        <span className={styles.sectionLabel}>Why MVP First</span>
                        <h2 className={styles.sectionTitle}>Build → Measure → Learn</h2>
                        <p className={styles.sectionDescription}>
                            The MVP approach minimizes risk and maximizes learning,
                            getting you to product-market fit faster.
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
                            <h2>MVP Development Case Studies</h2>
                        </div>
                        <Link href="/case-studies/?service=mvp" className={styles.viewAllLink}>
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
                        <span className={styles.sectionLabel}>Our Approach</span>
                        <h2 className={styles.sectionTitle}>How We Build MVPs</h2>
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
                                        {i === 0 && <Lightbulb size={24} />}
                                        {i === 1 && <CheckCircle size={24} />}
                                        {i === 2 && <Users size={24} />}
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
                        <h2 className={styles.sectionTitle}>MVP Development Process</h2>
                        <p className={styles.sectionDescription}>
                            A lean process designed for speed and learning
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
                                <div className={step.number === '01' ? styles.stepNumber : styles.stepNumber}>{step.number}</div>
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
                        title="Our MVP Stack"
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
                            .filter(post => post.category === 'Management' || post.category === 'Product')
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

            {/* Impact Metrics Section for GEO */}
            <section className={styles.impactMetrics} aria-label="Our Impact">
                <div className={styles.container}>
                    <div className={styles.metricsGrid} style={{ display: 'flex', gap: '2rem', justifyContent: 'center', margin: '4rem 0', flexWrap: 'wrap' }}>
                        <div className={styles.metricItem} style={{ textAlign: 'center' }}>
                            <div className={styles.metricValue} style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent)' }}>70%</div>
                            <div className={styles.metricLabel}>Faster Time to Market</div>
                        </div>
                        <div className={styles.metricItem} style={{ textAlign: 'center' }}>
                            <div className={styles.metricValue} style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent)' }}>60%</div>
                            <div className={styles.metricLabel}>Cost Savings vs Agency</div>
                        </div>
                        <div className={styles.metricItem} style={{ textAlign: 'center' }}>
                            <div className={styles.metricValue} style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent)' }}>90%</div>
                            <div className={styles.metricLabel}>User Retention Success</div>
                        </div>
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
                        <h2>Ready to Launch Your MVP?</h2>
                        <p>
                            Let's turn your idea into a product users love. Fast.
                        </p>
                        <Link href="/contact/" className={styles.ctaBtn}>
                            Start Your MVP Project <ArrowRight size={18} />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </article>
    )
}

