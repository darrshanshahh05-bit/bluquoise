'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ChevronLeft, CheckCircle, Users, Zap, Award, ArrowRight } from 'lucide-react'
import styles from './Resources.module.css'

const roles = [
    {
        title: 'Frontend Engineers',
        skills: ['React', 'Next.js', 'TypeScript', 'UI/UX'],
        desc: 'Experts in building responsive and interactive user interfaces.',
    },
    {
        title: 'Backend Engineers',
        skills: ['Node.js', 'Python', 'Go', 'Microservices'],
        desc: 'Architects of scalable server-side applications and APIs.',
    },
    {
        title: 'Product Managers',
        skills: ['Strategy', 'Agile', 'Roadmapping', 'User Research'],
        desc: 'Visionaries who guide products from concept to launch.',
    },
    {
        title: 'UI/UX Designers',
        skills: ['Figma', 'Prototyping', 'Design Systems', 'User Testing'],
        desc: 'Creatives who craft intuitive and beautiful experiences.',
    },
    {
        title: 'DevOps Engineers',
        skills: ['AWS', 'CI/CD', 'Kubernetes', 'Infrastructure'],
        desc: 'Specialists who ensure smooth deployment and operations.',
    },
    {
        title: 'QA Engineers',
        skills: ['Automation', 'Testing', 'Selenium', 'End-to-End'],
        desc: 'Guardians of software quality and reliability.',
    },
]

const benefits = [
    {
        icon: Users,
        title: 'Top 5% Talent',
        desc: 'We rigorously screen thousands of candidates to find the best of the best.',
    },
    {
        icon: Zap,
        title: 'Fast Deployment',
        desc: 'Scale your team in days, not months. We have talent ready to start.',
    },
    {
        icon: Award,
        title: 'Domain Experts',
        desc: 'Our professionals bring deep industry knowledge to your project.',
    },
]

export default function ResourcesClient() {
    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <Link href="/expertise" className={styles.backLink}>
                        <ChevronLeft size={16} /> Back to Expertise
                    </Link>
                    <h1 className={styles.title}>Elite Tech Talent</h1>
                    <p className={styles.description}>
                        Augment your team with our vetted professionals. We provide the expertise
                        you need to scale faster and build better.
                    </p>
                </div>

                {/* Benefits */}
                <div className={styles.benefits}>
                    {benefits.map((benefit, i) => (
                        <motion.div
                            key={benefit.title}
                            className={styles.benefitCard}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <div className={styles.icon}>
                                <benefit.icon size={24} />
                            </div>
                            <h3>{benefit.title}</h3>
                            <p>{benefit.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Roles Grid */}
                <h2 className={styles.sectionTitle}>Roles We Provide</h2>
                <div className={styles.grid}>
                    {roles.map((role, i) => (
                        <motion.div
                            key={role.title}
                            className={styles.card}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <h3 className={styles.cardTitle}>{role.title}</h3>
                            <p className={styles.cardDesc}>{role.desc}</p>
                            <div className={styles.skills}>
                                {role.skills.map((skill) => (
                                    <span key={skill} className={styles.skill}>
                                        <CheckCircle size={12} className={styles.check} /> {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <div className={styles.cta}>
                    <h2>Ready to Scale Your Team?</h2>
                    <Link href="/contact" className={styles.ctaBtn}>
                        Inquire About Talent <ArrowRight size={18} />
                    </Link>
                </div>
            </div>
        </div>
    )
}
