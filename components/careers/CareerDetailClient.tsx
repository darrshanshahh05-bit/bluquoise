'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { MapPin, Clock, Briefcase, Users, ChevronLeft } from 'lucide-react'
import JobApplicationForm from './JobApplicationForm'
import styles from './CareerDetail.module.css'

interface Job {
    id: string
    title: string
    department: string
    location: string
    type: string
    experience: string
    vacancies: number
    description: string
    responsibilities: string[]
    requirements: string[]
    skills: string[]
    benefits: string[]
    tags: string[]
}

export default function CareerDetailClient({ job }: { job: Job }) {
    return (
        <div className={styles.page}>
            {/* Hero */}
            <section className={styles.hero}>
                <div className={styles.container}>
                    <Link href="/careers" className={styles.backLink}>
                        <ChevronLeft size={18} />
                        Back to Careers
                    </Link>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className={styles.tags}>
                            {job.tags.map((tag) => (
                                <span key={tag} className={styles.tag}>{tag}</span>
                            ))}
                        </div>

                        <h1 className={styles.title}>{job.title}</h1>

                        <div className={styles.meta}>
                            <span><Briefcase size={16} /> {job.department}</span>
                            <span><MapPin size={16} /> {job.location}</span>
                            <span><Clock size={16} /> {job.type}</span>
                            <span><Users size={16} /> {job.vacancies} openings</span>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Content */}
            <section className={styles.content}>
                <div className={styles.container}>
                    <div className={styles.grid}>
                        {/* Main Content */}
                        <motion.div
                            className={styles.main}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            <div className={styles.section}>
                                <h2 className={styles.sectionTitle}>Job Description</h2>
                                <p className={styles.description}>{job.description}</p>
                            </div>

                            <div className={styles.section}>
                                <h2 className={styles.sectionTitle}>Responsibilities</h2>
                                <ul className={styles.list}>
                                    {job.responsibilities.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className={styles.section}>
                                <h2 className={styles.sectionTitle}>Requirements</h2>
                                <ul className={styles.list}>
                                    {job.requirements.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className={styles.section}>
                                <h2 className={styles.sectionTitle}>Skills & Experience</h2>
                                <div className={styles.skills}>
                                    {job.skills.map((skill) => (
                                        <span key={skill} className={styles.skill}>{skill}</span>
                                    ))}
                                </div>
                            </div>

                            <div className={styles.section}>
                                <h2 className={styles.sectionTitle}>Benefits</h2>
                                <ul className={styles.benefitsList}>
                                    {job.benefits.map((benefit, i) => (
                                        <li key={i}>
                                            <span className={styles.benefitIcon}>✓</span>
                                            {benefit}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>

                        {/* Sidebar with Form */}
                        <motion.div
                            className={styles.sidebar}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                        >
                            <div className={styles.sidebarInfo}>
                                <h3>Position Details</h3>
                                <div className={styles.infoItem}>
                                    <span className={styles.infoLabel}>Experience</span>
                                    <span className={styles.infoValue}>{job.experience}</span>
                                </div>
                                <div className={styles.infoItem}>
                                    <span className={styles.infoLabel}>Vacancies</span>
                                    <span className={styles.infoValue}>{job.vacancies}</span>
                                </div>
                                <div className={styles.infoItem}>
                                    <span className={styles.infoLabel}>Location</span>
                                    <span className={styles.infoValue}>{job.location}</span>
                                </div>
                                <div className={styles.infoItem}>
                                    <span className={styles.infoLabel}>Type</span>
                                    <span className={styles.infoValue}>{job.type}</span>
                                </div>
                            </div>

                            <div className={styles.formSection}>
                                <h3>Apply for this Position</h3>
                                <p className={styles.formNote}>Fill in your details and attach your resume.</p>
                                <JobApplicationForm jobId={job.id} jobTitle={job.title} />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    )
}
