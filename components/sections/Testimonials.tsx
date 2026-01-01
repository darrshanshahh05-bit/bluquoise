'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import styles from './Testimonials.module.css'

const testimonials = [
    {
        quote: "Bluquoise transformed our vision into a world-class product. Their team's technical expertise and commitment to quality exceeded our expectations.",
        author: 'Alex Jordan',
        role: 'CEO, PayFlow Inc.',
        company: 'FinTech',
    },
    {
        quote: "Working with Bluquoise was a game-changer for our business. They delivered on time, communicated clearly, and produced exceptional work.",
        author: 'Maria Doe',
        role: 'CTO, MediConnect',
        company: 'Healthcare',
    },
    {
        quote: "The team at Bluquoise truly understands what it takes to build scalable solutions. Our platform performance improved dramatically.",
        author: 'Andrew Simon',
        role: 'VP Engineering, ShopGlobal',
        company: 'E-Commerce',
    },
    {
        quote: "From day one, Bluquoise felt like an extension of our team. Their agile approach and attention to detail made all the difference.",
        author: 'Angelina Rose',
        role: 'Product Director, TechStart',
        company: 'SaaS',
    },
]

export default function Testimonials() {
    const [current, setCurrent] = useState(0)

    const next = () => setCurrent((prev) => (prev + 1) % testimonials.length)
    const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <span className={styles.label}>Testimonials</span>
                    <h2 className={styles.title}>What Clients Say About Us</h2>
                </div>

                <div className={styles.carousel}>
                    <button onClick={prev} className={styles.navBtn}>
                        <ChevronLeft size={24} />
                    </button>

                    <div className={styles.slideContainer}>
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={current}
                                className={styles.slide}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Quote size={48} className={styles.quoteIcon} />
                                <p className={styles.quote}>{testimonials[current].quote}</p>
                                <div className={styles.author}>
                                    <div className={styles.avatar}>
                                        {testimonials[current].author.charAt(0)}
                                    </div>
                                    <div className={styles.authorInfo}>
                                        <span className={styles.authorName}>{testimonials[current].author}</span>
                                        <span className={styles.authorRole}>{testimonials[current].role}</span>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <button onClick={next} className={styles.navBtn}>
                        <ChevronRight size={24} />
                    </button>
                </div>

                <div className={styles.dots}>
                    {testimonials.map((_, i) => (
                        <button
                            key={i}
                            className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
                            onClick={() => setCurrent(i)}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}
