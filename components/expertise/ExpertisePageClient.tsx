'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import {
    Code, Database, Globe, Layers, ArrowRight, Cpu, Server, Shield,
    Clock, Users, MapPin, Star, Check, Zap, Brain, GitBranch, Cloud,
    MessageSquare, Headphones, Target, Smartphone, Monitor, Palette, Lightbulb, Rocket, BarChart3
} from 'lucide-react'
import styles from './ExpertisePage.module.css'
import IndustriesGrid from '@/components/sections/IndustriesGrid'

// Animated counter hook
function useCountUp(end: number, duration: number = 2000, inView: boolean) {
    const [count, setCount] = useState(0)
    const hasAnimated = useRef(false)

    useEffect(() => {
        if (!inView || hasAnimated.current) return
        hasAnimated.current = true

        let startTime: number
        const step = (timestamp: number) => {
            if (!startTime) startTime = timestamp
            const progress = Math.min((timestamp - startTime) / duration, 1)
            setCount(Math.floor(progress * end))
            if (progress < 1) {
                requestAnimationFrame(step)
            }
        }
        requestAnimationFrame(step)
    }, [end, duration, inView])

    return count
}

// Animated stat component
function AnimatedStat({ value, suffix = '', label }: { value: number; suffix?: string; label: string }) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })
    const count = useCountUp(value, 2000, isInView)

    return (
        <motion.div
            ref={ref}
            className={styles.talentStat}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
        >
            <span className={styles.statNumber}>
                {count}{suffix}
            </span>
            <span className={styles.statLabel}>{label}</span>
        </motion.div>
    )
}

// Hero metrics with animated values
function AnimatedMetricCard({ icon: Icon, value, numValue, suffix, label, delay }: {
    icon: typeof Brain;
    value: string;
    numValue: number;
    suffix: string;
    label: string;
    delay: number;
}) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-50px' })
    const count = useCountUp(numValue, 1500, isInView)

    return (
        <motion.div
            ref={ref}
            className={styles.metricCard}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            whileHover={{ scale: 1.05, y: -4 }}
        >
            <motion.div
                className={styles.metricIcon}
                animate={isInView ? { rotate: [0, 10, -10, 0] } : {}}
                transition={{ duration: 0.5, delay: delay + 0.3 }}
            >
                <Icon size={24} />
            </motion.div>
            <motion.div
                className={styles.metricValue}
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                transition={{ delay: delay + 0.2, type: 'spring', stiffness: 200 }}
            >
                {numValue > 0 ? `${count}${suffix}` : value}
            </motion.div>
            <div className={styles.metricLabel}>{label}</div>
        </motion.div>
    )
}

// Hero metrics - balanced between AI and App Development
const heroMetrics = [
    { icon: Smartphone, value: '50+', numValue: 50, suffix: '+', label: 'Apps Delivered' },
    { icon: Brain, value: '10+', numValue: 10, suffix: '+', label: 'AI Projects' },
    { icon: Users, value: '15+', numValue: 15, suffix: '+', label: 'Expert Engineers' },
    { icon: Clock, value: '24hr', numValue: 24, suffix: '', label: 'Response Time' },
]

// App Development section content - All Services
const appCapabilities = [
    {
        icon: Brain,
        title: 'AI Development',
        description: 'Build production-ready AI solutions with LLM integration, RAG pipelines, and autonomous agents.',
        technologies: ['GPT-4', 'Claude', 'LangChain', 'RAG'],
        href: '/services/ai-development/',
    },
    {
        icon: Lightbulb,
        title: 'Product Strategy',
        description: 'Define your product vision, identify market opportunities, and create a roadmap for success.',
        technologies: ['Research', 'Roadmaps', 'Go-to-Market', 'Feasibility'],
        href: '/services/product-strategy/',
    },
    {
        icon: Palette,
        title: 'UI/UX Design',
        description: 'Beautiful, intuitive interfaces designed to delight users and drive conversions.',
        technologies: ['Figma', 'Design Systems', 'Prototyping', 'User Research'],
        href: '/services/ui-ux/',
    },
    {
        icon: Smartphone,
        title: 'Mobile Development',
        description: 'Native and cross-platform mobile applications for iOS and Android with pixel-perfect UI.',
        technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
        href: '/services/mobile/',
    },
    {
        icon: Monitor,
        title: 'Web Development',
        description: 'Full-stack web apps with modern frameworks, responsive design, and seamless user experiences.',
        technologies: ['React', 'Next.js', 'Node.js', 'APIs'],
        href: '/services/web/',
    },
    {
        icon: Rocket,
        title: 'MVP Development',
        description: 'Launch your product fast with rapid MVP development. Core features to validate your idea.',
        technologies: ['Prototyping', 'Scalable Arch', 'Launch Support', 'Iteration'],
        href: '/services/mvp/',
    },
]

