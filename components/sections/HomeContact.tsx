'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, Phone, MapPin, CheckCircle, Clock, Shield, Zap } from 'lucide-react'
import styles from './HomeContact.module.css'

const benefits = [
    { icon: Clock, title: 'Fast Response', description: 'We respond within 24 hours' },
    { icon: Zap, title: 'Quick Deployment', description: 'Engineers deployed in 48 hours' },
    { icon: Shield, title: 'Enterprise Security', description: 'SOC2 compliant processes' },
]

export default function HomeContact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        message: ''
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSubmitted, setIsSubmitted] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })

            if (res.ok) {
                setIsSubmitted(true)
                setFormData({ name: '', email: '', company: '', message: '' })
            }
        } catch (error) {
            console.error('Submission error:', error)
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.wrapper}>
                    {/* Left Side - Benefits */}
                    <motion.div
                        className={styles.info}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className={styles.label}>Get Started</span>
                        <h2 className={styles.title}>Let's Build Something Amazing Together</h2>
                        <p className={styles.description}>
                            Ready to transform your business? Tell us about your project and we'll get back to you within 24 hours.
                        </p>

                        <div className={styles.benefitsList}>
                            {benefits.map((benefit, i) => (
                                <div key={i} className={styles.benefitItem}>
                                    <div className={styles.benefitIcon}>
                                        <benefit.icon size={20} />
                                    </div>
                                    <div>
                                        <h4 className={styles.benefitTitle}>{benefit.title}</h4>
                                        <p className={styles.benefitDesc}>{benefit.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className={styles.contactDirect}>
                            <a href="mailto:hello@bluquoise.com" className={styles.directItem}>
                                <Mail size={18} />
                                hello@bluquoise.com
                            </a>
                            <a href="tel:+917304568249" className={styles.directItem}>
                                <Phone size={18} />
                                +91 7304568249
                            </a>
                        </div>
                    </motion.div>

                    {/* Right Side - Form */}
                    <motion.div
                        className={styles.formWrapper}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        {isSubmitted ? (
                            <div className={styles.successMessage}>
                                <CheckCircle size={48} />
                                <h3>Thank You!</h3>
                                <p>We've received your message and will get back to you within 24 hours.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className={styles.form}>
                                <h3 className={styles.formTitle}>Send us a message</h3>
                                <div className={styles.formRow}>
                                    <div className={styles.formGroup}>
                                        <label htmlFor="name">Your Name *</label>
                                        <input
                                            type="text"
                                            id="name"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label htmlFor="email">Email Address *</label>
                                        <input
                                            type="email"
                                            id="email"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>
                                <div className={styles.formGroup}>
                                    <label htmlFor="company">Company Name</label>
                                    <input
                                        type="text"
                                        id="company"
                                        value={formData.company}
                                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                        placeholder="Your Company"
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label htmlFor="message">Project Details *</label>
                                    <textarea
                                        id="message"
                                        required
                                        rows={4}
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        placeholder="Tell us about your project, timeline, and any specific requirements..."
                                    />
                                </div>
                                <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
                                    {isSubmitting ? 'Sending...' : 'Send Message'}
                                    <Send size={18} />
                                </button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
