'use client'

import { motion } from 'framer-motion'
import { Search, Code, Rocket } from 'lucide-react'
import styles from './HowWeWork.module.css'

const steps = [
    {
        icon: Search,
        number: '01',
        title: 'Discover',
        description: 'We dive deep into understanding your business, users, and market. Through research and workshops, we uncover opportunities and define clear goals.',
        items: ['Stakeholder Interviews', 'User Research', 'Market Analysis', 'Technical Assessment'],
    },
    {
        icon: Code,
        number: '02',
        title: 'Build',
        description: 'Our expert teams design and develop your solution with agile methodology, maintaining transparency and collaboration throughout the process.',
        items: ['UI/UX Design', 'Development Sprints', 'Quality Assurance', 'Regular Reviews'],
    },
    {
        icon: Rocket,
        number: '03',
        title: 'Scale',
        description: 'We help you launch successfully and provide ongoing support to optimize, iterate, and scale your product as you grow.',
        items: ['Deployment & Launch', 'Performance Monitoring', 'Continuous Improvement', 'Scaling Support'],
    },
]

export default function HowWeWork() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <span className={styles.label}>Our Process</span>
                    <h2 className={styles.title}>How We Work</h2>
                    <p className={styles.description}>
                        A proven methodology that delivers results on time and within budget.
                    </p>
                </motion.div>

                <div className={styles.timeline}>
                    {steps.map((step, i) => (
                        <motion.div
                            key={step.title}
                            className={styles.step}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                        >
                            <div className={styles.stepNumber}>{step.number}</div>
                            <div className={styles.stepContent}>
                                <div className={styles.stepIcon}>
                                    <step.icon size={24} />
                                </div>
                                <h3 className={styles.stepTitle}>{step.title}</h3>
                                <p className={styles.stepDescription}>{step.description}</p>
                                <ul className={styles.stepItems}>
                                    {step.items.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
