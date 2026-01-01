'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import styles from './TechStack.module.css'

const categories = [
    {
        title: 'Frontend',
        items: [
            { name: 'React', desc: 'Component-based UI library', logo: '⚛️' },
            { name: 'Next.js', desc: 'React framework for production', logo: '▲' },
            { name: 'TypeScript', desc: 'Typed Superset of JavaScript', logo: '📘' },
            { name: 'Tailwind', desc: 'Utility-first CSS', logo: '🎨' },
        ],
    },
    {
        title: 'Backend',
        items: [
            { name: 'Node.js', desc: 'JS runtime built on Chrome V8', logo: '🟢' },
            { name: 'Python', desc: 'Versatile programming language', logo: '🐍' },
            { name: 'Go', desc: 'Fast, statically typed language', logo: '🐹' },
            { name: 'NestJS', desc: 'Progressive Node.js framework', logo: '🦁' },
        ],
    },
    {
        title: 'Database',
        items: [
            { name: 'PostgreSQL', desc: 'Relational database', logo: '🐘' },
            { name: 'MongoDB', desc: 'NoSQL document database', logo: '🍃' },
            { name: 'Redis', desc: 'In-memory data structure store', logo: '♦️' },
        ],
    },
    {
        title: 'DevOps',
        items: [
            { name: 'Docker', desc: 'Containerization platform', logo: '🐳' },
            { name: 'Kubernetes', desc: 'Container orchestration', logo: '☸️' },
            { name: 'AWS', desc: 'Cloud computing services', logo: '☁️' },
        ],
    },
]

export default function TechStackClient() {
    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <Link href="/expertise" className={styles.backLink}>
                        <ChevronLeft size={16} /> Back to Expertise
                    </Link>
                    <h1 className={styles.title}>Our Technology Stack</h1>
                    <p className={styles.description}>
                        We select the best tools for the job. Our stack is chosen for stability,
                        scalability, and developer experience.
                    </p>
                </div>

                <div className={styles.grid}>
                    {categories.map((category, i) => (
                        <motion.div
                            key={category.title}
                            className={styles.category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <h2 className={styles.categoryTitle}>{category.title}</h2>
                            <div className={styles.items}>
                                {category.items.map((item) => (
                                    <div key={item.name} className={styles.item}>
                                        <span className={styles.logo}>{item.logo}</span>
                                        <div>
                                            <h3 className={styles.itemName}>{item.name}</h3>
                                            <p className={styles.itemDesc}>{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    )
}
