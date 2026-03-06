'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import {
    Palette, Layers, ArrowRight, Check,
    ChevronDown, Figma, PenTool, MousePointer, Sparkles, Layout, Grid, Monitor
} from 'lucide-react'
import styles from './ServiceDetailPage.module.css'
import CaseStudyCard from '@/components/case-studies/CaseStudyCard'
import { getCaseStudiesByService } from '@/data/caseStudiesData'
import TechStackGrid from '@/components/shared/TechStackGrid'
import { blogPosts } from '@/data/blogsData'
import { Clock, Calendar } from 'lucide-react'

const benefits = [
    {
        icon: Layers,
        title: 'User Research',
        description: 'Deep understanding of your users through interviews, usability testing, and behavioral analysis.',
    },
    {
        icon: PenTool,
        title: 'Visual Design',
        description: 'Stunning interfaces that reflect your brand and create memorable experiences.',
    },
    {
        icon: MousePointer,
        title: 'Interaction Design',
        description: 'Intuitive interactions that guide users naturally through complex workflows.',
    },
    {
        icon: Sparkles,
        title: 'Design Systems',
        description: 'Scalable component libraries that ensure consistency across all touchpoints.',
    },
]

const features = [
    {
        title: 'User Research & Discovery',
        description: 'We uncover deep insights about your users through qualitative and quantitative research methods. Our findings drive design decisions that resonate with your audience.',
        points: [
            'User interviews & contextual inquiry',
            'Usability testing & heuristic evaluation',
            'Persona development',
            'Journey mapping & service blueprints',
        ],
    },
    {
        title: 'Interface & Visual Design',
        description: 'Creating beautiful, functional interfaces that embody your brand while prioritizing usability. We balance aesthetics with performance and accessibility.',
        points: [
            'High-fidelity UI design',
            'Responsive design systems',
            'Motion & micro-interactions',
            'Accessibility compliance (WCAG)',
        ],
    },
    {
        title: 'Prototyping & Validation',
        description: 'Rapid prototyping allows us to test ideas quickly and iterate based on real user feedback, reducing risk and accelerating time to market.',
        points: [
            'Interactive prototypes',
            'A/B testing & experimentation',
            'Design critique sessions',
            'Developer handoff & documentation',
        ],
    },
]

const processSteps = [
    {
        number: '01',
        title: 'Research & Discovery',
        description: 'Understand users, business goals, and competitive landscape through research.',
    },
    {
        number: '02',
        title: 'Ideation & Wireframing',
        description: 'Explore concepts and create low-fidelity wireframes to validate ideas quickly.',
    },
    {
        number: '03',
        title: 'Visual Design',
        description: 'Develop high-fidelity designs with attention to brand, usability, and aesthetics.',
    },
    {
        number: '04',
        title: 'Testing & Iteration',
        description: 'Validate designs with users and iterate based on feedback and analytics.',
    },
]

const techStack = [
    'Figma', 'Sketch', 'Adobe XD', 'Framer', 'Principle', 'ProtoPie',
    'Miro', 'FigJam', 'InVision', 'Zeplin', 'Storybook', 'Lottie',
    'Maze', 'UserTesting', 'Hotjar', 'FullStory', 'Optimal Workshop', 'Dovetail',
]

const faqs = [
    {
        question: "What's the difference between UI and UX design?",
        answer: 'UX (User Experience) focuses on the overall feel and usability of a product — how users interact with it and whether it meets their needs. UI (User Interface) focuses on the visual elements — colors, typography, spacing, and visual hierarchy. We do both as part of a holistic design approach.',
    },
    {
        question: 'Do you create design systems?',
        answer: 'Yes! We build comprehensive design systems with reusable components, design tokens, and documentation. This ensures consistency across your product and speeds up future development.',
    },
    {
        question: 'How do you ensure designs are developer-friendly?',
        answer: 'We work closely with development teams throughout the process. Our deliverables include detailed specifications, asset exports, and we can build directly in Storybook for seamless handoff.',
    },
    {
        question: 'Can you work with our existing brand guidelines?',
        answer: 'Absolutely. We adapt to your existing brand identity while ensuring it translates effectively to digital experiences. We can also help evolve your brand for digital if needed.',
    },
]

