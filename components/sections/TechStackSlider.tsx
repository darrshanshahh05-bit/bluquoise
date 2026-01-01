'use client'

import { motion } from 'framer-motion'
import styles from './TechStackSlider.module.css'

const technologies = [
    // Frontend
    { name: 'React', icon: '⚛️' },
    { name: 'Next.js', icon: '▲' },
    { name: 'TypeScript', icon: '📘' },
    { name: 'Tailwind', icon: '🎨' },
    { name: 'Vue.js', icon: '💚' },
    // Backend
    { name: 'Node.js', icon: '🟢' },
    { name: 'Python', icon: '🐍' },
    { name: 'Go', icon: '🐹' },
    { name: 'NestJS', icon: '🦁' },
    { name: 'FastAPI', icon: '⚡' },
    { name: 'GraphQL', icon: '◆' },
    // Database
    { name: 'PostgreSQL', icon: '🐘' },
    { name: 'MongoDB', icon: '🍃' },
    { name: 'Redis', icon: '♦️' },
    { name: 'Elasticsearch', icon: '🔍' },
    // DevOps & Cloud
    { name: 'Docker', icon: '🐳' },
    { name: 'Kubernetes', icon: '☸️' },
    { name: 'AWS', icon: '☁️' },
    { name: 'GCP', icon: '🌐' },
    { name: 'Vercel', icon: '▲' },
    // AI & ML
    { name: 'OpenAI', icon: '🤖' },
    { name: 'LangChain', icon: '🔗' },
    { name: 'PyTorch', icon: '🔥' },
    { name: 'TensorFlow', icon: '🧠' },
    { name: 'HuggingFace', icon: '🤗' },
    { name: 'GPT-4', icon: '💬' },
    { name: 'Claude', icon: '🎭' },
    { name: 'Pinecone', icon: '🌲' },
    // Mobile
    { name: 'React Native', icon: '📱' },
    { name: 'Swift', icon: '🍎' },
    { name: 'Kotlin', icon: '🤖' },
    { name: 'Flutter', icon: '🦋' },
    { name: 'Expo', icon: '📲' },
    // Product & Collaboration
    { name: 'Jira', icon: '📋' },
    { name: 'Notion', icon: '📝' },
    { name: 'Miro', icon: '🎯' },
    { name: 'Slack', icon: '💬' },
    // UI/UX
    { name: 'Figma', icon: '✏️' },
    { name: 'Adobe XD', icon: '✨' },
    { name: 'Framer', icon: '🖼️' },
    { name: 'Storybook', icon: '📖' },
]

const clientLogos = [
    { name: 'TechCorp', icon: '🏢' },
    { name: 'InnovateLabs', icon: '🔬' },
    { name: 'StartupX', icon: '🚀' },
    { name: 'DigitalFirst', icon: '💻' },
    { name: 'CloudScale', icon: '☁️' },
    { name: 'DataFlow', icon: '📊' },
    { name: 'FinanceHub', icon: '💹' },
    { name: 'HealthTech', icon: '🏥' },
]

export default function TechStackSlider() {
    // Split technologies into two rows
    const midPoint = Math.ceil(technologies.length / 2)
    const row1 = technologies.slice(0, midPoint)
    const row2 = technologies.slice(midPoint)

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                {/* Trusted By - Grid View */}
                <motion.div
                    className={styles.clientsSection}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <div className={styles.clientsHeader}>
                        <p className={styles.clientsLabel}>Trusted by leading companies worldwide</p>
                        <div className={styles.clientsStats}>
                            <div className={styles.statItem}>
                                <span className={styles.statNumber}>15+</span>
                                <span className={styles.statText}>Clients</span>
                            </div>
                            <div className={styles.statDivider} />
                            <div className={styles.statItem}>
                                <span className={styles.statNumber}>15+</span>
                                <span className={styles.statText}>Industries</span>
                            </div>
                            <div className={styles.statDivider} />
                            <div className={styles.statItem}>
                                <span className={styles.statNumber}>98%</span>
                                <span className={styles.statText}>Satisfaction</span>
                            </div>
                        </div>
                    </div>
                    <div className={styles.clientsGrid}>
                        {clientLogos.map((logo, i) => (
                            <motion.div
                                key={i}
                                className={styles.clientCard}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05 }}
                            >
                                <div className={styles.clientIcon}>{logo.icon}</div>
                                <span className={styles.clientName}>{logo.name}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Tech Stack */}
                <motion.div
                    className={styles.techSection}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div className={styles.header}>
                        <span className={styles.label}>Technologies</span>
                        <h2 className={styles.title}>Our Tech Stack</h2>
                        <p className={styles.description}>
                            We use modern, battle-tested technologies to build scalable solutions.
                        </p>
                    </div>

                    <div className={styles.techScrollContainer}>
                        {/* Row 1 - scrolls left */}
                        <div className={styles.techRow}>
                            <div className={styles.techTrack}>
                                {[...row1, ...row1].map((tech, i) => (
                                    <div key={`r1-${i}`} className={styles.techItem}>
                                        <span className={styles.techIcon}>{tech.icon}</span>
                                        <span className={styles.techName}>{tech.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Row 2 - scrolls right */}
                        <div className={styles.techRow}>
                            <div className={`${styles.techTrack} ${styles.techTrackReverse}`}>
                                {[...row2, ...row2].map((tech, i) => (
                                    <div key={`r2-${i}`} className={styles.techItem}>
                                        <span className={styles.techIcon}>{tech.icon}</span>
                                        <span className={styles.techName}>{tech.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
