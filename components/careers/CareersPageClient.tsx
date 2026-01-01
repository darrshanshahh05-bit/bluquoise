'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { MapPin, Clock, Briefcase, ArrowRight, Users } from 'lucide-react'
import styles from './CareersPage.module.css'

const jobs = [
    {
        slug: 'senior-react-developer',
        title: 'Senior React Developer',
        department: 'Engineering',
        location: 'Remote',
        type: 'Full-time',
        tags: ['React', 'TypeScript', 'Full-time'],
    },
    {
        slug: 'nodejs-backend-engineer',
        title: 'Node.js Backend Engineer',
        department: 'Engineering',
        location: 'Remote',
        type: 'Full-time',
        tags: ['Node.js', 'Backend', 'Full-time'],
    },
    {
        slug: 'ui-ux-designer',
        title: 'UI/UX Designer',
        department: 'Design',
        location: 'Remote',
        type: 'Full-time',
        tags: ['UI/UX', 'Figma', 'Full-time'],
    },
]

const benefits = [
    { icon: '🏢', title: 'Hybrid', description: 'Flexible work arrangement with office collaboration' },
    { icon: '💰', title: 'Competitive Salary', description: 'Market-leading compensation' },
    { icon: '🏥', title: 'Health Insurance', description: '100% company-paid coverage' },
    { icon: '🏖️', title: 'PTO/Sick Leaves', description: 'Balanced time-off policy for work-life balance' },
    { icon: '💻', title: 'Equipment', description: 'MacBook or Windows - your choice' },
]

export default function CareersPageClient() {
    return (
        <div className={styles.page}>
            {/* Hero */}
            <section className={styles.hero}>
                <div className={styles.container}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <span className={styles.label}>Join Our Team</span>
                        <h1 className={styles.title}>Build the Future With Us</h1>
                        <p className={styles.description}>
                            We're looking for talented individuals who are passionate about technology
                            and want to make a real impact. Join our hybrid team.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Benefits */}
            <section className={styles.benefits}>
                <div className={styles.container}>
                    <h2 className={styles.sectionTitle}>Why Work With Us</h2>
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
                                <span className={styles.benefitIcon}>{benefit.icon}</span>
                                <h3>{benefit.title}</h3>
                                <p>{benefit.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Jobs */}
            <section className={styles.jobs}>
                <div className={styles.container}>
                    <div className={styles.jobsHeader}>
                        <h2 className={styles.sectionTitle}>Open Positions</h2>
                        <div className={styles.jobsCount}>
                            <Users size={18} />
                            {jobs.length} openings
                        </div>
                    </div>

                    <div className={styles.jobsList}>
                        {jobs.map((job, i) => (
                            <motion.div
                                key={job.slug}
                                className={styles.jobCard}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className={styles.jobTags}>
                                    {job.tags.map((tag) => (
                                        <span key={tag} className={styles.jobTag}>{tag}</span>
                                    ))}
                                </div>

                                <h3 className={styles.jobTitle}>{job.title}</h3>

                                <div className={styles.jobMeta}>
                                    <span><Briefcase size={14} /> {job.department}</span>
                                    <span><MapPin size={14} /> {job.location}</span>
                                    <span><Clock size={14} /> {job.type}</span>
                                </div>

                                <Link href={`/careers/${job.slug}`} className={styles.jobLink}>
                                    Apply Now <ArrowRight size={16} />
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.cta}>
                <div className={styles.container}>
                    <h2>Don't See a Perfect Fit?</h2>
                    <p>We're always looking for talented people. Send us your resume and we'll keep you in mind.</p>
                    <Link href="/contact" className={styles.ctaBtn}>
                        Get In Touch <ArrowRight size={18} />
                    </Link>
                </div>
            </section>
        </div>
    )
}
