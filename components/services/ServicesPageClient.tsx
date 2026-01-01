'use client'

import { motion } from 'framer-motion'
import { Brain, Lightbulb, Palette, Rocket, Globe, Smartphone, ArrowRight, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import styles from './ServicesPage.module.css'
import ServicesContact from './ServicesContact'

const services = [
    {
        id: 'ai-development',
        icon: Brain,
        title: 'AI Development',
        description: 'Build production-ready AI solutions with LLM integration, RAG pipelines, and autonomous agents that transform your business operations.',
        features: [
            'LLM Integration (GPT-4, Claude)',
            'RAG & Document Intelligence',
            'Agentic Workflows',
            'AI Infrastructure',
        ],
        href: '/services/ai-development',
    },
    {
        id: 'product-strategy',
        icon: Lightbulb,
        title: 'Product Strategy',
        description: 'We help startups and enterprises define their product vision, identify market opportunities, and create a roadmap for success.',
        features: [
            'Market Research & Analysis',
            'Product Roadmap Development',
            'Go-to-Market Strategy',
            'Technical Feasibility Assessment',
        ],
        href: '/services/product-strategy',
    },
    {
        id: 'ui-ux',
        icon: Palette,
        title: 'UI/UX Design',
        description: 'We craft intuitive, user-centric designs that drive engagement and retention. Our design process focuses on solving real user problems.',
        features: [
            'User Research & Personas',
            'Wireframing & Prototyping',
            'Visual Design Systems',
            'Usability Testing',
        ],
        href: '/services/ui-ux',
    },
    {
        id: 'mobile',
        icon: Smartphone,
        title: 'Mobile Development',
        description: 'Build beautiful, high-performance mobile apps for iOS and Android using React Native, Flutter, or native technologies.',
        features: [
            'iOS & Android Apps',
            'Cross-Platform Development',
            'Offline-First Architecture',
            'App Store Optimization',
        ],
        href: '/services/mobile',
    },
    {
        id: 'web',
        icon: Globe,
        title: 'Web Development',
        description: 'We build high-performance web applications using modern technologies like React, Next.js, and Node.js with scalable architecture.',
        features: [
            'Full-Stack Web Apps',
            'Progressive Web Apps',
            'E-Commerce Platforms',
            'API Development',
        ],
        href: '/services/web',
    },
    {
        id: 'mvp',
        icon: Rocket,
        title: 'MVP Development',
        description: 'Launch your product fast with our rapid MVP development services. We focus on core features to get you to market quickly and validate your idea.',
        features: [
            'Rapid Prototyping',
            'Core Feature Development',
            'Scalable Architecture',
            'Launch Support',
        ],
        href: '/services/mvp',
    },
]

export default function ServicesPageClient() {
    return (
        <div className={styles.page}>
            {/* Hero */}
            <section className={styles.hero}>
                <div className={styles.container}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <span className={styles.label}>Our Services</span>
                        <h1 className={styles.title}>End-to-End Technology Solutions</h1>
                        <p className={styles.description}>
                            From AI development to mobile apps, we partner with you to build digital products
                            that transform your business and delight your customers.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Services List */}
            <section className={styles.services}>
                <div className={styles.container}>
                    <div className={styles.list}>
                        {services.map((service, i) => (
                            <motion.div
                                key={service.id}
                                id={service.id}
                                className={styles.serviceItem}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className={styles.serviceIcon}>
                                    <service.icon size={32} />
                                </div>
                                <div className={styles.serviceContent}>
                                    <h2 className={styles.serviceTitle}>{service.title}</h2>
                                    <p className={styles.serviceDescription}>{service.description}</p>

                                    <ul className={styles.features}>
                                        {service.features.map((feature) => (
                                            <li key={feature}>
                                                <CheckCircle size={16} className={styles.checkIcon} />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>

                                    <div className={styles.actions}>
                                        <Link href={service.href} className={styles.primaryBtn}>
                                            Learn More <ArrowRight size={16} />
                                        </Link>
                                        <Link href={`/case-studies?category=${service.id}`} className={styles.secondaryBtn}>
                                            View Related Work
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <ServicesContact />
        </div>
    )
}
