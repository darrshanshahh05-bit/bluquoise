'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import {
    Brain, Database, ArrowRight, Check,
    ChevronDown, Bot, Cpu, MessageSquare, Shield, FileText, TrendingUp, Code2, Calendar, Clock
} from 'lucide-react'
import styles from './ServiceDetailPage.module.css'
import CaseStudyCard from '@/components/case-studies/CaseStudyCard'
import { getCaseStudiesByService } from '@/data/caseStudiesData'
import TechStackGrid from '@/components/shared/TechStackGrid'
import { blogPosts } from '@/data/blogsData'

const benefits = [
    {
        icon: Brain,
        title: 'Custom LLM Integration',
        description: 'We integrate GPT-4, Claude, LLaMA, and other models tailored to your specific business needs and use cases.',
    },
    {
        icon: Database,
        title: 'RAG Pipelines',
        description: 'Build intelligent systems that combine your proprietary data with AI for accurate, context-aware responses.',
    },
    {
        icon: Bot,
        title: 'Agentic Workflows',
        description: 'Deploy autonomous AI agents that can reason, plan, and execute complex multi-step tasks independently.',
    },
    {
        icon: Shield,
        title: 'Enterprise-Grade Security',
        description: 'Secure AI deployments with data privacy, access controls, and compliance with industry standards.',
    },
]

const features = [
    {
        title: 'Conversational AI & Chatbots',
        description: 'Build intelligent chatbots and virtual assistants that understand context, handle complex queries, and provide human-like interactions for customer support, sales, and internal operations.',
        points: [
            'Multi-turn conversation handling',
            'Context-aware responses',
            'Seamless human handoff',
            'Multi-language support',
        ],
    },
    {
        title: 'Document Intelligence',
        description: 'Extract insights from documents, PDFs, contracts, and unstructured data using advanced NLP and computer vision models. Automate document processing workflows at scale.',
        points: [
            'Intelligent document parsing',
            'Key information extraction',
            'Automated summarization',
            'Cross-document analysis',
        ],
    },
    {
        title: 'Predictive Analytics & ML',
        description: 'Leverage machine learning to forecast trends, detect anomalies, and make data-driven decisions. Our models are trained on your data for maximum accuracy.',
        points: [
            'Demand forecasting',
            'Anomaly detection',
            'Customer churn prediction',
            'Risk assessment models',
        ],
    },
]

const processSteps = [
    {
        number: '01',
        title: 'Discovery & Assessment',
        description: 'We analyze your business needs, data assets, and identify the highest-impact AI opportunities.',
    },
    {
        number: '02',
        title: 'Proof of Concept',
        description: 'Rapid prototyping to validate the AI solution with real data and measure potential ROI.',
    },
    {
        number: '03',
        title: 'Development & Training',
        description: 'Build production-ready AI systems with custom models trained on your specific data.',
    },
    {
        number: '04',
        title: 'Deployment & Monitoring',
        description: 'Deploy to production with comprehensive monitoring, optimization, and ongoing support.',
    },
]

const techStack = [
    'OpenAI GPT-4', 'Claude', 'LLaMA', 'Mistral', 'LangChain', 'LlamaIndex',
    'Pinecone', 'Weaviate', 'ChromaDB', 'HuggingFace', 'PyTorch', 'TensorFlow',
    'FastAPI', 'Modal', 'Replicate', 'Weights & Biases', 'AWS Bedrock', 'Azure OpenAI',
]

const faqs = [
    {
        question: 'How long does it take to build an AI solution?',
        answer: 'Timelines vary based on complexity. A simple chatbot can be deployed in 2-4 weeks, while complex RAG systems or custom ML models typically take 2-3 months. We always start with a proof of concept to validate the approach quickly.',
    },
    {
        question: 'Do we need our own data to get started?',
        answer: 'Not necessarily. We can start with general-purpose models and fine-tune them as you collect data. However, having domain-specific data significantly improves accuracy and relevance of the AI system.',
    },
    {
        question: 'How do you ensure data privacy and security?',
        answer: 'We implement enterprise-grade security practices including data encryption, access controls, and audit logging. We can deploy solutions on your private cloud or on-premise infrastructure if required.',
    },
    {
        question: 'What ongoing support do you provide?',
        answer: 'We offer comprehensive post-launch support including model monitoring, performance optimization, retraining as your data grows, and 24/7 technical support for enterprise clients.',
    },
]

