'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Star, CheckCircle } from 'lucide-react'
import styles from './Hero.module.css'

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.background}>
                <div className={styles.grid}></div>
                <div className={styles.glow}></div>
            </div>

            <div className={styles.container}>
                {/* Left Content */}
                <div className={styles.content}>
                    <motion.div
                        className={styles.trustBadge}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className={styles.stars}>
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={14} fill="#fbbf24" color="#fbbf24" />
                            ))}
                        </div>
                        <span>Trusted by 15+ Companies</span>
                    </motion.div>

                    <motion.h1
                        className={styles.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        Build Exceptional
                        <span className={styles.titleHighlight}> Digital Products</span>
                        <br />With Expert Teams
                    </motion.h1>

                    <motion.p
                        className={styles.subtitle}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        We help startups and enterprises build, scale, and transform their digital products
                        with world-class engineering teams and modern technology solutions.
                    </motion.p>

                    <motion.ul
                        className={styles.features}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.45 }}
                    >
                        <li><CheckCircle size={18} /> Deploy engineers in 48 hours</li>
                        <li><CheckCircle size={18} /> Full-stack expertise</li>
                        <li><CheckCircle size={18} /> Enterprise-grade security</li>
                    </motion.ul>

                    <motion.div
                        className={styles.actions}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                    >
                        <Link href="/contact/" className={styles.primaryBtn}>
                            Start Your Project <ArrowRight size={18} />
                        </Link>
                        <Link href="/case-studies/" className={styles.secondaryBtn}>
                            View Our Work
                        </Link>
                    </motion.div>
                </div>

                {/* Right Visual */}
                <motion.div
                    className={styles.visual}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                >
                    <div className={styles.imageWrapper}>
                        <Image
                            src="/images/hero-team.jpg"
                            alt="Bluquoise software development team collaborating on a digital product strategy"
                            width={800}
                            height={600}
                            priority
                            className={styles.heroImage}
                        />

                        {/* Floating Cards */}
                        <div className={`${styles.floatingCard} ${styles.card1}`}>
                            <div className={styles.cardIcon}>🚀</div>
                            <div>
                                <span className={styles.cardTitle}>50+</span>
                                <span className={styles.cardSubtitle}>Projects Delivered</span>
                            </div>
                        </div>

                        <div className={`${styles.floatingCard} ${styles.card2}`}>
                            <div className={styles.cardIcon}>✓</div>
                            <div>
                                <span className={styles.cardTitle}>98%</span>
                                <span className={styles.cardSubtitle}>Success Rate</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