// AI-First section content
const aiCapabilities = [
    {
        icon: Brain,
        title: 'LLM Integration',
        description: 'Custom GPT-4, Claude, and open-source model integration for your specific use cases.',
        technologies: ['OpenAI', 'Anthropic', 'LLaMA', 'Mistral'],
    },
    {
        icon: Database,
        title: 'RAG Pipelines',
        description: 'Retrieval-augmented generation systems that combine your data with AI intelligence.',
        technologies: ['Pinecone', 'Weaviate', 'ChromaDB', 'Embeddings'],
    },
    {
        icon: GitBranch,
        title: 'Agentic Workflows',
        description: 'Autonomous AI agents that can reason, plan, and execute complex multi-step tasks.',
        technologies: ['LangChain', 'AutoGen', 'CrewAI', 'Semantic Kernel'],
    },
    {
        icon: Server,
        title: 'AI Infrastructure',
        description: 'Scalable deployment of ML models with optimized inference and monitoring.',
        technologies: ['HuggingFace', 'NVIDIA', 'TensorRT', 'vLLM'],
    },
]

// Tech stack categories - Reordered: AI/ML first
const techCategories = [
    { id: 'ai', label: 'AI / ML', icon: Brain },
    { id: 'mobile', label: 'Mobile', icon: Smartphone },
    { id: 'frontend', label: 'Frontend', icon: Globe },
    { id: 'backend', label: 'Backend', icon: Server },
    { id: 'cloud', label: 'Cloud / DevOps', icon: Cloud },
    { id: 'database', label: 'Databases', icon: Database },
]

const techStacks: Record<string, Array<{ name: string; description: string }>> = {
    ai: [
        { name: 'OpenAI GPT-4', description: 'Advanced language models' },
        { name: 'Claude', description: 'Anthropic AI assistant' },
        { name: 'Gemini', description: 'Google AI models' },
        { name: 'LangChain', description: 'LLM application framework' },
        { name: 'LlamaIndex', description: 'Data framework for LLMs' },
        { name: 'CrewAI', description: 'Multi-agent framework' },
        { name: 'PyTorch', description: 'Deep learning framework' },
        { name: 'HuggingFace', description: 'Model hub & transformers' },
    ],
    mobile: [
        { name: 'React Native', description: 'Cross-platform apps' },
        { name: 'Flutter', description: 'Google UI toolkit' },
        { name: 'Swift', description: 'iOS development' },
        { name: 'Kotlin', description: 'Android development' },
        { name: 'SwiftUI', description: 'Modern iOS UI' },
        { name: 'Jetpack Compose', description: 'Modern Android UI' },
        { name: 'Expo', description: 'React Native toolchain' },
        { name: 'Firebase', description: 'Mobile backend' },
    ],
    frontend: [
        { name: 'React', description: 'Component-based UI' },
        { name: 'Next.js', description: 'Full-stack React framework' },
        { name: 'Vue.js', description: 'Progressive framework' },
        { name: 'Angular', description: 'Enterprise framework' },
        { name: 'TypeScript', description: 'Typed JavaScript' },
        { name: 'Tailwind CSS', description: 'Utility-first CSS' },
        { name: 'Framer Motion', description: 'Animation library' },
        { name: 'Redux/Zustand', description: 'State management' },
    ],
    backend: [
        { name: 'Node.js', description: 'JavaScript runtime' },
        { name: 'Python', description: 'Versatile language' },
        { name: 'Go', description: 'High-performance' },
        { name: 'Java/Spring', description: 'Enterprise platform' },
        { name: 'GraphQL', description: 'API query language' },
        { name: 'FastAPI', description: 'Modern Python API' },
        { name: 'NestJS', description: 'Enterprise Node.js' },
        { name: 'gRPC', description: 'High-performance RPC' },
    ],
    cloud: [
        { name: 'AWS', description: 'Amazon cloud services' },
        { name: 'Google Cloud', description: 'GCP infrastructure' },
        { name: 'Azure', description: 'Microsoft cloud' },
        { name: 'Docker', description: 'Containerization' },
        { name: 'Kubernetes', description: 'Container orchestration' },
        { name: 'Terraform', description: 'Infrastructure as code' },
        { name: 'GitHub Actions', description: 'CI/CD automation' },
        { name: 'Vercel', description: 'Frontend deployment' },
    ],
    database: [
        { name: 'PostgreSQL', description: 'Relational database' },
        { name: 'MongoDB', description: 'Document database' },
        { name: 'Redis', description: 'In-memory cache' },
        { name: 'Pinecone', description: 'Vector database' },
        { name: 'Weaviate', description: 'AI-native vector DB' },
        { name: 'Elasticsearch', description: 'Search engine' },
        { name: 'DynamoDB', description: 'AWS NoSQL' },
        { name: 'Supabase', description: 'Open source Firebase' },
    ],
}