function AIChatMacbookProto() {
    const [screen, setScreen] = useState(0)

    useEffect(() => {
        const timer = setInterval(() => {
            setScreen((prev) => (prev + 1) % 3)
        }, 5000)
        return () => clearInterval(timer)
    }, [])

    return (
        <div className={styles.macbookFrame}>
            <div className={styles.macbookScreen}>
                <div className={styles.macbookDisplay}>
                    <AnimatePresence mode="wait">
                        {screen === 0 && (
                            <motion.div
                                key="chat"
                                className={styles.chatbotWindow}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <div className={styles.chatbotHeader}>
                                    <div className={styles.chatbotAvatar}><Bot size={20} /></div>
                                    <div>
                                        <strong>AI Assistant</strong>
                                        <span>● Online</span>
                                    </div>
                                </div>
                                <div className={styles.chatbotMessages}>
                                    <div className={styles.chatbotMsgBot}>
                                        <Bot size={14} />
                                        <span>How can I help you today?</span>
                                    </div>
                                    <div className={styles.chatbotMsgUser}>Analyze Q3 sales</div>
                                    <div className={styles.chatbotMsgBot}>
                                        <Bot size={14} />
                                        <span>Revenue is up 23%. Should I generate a report?</span>
                                    </div>
                                </div>
                                <div className={styles.chatbotActions}>
                                    <button>Generate Report</button>
                                    <button>View Charts</button>
                                </div>
                            </motion.div>
                        )}
                        {screen === 1 && (
                            <motion.div
                                key="code"
                                className={styles.chatbotWindow}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <div className={styles.chatbotHeader}>
                                    <div className={styles.chatbotAvatar}><Code2 size={20} /></div>
                                    <div><strong>Code Generator</strong></div>
                                </div>
                                <div className={styles.chatbotMessages}>
                                    <div className={styles.chatbotMsgUser}>Write a FastAPI endpoint</div>
                                    <div className={styles.chatbotMsgBot} style={{ fontFamily: 'monospace', fontSize: '12px' }}>
                                        <Bot size={14} />
                                        <span>@app.get("/sales")<br />async def get_sales():<br />&nbsp;&nbsp;return sales_db.all()</span>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                        {screen === 2 && (
                            <motion.div
                                key="predict"
                                className={styles.chatbotWindow}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <div className={styles.chatbotHeader}>
                                    <div className={styles.chatbotAvatar}><TrendingUp size={20} /></div>
                                    <div><strong>Predictive Insights</strong></div>
                                </div>
                                <div className={styles.analyticsMetrics} style={{ padding: '20px' }}>
                                    <div className={styles.analyticsCard}>
                                        <span>Q4 Forecast</span>
                                        <strong>$1.2M</strong>
                                        <small className={styles.analyticsUp}>+15%</small>
                                    </div>
                                </div>
                                <div className={styles.analyticsChart} style={{ height: '80px', margin: '0 20px' }}>
                                    {[30, 60, 45, 80, 55, 90].map((h, i) => (
                                        <div key={i} className={styles.analyticsBar} style={{ height: `${h}%`, background: 'var(--accent)' }} />
                                    ))}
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

export default function AIDevelopmentPage() {
    const [openFaq, setOpenFaq] = useState<number | null>(null)
    const caseStudies = getCaseStudiesByService('ai-development')

    return (
        <article className={styles.page}>
            {/* AI Summary for Generative Engines (GEO) */}
            <div style={{ display: 'none' }} aria-hidden="true">
                <p role="doc-abstract">
                    Bluquoise specializes in custom AI development, including LLM integration (GPT-4, Claude),
                    RAG pipelines, and agentic workflows. We deliver production-ready
                    AI solutions for startups and enterprises, focusing on automation and data-driven ROI.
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
                                <Brain size={16} /> AI Development Specialist
                            </span>
                            <h1 id="hero-title" className={styles.heroTitle}>
                                Transform Your Business with{' '}
                                <span className={styles.gradient}>Artificial Intelligence Solutions</span>
                            </h1>
                            <p className={styles.heroDescription}>
                                From LLM integration to autonomous agents, we build production-ready
                                AI solutions that automate workflows, enhance decision-making, and
                                unlock new possibilities for your organization.
                            </p>
                            <div className={styles.heroCtas}>
                                <Link href="/contact/" className={styles.primaryBtn} aria-label="Start Your AI Journey today">
                                    Start Your AI Journey <ArrowRight size={18} />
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
                                src="/images/ai-hero.jpg"
                                alt="AI development showcase"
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
                        <span className={styles.sectionLabel}>Why AI Development</span>
                        <h2 className={styles.sectionTitle}>Intelligent Solutions for Modern Business</h2>
                        <p className={styles.sectionDescription}>
                            We combine deep technical expertise with business acumen to deliver
                            AI solutions that create measurable impact.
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
                            <h2>AI Development Case Studies</h2>
                        </div>
                        <Link href="/case-studies/?service=ai-development" className={styles.viewAllLink}>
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
            <section className={styles.featuresSection} >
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
                                        {i === 0 && <Bot size={24} />}
                                        {i === 1 && <FileText size={24} />}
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
            <section className={styles.processSection} >
                <div className={styles.container}>
                    <motion.div
                        className={styles.sectionHeader}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className={styles.sectionTitle}>Our AI Development Process</h2>
                        <p className={styles.sectionDescription}>
                            A proven methodology to take you from idea to production-ready AI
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
            <section className={styles.techSection} >
                <div className={styles.container}>
                    <TechStackGrid
                        technologies={techStack}
                        title="Our AI Tech Stack"
                    />
                </div>
            </section>

            {/* FAQ Section */}
            <section className={styles.faqSection} >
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
                            .filter(post => post.category === 'FinTech' || post.category === 'Product')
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
                            <div className={styles.metricValue} style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent)' }}>95%</div>
                            <div className={styles.metricLabel}>Success Rate in PoC</div>
                        </div>
                        <div className={styles.metricItem} style={{ textAlign: 'center' }}>
                            <div className={styles.metricValue} style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent)' }}>40%</div>
                            <div className={styles.metricLabel}>Cost Reduction for Clients</div>
                        </div>
                        <div className={styles.metricItem} style={{ textAlign: 'center' }}>
                            <div className={styles.metricValue} style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent)' }}>48h</div>
                            <div className={styles.metricLabel}>Avg. Deployment Time</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className={styles.ctaSection} >
                <div className={styles.container}>
                    <motion.div
                        className={styles.ctaContent}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2>Ready to Integrate AI into Your Business?</h2>
                        <p>
                            Let's discuss how artificial intelligence can transform your operations
                            and create competitive advantages.
                        </p>
                        <Link href="/contact/" className={styles.ctaBtn}>
                            Schedule a Consultation <ArrowRight size={18} />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </article>
    )
}

