'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, ArrowRight, CheckCircle, Calendar, MessageCircle, Headphones, Brain, Smartphone, Globe, Palette, Rocket, Target } from 'lucide-react'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import styles from './ContactPage.module.css'

const contactInfo = [
    { icon: Mail, label: 'Email Us', value: 'support@bluquoise.com', href: 'mailto:support@bluquoise.com' },
    { icon: Phone, label: 'Call Us', value: '+91 7304568249', href: 'tel:+917304568249' },
    { icon: MapPin, label: 'Visit Us', value: 'Mumbai, Maharashtra, India', href: '#' },
]

const expectations = [
    { icon: Clock, title: 'Quick Response', description: 'We respond within 24 hours to all inquiries' },
    { icon: MessageCircle, title: 'Expert Consultation', description: 'Connect with specialists who understand your needs' },
    { icon: Headphones, title: 'Dedicated Support', description: 'Your success is our priority from day one' },
]

const services = [
    {
        icon: Brain,
        title: 'AI Development',
        description: 'Custom LLM integration, RAG pipelines, and agentic workflows powered by GPT-4, Claude, and open-source models.',
        href: '/services/ai-development'
    },
    {
        icon: Globe,
        title: 'Web Development',
        description: 'Scalable web applications built with Next.js, React, and modern backend technologies.',
        href: '/services/web'
    },
    {
        icon: Smartphone,
        title: 'Mobile Development',
        description: 'Native iOS/Android and cross-platform apps using React Native, Swift, and Kotlin.',
        href: '/services/mobile'
    },
    {
        icon: Palette,
        title: 'UI/UX Design',
        description: 'User-centered design, design systems, and high-fidelity prototypes that convert.',
        href: '/services/ui-ux'
    },
    {
        icon: Target,
        title: 'Product Strategy',
        description: 'Market research, roadmapping, and go-to-market strategy to position your product for success.',
        href: '/services/product-strategy'
    },
    {
        icon: Rocket,
        title: 'MVP Development',
        description: 'Rapid 48-hour prototyping and MVP builds to validate your ideas and secure funding.',
        href: '/services/mvp'
    },
]

const serviceOptions = [
    'Web Development',
    'Mobile App Development',
    'AI/ML Solutions',
    'Cloud Services',
    'UI/UX Design',
    'Consulting',
    'Other'
]

const budgetOptions = [
    'Under $10K',
    '$10K - $25K',
    '$25K - $50K',
    '$50K - $100K',
    '$100K+'
]

