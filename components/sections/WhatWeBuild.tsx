'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Brain, Lightbulb, Palette, Rocket, Globe, Smartphone, ArrowRight, Check } from 'lucide-react'
import styles from './WhatWeBuild.module.css'

const services = [
    {
        icon: Brain,
        title: 'AI Development',
        description: 'Build intelligent AI solutions with LLM integration, RAG pipelines, and autonomous agents.',
        features: ['GPT-4 & Claude Integration', 'RAG Pipelines', 'Agentic Workflows'],
        href: '/services/ai-development/'
    },
    {
        icon: Lightbulb,
        title: 'Product Strategy',
        description: 'Define your product vision, roadmap, and go-to-market strategy with data-driven insights.',
        features: ['Market Research', 'Competitive Analysis', 'Roadmap Planning'],
        href: '/services/product-strategy/'
    },
    {
        icon: Palette,
        title: 'UI/UX Design',
        description: 'Creating intuitive, beautiful interfaces that users love to interact with.',
        features: ['User Research', 'Wireframing', 'Visual Design'],
        href: '/services/ui-ux/'
    },
    {
        icon: Smartphone,
        title: 'Mobile Development',
        description: 'Build native and cross-platform mobile apps for iOS and Android.',
        features: ['React Native', 'Flutter', 'Native iOS & Android'],
        href: '/services/mobile/'
    },
    {
        icon: Globe,
        title: 'Web Development',
        description: 'Full-stack web applications with modern frameworks and scalable architecture.',
        features: ['React & Next.js', 'Node.js Backend', 'Cloud Deployment'],
        href: '/services/web/'
    },
    {
        icon: Rocket,
        title: 'MVP Development',
        description: 'Rapidly build and launch your minimum viable product to market.',
        features: ['Fast Iteration', 'Scalable Architecture', 'Launch Support'],
        href: '/services/mvp/'
    },
]

export default function WhatWeBuild() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <span className={styles.label}>Our Services</span>
                    <h2 className={styles.title}>Everything You Need to Build & Scale</h2>
                    <p className={styles.description}>
                        We deliver end-to-end technology solutions that help businesses transform and scale.
                    </p>
                </motion.div>

                <div className={styles.grid}>
                    {services.map((service, i) => (
                        <motion.div
                            key={service.title}
                            className={styles.card}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <div className={styles.iconWrap}>
                                <service.icon size={24} />
                            </div>
                            <h3 className={styles.cardTitle}>{service.title}</h3>
                            <p className={styles.cardDescription}>{service.description}</p>
                            <ul className={styles.featureList}>
                                {service.features.map((feature, j) => (
                                    <li key={j}>
                                        <Check size={14} />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                            <Link href={service.href} className={styles.cardLink}>
                                Learn More <ArrowRight size={14} />
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