// Engagement models
const engagementModels = [
    {
        title: 'On-Demand Engineers',
        badge: 'Most Flexible',
        description: 'Scale your team instantly with vetted engineers on a project basis.',
        image: '/images/expertise/engagement-ondemand.png',
        benefits: ['Hire within 48 hours', 'No long-term commitment', 'Pay only for work done', 'Access to specialists'],
    },
    {
        title: 'Dedicated Teams',
        badge: 'Best Value',
        description: 'Full-time dedicated team working exclusively on your projects.',
        image: '/images/expertise/engagement-teams.png',
        benefits: ['Consistent team', 'Deep domain knowledge', 'Agile workflows', 'Direct communication'],
    },
    {
        title: 'Full-Time Developers',
        badge: 'Enterprise Ready',
        description: 'Hire permanent team members through our talent network.',
        image: '/images/expertise/engagement-fulltime.png',
        benefits: ['Full-time commitment', 'Seamless onboarding', 'Culture fit guaranteed', 'Long-term retention'],
    },
]

// Why partner reasons
const partnerReasons = [
    {
        icon: Shield,
        title: 'Vetted Experts',
        description: 'Every engineer passes rigorous technical assessments and has proven production experience.',
    },
    {
        icon: Headphones,
        title: 'Dedicated Support',
        description: 'Your dedicated success manager ensures smooth onboarding, communication, and project delivery.',
    },
    {
        icon: Target,
        title: 'Global Coverage',
        description: 'Access talent across 15+ countries with overlapping work hours and cultural alignment.',
    },
]