function DesignMacbookProto() {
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
                                key="figma"
                                className={styles.designCanvas}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <div className={styles.canvasHeader}>
                                    <Figma size={16} color="#F24E1E" />
                                    <span>Main Landing Page</span>
                                </div>
                                <div className={styles.canvasContent}>
                                    <div className={styles.canvasLayer} style={{ width: '80%', height: '40px', background: 'rgba(255,255,255,0.05)' }} />
                                    <div className={styles.canvasGrid}>
                                        {[1, 2, 3].map(i => (
                                            <div key={i} className={styles.canvasCard} />
                                        ))}
                                    </div>
                                    <motion.div
                                        className={styles.canvasCursor}
                                        animate={{ x: [0, 50, 20], y: [0, 30, 10] }}
                                        transition={{ duration: 3, repeat: Infinity }}
                                    >
                                        <MousePointer size={14} fill="var(--primary)" />
                                        <span>Designing...</span>
                                    </motion.div>
                                </div>
                            </motion.div>
                        )}
                        {screen === 1 && (
                            <motion.div
                                key="system"
                                className={styles.designCanvas}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <div className={styles.canvasHeader}>
                                    <Grid size={16} />
                                    <span>Design System</span>
                                </div>
                                <div className={styles.tokenGrid}>
                                    {['#00FFC2', '#000000', '#FFFFFF', '#1A1A1A'].map(color => (
                                        <div key={color} className={styles.tokenItem}>
                                            <div style={{ background: color, width: '30px', height: '30px', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.1)' }} />
                                            <span style={{ fontSize: '10px' }}>{color}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className={styles.componentList}>
                                    <div className={styles.compBtn}>Primary Button</div>
                                    <div className={styles.compInput}>Search...</div>
                                </div>
                            </motion.div>
                        )}
                        {screen === 2 && (
                            <motion.div
                                key="proto"
                                className={styles.designCanvas}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <div className={styles.canvasHeader}>
                                    <Monitor size={16} />
                                    <span>Live Prototype</span>
                                </div>
                                <div className={styles.protoPreview}>
                                    <motion.div
                                        className={styles.protoHero}
                                        animate={{ opacity: [0.5, 1, 0.5] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    >
                                        <div className={styles.protoHeadline} />
                                        <div className={styles.protoCta} />
                                    </motion.div>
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

export default function UIUXPage() {
    const [openFaq, setOpenFaq] = useState<number | null>(null)
    const caseStudies = getCaseStudiesByService('ui-ux')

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
                                <Palette size={16} /> UI/UX Design
                            </span>
                            <h1 className={styles.heroTitle}>
                                Design Experiences That{' '}
                                <span className={styles.gradient}>Delight Users</span>
                            </h1>
                            <p className={styles.heroDescription}>
                                From user research to pixel-perfect interfaces, we create intuitive,
                                beautiful designs that solve real problems and drive engagement.
                            </p>
                            <div className={styles.heroCtas}>
                                <Link href="/contact/" className={styles.primaryBtn}>
                                    Start a Design Project <ArrowRight size={18} />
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
                                src="/images/uiux-hero.jpg"
                                alt="UI/UX design showcase"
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
                        <span className={styles.sectionLabel}>Why UI/UX Design</span>
                        <h2 className={styles.sectionTitle}>Human-Centered Design Excellence</h2>
                        <p className={styles.sectionDescription}>
                            We blend creativity with research to craft experiences that
                            users love and businesses depend on.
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
                            <h2>UI/UX Design Case Studies</h2>
                        </div>
                        <Link href="/case-studies/?service=ui-ux" className={styles.viewAllLink}>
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
                        <h2 className={styles.sectionTitle}>Our Design Services</h2>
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
                                        {i === 0 && <Layers size={24} />}
                                        {i === 1 && <PenTool size={24} />}
                                        {i === 2 && <MousePointer size={24} />}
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
                        <h2 className={styles.sectionTitle}>Our Design Process</h2>
                        <p className={styles.sectionDescription}>
                            A user-centered approach that balances creativity with validation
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
                        title="Design Tools We Use"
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
                            .filter(post => post.category === 'Design' || post.category === 'Product')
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
                        <h2>Ready to Elevate Your User Experience?</h2>
                        <p>
                            Let's create designs that your users will love and your
                            business will thrive on.
                        </p>
                        <Link href="/contact/" className={styles.ctaBtn}>
                            Start a Design Project <ArrowRight size={18} />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
