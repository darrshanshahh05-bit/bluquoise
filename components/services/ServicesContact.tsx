'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import styles from './ServicesContact.module.css'

export default function ServicesContact() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <motion.div
                    className={styles.content}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <span className={styles.label}>Get Started</span>
                    <h2 className={styles.title}>Have a Project in Mind?</h2>
                    <p className={styles.description}>
                        We'd love to help you bring your ideas to life. Contact us today
                        for a free consultation and project estimate.
                    </p>
                    <Link href="/contact" className={styles.ctaBtn}>
                        Let's Talk <ArrowRight size={18} />
                    </Link>
                </motion.div>
            </div>
        </section>
    )
}