export default function ExpertisePageClient() {
    const [activeTab, setActiveTab] = useState('frontend')

    return (
        <div className={styles.page}>
            {/* Split Hero */}
            <section className={styles.hero}>
                <div className={styles.container}>
                    <div className={styles.heroGrid}>
                        <motion.div
                            className={styles.heroContent}
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <span className={styles.badge}>Our Expertise</span>
                            <h1 className={styles.heroTitle}>
                                Technology & Talent That{' '}
                                <span className={styles.gradient}>Drives Innovation</span>
                            </h1>
                            <p className={styles.heroDescription}>
                                From AI-powered solutions to stunning mobile and web applications,
                                we build digital products that transform businesses and delight users.
                            </p>
                            <div className={styles.heroCtas}>
                                <Link href="#app-section" className={styles.primaryBtn}>
                                    Explore Services <Zap size={18} />
                                </Link>
                                <Link href="#tech-stack" className={styles.secondaryBtn}>
                                    View Tech Stack <ArrowRight size={18} />
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div
                            className={styles.heroMetrics}
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            {heroMetrics.map((metric, i) => (
                                <AnimatedMetricCard
                                    key={metric.label}
                                    icon={metric.icon}
                                    value={metric.value}
                                    numValue={metric.numValue}
                                    suffix={metric.suffix}
                                    label={metric.label}
                                    delay={0.3 + i * 0.1}
                                />
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* App Development Section - NEW */}
            <section id="app-section" className={styles.appSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.sectionHeader}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className={styles.badge}>What We Do</span>
                        <h2 className={styles.sectionTitle}>Our Services</h2>
                        <p className={styles.sectionDescription}>
                            From AI development to mobile apps, we partner with you to build
                            digital products that transform your business and delight your customers.
                        </p>
                    </motion.div>

                    <div className={styles.appGrid}>
                        {appCapabilities.map((cap, i) => (
                            <Link key={cap.title} href={cap.href} className={styles.appCardLink}>
                                <motion.div
                                    className={styles.appCard}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                                >
                                    <motion.div
                                        className={styles.appCardIcon}
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                    >
                                        <cap.icon size={28} />
                                    </motion.div>
                                    <h3>{cap.title}</h3>
                                    <p>{cap.description}</p>
                                    <div className={styles.appTechs}>
                                        {cap.technologies.map((tech) => (
                                            <span key={tech} className={styles.appTech}>{tech}</span>
                                        ))}
                                    </div>
                                    <span className={styles.appCardCta}>
                                        Learn More <ArrowRight size={16} />
                                    </span>
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* AI-First Engineering Section */}
            <section id="ai-section" className={styles.aiSection}>
                <div className={styles.aiBackground}>
                    <Image
                        src="/images/expertise/ai-hero.png"
                        alt="AI Neural Network"
                        fill
                        style={{ objectFit: 'cover' }}
                        quality={90}
                    />
                    <div className={styles.aiOverlay} />
                </div>
                <div className={styles.container}>
                    <motion.div
                        className={styles.aiHeader}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className={styles.badgeLight}>AI & Machine Learning</span>
                        <h2 className={styles.aiTitle}>Intelligent Solutions, Powered by AI</h2>
                        <p className={styles.aiDescription}>
                            We integrate cutting-edge AI technologies into production systems,
                            from LLM applications to autonomous agents and intelligent automation.
                        </p>
                    </motion.div>

                    <div className={styles.aiGrid}>
                        {aiCapabilities.map((cap, i) => (
                            <motion.div
                                key={cap.title}
                                className={styles.aiCard}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ y: -4, background: 'rgba(255, 255, 255, 0.15)' }}
                            >
                                <motion.div
                                    className={styles.aiCardIcon}
                                    whileHover={{ scale: 1.1 }}
                                >
                                    <cap.icon size={28} />
                                </motion.div>
                                <h3>{cap.title}</h3>
                                <p>{cap.description}</p>
                                <div className={styles.aiTechs}>
                                    {cap.technologies.map((tech) => (
                                        <span key={tech} className={styles.aiTech}>{tech}</span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Tabbed Tech Stack */}
            <section id="tech-stack" className={styles.techSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.sectionHeader}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className={styles.badge}>Tech Stack</span>
                        <h2 className={styles.sectionTitle}>The Tech Behind Transformative Solutions</h2>
                    </motion.div>

                    <div className={styles.tabContainer}>
                        <div className={styles.tabs}>
                            {techCategories.map((cat) => (
                                <motion.button
                                    key={cat.id}
                                    className={`${styles.tab} ${activeTab === cat.id ? styles.activeTab : ''}`}
                                    onClick={() => setActiveTab(cat.id)}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <cat.icon size={18} />
                                    <span>{cat.label}</span>
                                </motion.button>
                            ))}
                        </div>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                className={styles.techGrid}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                            >
                                {techStacks[activeTab].map((tech, i) => {
                                    const CategoryIcon = techCategories.find(c => c.id === activeTab)?.icon || Code
                                    return (
                                        <motion.div
                                            key={tech.name}
                                            className={styles.techCard}
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: i * 0.05 }}
                                            whileHover={{ scale: 1.02, y: -2 }}
                                        >
                                            <div className={styles.techIcon}>
                                                <CategoryIcon size={24} />
                                            </div>
                                            <div className={styles.techInfo}>
                                                <h4>{tech.name}</h4>
                                                <p>{tech.description}</p>
                                            </div>
                                        </motion.div>
                                    )
                                })}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </section>

            {/* Industries Grid */}
            <IndustriesGrid />

            {/* Talent Pool - Redesigned */}
            <section className={styles.talentSection}>
                <div className={styles.container}>
                    <div className={styles.talentGrid}>
                        <motion.div
                            className={styles.talentContent}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className={styles.badge}>Talent Pool</span>
                            <h2 className={styles.sectionTitle}>Elite Engineers, Ready to Deploy</h2>
                            <p className={styles.talentDescription}>
                                Our carefully curated network of senior engineers brings deep expertise across the full technology stack.
                                Each team member undergoes rigorous technical assessments and cultural screening to ensure they can
                                seamlessly integrate with your workflows and deliver exceptional results from day one.
                            </p>
                            <div className={styles.talentHighlights}>
                                <motion.div
                                    className={styles.talentHighlight}
                                    whileHover={{ scale: 1.02 }}
                                >
                                    <div className={styles.highlightIcon}><Brain size={20} /></div>
                                    <div>
                                        <strong>AI & Full-Stack Experts</strong>
                                        <span>Engineers skilled in LLMs, mobile, web, and cloud architecture</span>
                                    </div>
                                </motion.div>
                                <motion.div
                                    className={styles.talentHighlight}
                                    whileHover={{ scale: 1.02 }}
                                >
                                    <div className={styles.highlightIcon}><MapPin size={20} /></div>
                                    <div>
                                        <strong>Global Coverage</strong>
                                        <span>Talent across 15+ countries with overlapping work hours</span>
                                    </div>
                                </motion.div>
                                <motion.div
                                    className={styles.talentHighlight}
                                    whileHover={{ scale: 1.02 }}
                                >
                                    <div className={styles.highlightIcon}><Zap size={20} /></div>
                                    <div>
                                        <strong>Rapid Onboarding</strong>
                                        <span>Start collaborating within 48 hours of agreement</span>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>

                        <motion.div
                            className={styles.talentVisual}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className={styles.talentImageWrapper}>
                                <Image
                                    src="/images/expertise/talent-pool.jpg"
                                    alt="Professional team collaboration"
                                    width={500}
                                    height={350}
                                    className={styles.talentImage}
                                />
                            </div>
                            <div className={styles.talentCard}>
                                <div className={styles.talentCardHeader}>
                                    <Star size={20} />
                                    <span>What Sets Us Apart</span>
                                </div>
                                <ul className={styles.talentFeatures}>
                                    <li><Check size={16} /> Rigorous 5-stage vetting process</li>
                                    <li><Check size={16} /> Proven production experience required</li>
                                    <li><Check size={16} /> Continuous performance monitoring</li>
                                    <li><Check size={16} /> Dedicated success manager assigned</li>
                                    <li><Check size={16} /> Risk-free 2-week trial period</li>
                                </ul>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Engagement Models */}
            <section className={styles.engagementSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.sectionHeader}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className={styles.badge}>Engagement Models</span>
                        <h2 className={styles.sectionTitle}>Flexible Ways to Work Together</h2>
                    </motion.div>

                    <div className={styles.engagementGrid}>
                        {engagementModels.map((model, i) => (
                            <motion.div
                                key={model.title}
                                className={styles.engagementCard}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className={styles.engagementImage}>
                                    <Image
                                        src={model.image}
                                        alt={model.title}
                                        fill
                                        style={{ objectFit: 'cover' }}
                                    />
                                    <div className={styles.engagementOverlay} />
                                </div>
                                <div className={styles.engagementContent}>
                                    <span className={styles.engagementBadge}>{model.badge}</span>
                                    <h3>{model.title}</h3>
                                    <p>{model.description}</p>
                                    <ul className={styles.benefitsList}>
                                        {model.benefits.map((benefit) => (
                                            <li key={benefit}>
                                                <Check size={16} />
                                                {benefit}
                                            </li>
                                        ))}
                                    </ul>
                                    <Link href="/contact/" className={styles.engagementBtn}>
                                        Get Started <ArrowRight size={16} />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Partner - Dark Section */}
            <section className={styles.whyPartnerSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.sectionHeader}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className={styles.whyTitle}>Why Partner With Bluquoise</h2>
                        <p className={styles.whyDescription}>
                            We go beyond staffing to become your strategic technology partner
                        </p>
                    </motion.div>

                    <div className={styles.whyGrid}>
                        {partnerReasons.map((reason, i) => (
                            <motion.div
                                key={reason.title}
                                className={styles.whyCard}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ y: -4, background: 'rgba(255, 255, 255, 0.1)' }}
                            >
                                <motion.div
                                    className={styles.whyIcon}
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                >
                                    <reason.icon size={28} />
                                </motion.div>
                                <h3>{reason.title}</h3>
                                <p>{reason.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.ctaSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.ctaContent}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2>Ready to Build Something Amazing?</h2>
                        <p>
                            Let's discuss how our expertise can accelerate your next project
                        </p>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Link href="/contact/" className={styles.ctaBtn}>
                                Talk to an Expert <ArrowRight size={18} />
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