export default function ContactPageClient() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        service: '',
        budget: '',
        message: '',
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        // Simulate submission
        await new Promise(resolve => setTimeout(resolve, 1000))
        setIsSuccess(true)
        setIsSubmitting(false)
    }

    return (
        <div className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.container}>
                    <div className={styles.heroGrid}>
                        <motion.div
                            className={styles.heroContent}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <span className={styles.badge}>Get In Touch</span>
                            <h1 className={styles.title}>
                                Let's Start a{' '}
                                <span className={styles.gradient}>Conversation</span>
                            </h1>
                            <p className={styles.description}>
                                Have a project in mind? We'd love to hear about it. Reach out
                                and let's explore how we can bring your vision to life.
                            </p>

                            <div className={styles.heroBadges}>
                                <div className={styles.heroBadge}>
                                    <CheckCircle size={18} />
                                    24hr Response
                                </div>
                                <div className={styles.heroBadge}>
                                    <CheckCircle size={18} />
                                    Global Reach
                                </div>
                                <div className={styles.heroBadge}>
                                    <CheckCircle size={18} />
                                    15+ Experts
                                </div>
                            </div>
                        </motion.div>


                        <motion.div
                            className={styles.heroVisual}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            <div className={styles.heroImageCard}>
                                <Image
                                    src="/images/about/hero-team.png"
                                    alt="Bluquoise team ready to help"
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                                <div className={styles.heroImageOverlay} />
                                <div className={styles.heroImageContent}>
                                    <div className={styles.onlineBadge}>
                                        <div className={styles.onlineIndicator} />
                                        <span>We're online — reach out anytime</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className={styles.contactSection}>
                <div className={styles.container}>
                    <div className={styles.contactGrid}>
                        {/* Left Column - Info & Scheduling */}
                        <motion.div
                            className={styles.infoColumn}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            {/* Contact Cards */}
                            <div className={styles.contactCards}>
                                {contactInfo.map((item) => (
                                    <a key={item.label} href={item.href} className={styles.contactCard}>
                                        <div className={styles.cardIcon}>
                                            <item.icon size={24} />
                                        </div>
                                        <div>
                                            <span className={styles.cardLabel}>{item.label}</span>
                                            <span className={styles.cardValue}>{item.value}</span>
                                        </div>
                                    </a>
                                ))}
                            </div>

                            {/* Consultation Card */}
                            <div className={styles.consultationCard}>
                                <div className={styles.consultIcon}>
                                    <Calendar size={28} />
                                </div>
                                <h3>Book a Free Consultation</h3>
                                <p>Schedule a 30-minute call with our team to discuss your project requirements.</p>
                                <a
                                    href="https://calendly.com/bluquoise-support/30min"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={styles.consultBtn}
                                >
                                    Schedule Meeting <ArrowRight size={18} />
                                </a>
                            </div>
                        </motion.div>

                        {/* Right Column - Form */}
                        <motion.div
                            className={styles.formColumn}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <div className={styles.formCard}>
                                <h2>Send Us a Message</h2>

                                {isSuccess ? (
                                    <div className={styles.successMessage}>
                                        <CheckCircle size={48} className={styles.successIcon} />
                                        <h3>Message Sent!</h3>
                                        <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className={styles.form}>
                                        <div className={styles.formRow}>
                                            <div className={styles.formField}>
                                                <label htmlFor="name">Full Name *</label>
                                                <input
                                                    type="text"
                                                    id="name"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    placeholder="John Doe"
                                                    required
                                                />
                                            </div>
                                            <div className={styles.formField}>
                                                <label htmlFor="email">Email *</label>
                                                <input
                                                    type="email"
                                                    id="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    placeholder="john@company.com"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className={styles.formField}>
                                            <label htmlFor="subject">Subject</label>
                                            <input
                                                type="text"
                                                id="subject"
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                placeholder="Project inquiry"
                                            />
                                        </div>

                                        <div className={styles.formRow}>
                                            <div className={styles.formField}>
                                                <label htmlFor="service">Service Interested In</label>
                                                <select
                                                    id="service"
                                                    name="service"
                                                    value={formData.service}
                                                    onChange={handleChange}
                                                >
                                                    <option value="">Select a service</option>
                                                    {serviceOptions.map((opt) => (
                                                        <option key={opt} value={opt}>{opt}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className={styles.formField}>
                                                <label htmlFor="budget">Budget Range</label>
                                                <select
                                                    id="budget"
                                                    name="budget"
                                                    value={formData.budget}
                                                    onChange={handleChange}
                                                >
                                                    <option value="">Select budget</option>
                                                    {budgetOptions.map((opt) => (
                                                        <option key={opt} value={opt}>{opt}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>

                                        <div className={styles.formField}>
                                            <label htmlFor="message">Message *</label>
                                            <textarea
                                                id="message"
                                                name="message"
                                                value={formData.message}
                                                onChange={handleChange}
                                                placeholder="Tell us about your project..."
                                                rows={5}
                                                required
                                            />
                                        </div>

                                        <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
                                            {isSubmitting ? 'Sending...' : 'Send Message'}
                                            <ArrowRight size={18} />
                                        </button>
                                    </form>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us - Modern Dark Section */}
            <section className={styles.whySection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.whyContent}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className={styles.whyBadge}>Why Choose Bluquoise</span>
                        <h2 className={styles.whyTitle}>
                            Turning Ideas Into <span className={styles.gradientText}>Digital Reality</span>
                        </h2>
                        <p className={styles.whyDescription}>
                            We don't just build products — we craft experiences that drive growth and delight users.
                        </p>
                    </motion.div>

                    <div className={styles.whyGrid}>
                        <motion.div
                            className={styles.whyCard}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                        >
                            <div className={styles.whyCardIcon}>⚡</div>
                            <h3>Rapid Delivery</h3>
                            <p>From concept to launch in weeks, not months. Agile processes that keep pace with your vision.</p>
                            <div className={styles.whyCardStat}>
                                <span className={styles.statNum}>2x</span>
                                <span className={styles.statLabel}>Faster than industry avg</span>
                            </div>
                        </motion.div>

                        <motion.div
                            className={styles.whyCard}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <div className={styles.whyCardIcon}>🎯</div>
                            <h3>Expert Team</h3>
                            <p>Senior engineers and designers from top tech companies, fully dedicated to your success.</p>
                            <div className={styles.whyCardStat}>
                                <span className={styles.statNum}>15+</span>
                                <span className={styles.statLabel}>Expert engineers</span>
                            </div>
                        </motion.div>

                        <motion.div
                            className={styles.whyCard}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                        >
                            <div className={styles.whyCardIcon}>🤝</div>
                            <h3>True Partnership</h3>
                            <p>Transparent communication, dedicated project managers, and 24hr response guarantee.</p>
                            <div className={styles.whyCardStat}>
                                <span className={styles.statNum}>98%</span>
                                <span className={styles.statLabel}>Client satisfaction</span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* How Can We Help */}
            <section className={styles.helpSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionBadge}>Our Expertise</span>
                        <h2 className={styles.sectionTitle}>How Can We Help?</h2>
                        <p className={styles.sectionSubtitle}>
                            Explore our services and find the perfect solution for your business needs.
                        </p>
                    </div>
                    <div className={styles.helpGrid}>
                        {services.map((service, i) => (
                            <Link
                                key={service.title}
                                href={service.href}
                                className={styles.helpCardLink}
                            >
                                <motion.div
                                    className={styles.helpCard}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <div className={styles.helpCardIcon}>
                                        <service.icon size={24} />
                                    </div>
                                    <div className={styles.helpCardContent}>
                                        <h3>{service.title}</h3>
                                        <p>{service.description}</p>
                                    </div>
                                    <ArrowRight size={20} className={styles.helpArrow} />
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
