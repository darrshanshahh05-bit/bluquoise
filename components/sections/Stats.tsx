'use client'

import { motion } from 'framer-motion'
import styles from './Stats.module.css'

const stats = [
    { value: '98%', label: 'Client Retention' },
    { value: '50+', label: 'Projects Delivered' },
    { value: '2+', label: 'Years Experience' },
    { value: '24/7', label: 'Support Available' },
]

export default function Stats() {
    return (
        <section className={styles.stats}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            className={styles.statItem}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <span className={styles.value}>{stat.value}</span>
                            <span className={styles.label}>{stat.label}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
