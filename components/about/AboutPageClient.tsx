'use client'

import { motion, useInView } from 'framer-motion'
import { Target, Eye, Star, Shield, Sparkles, Users, CheckCircle, ArrowRight, Linkedin, Twitter, Zap, Globe, Award, TrendingUp, DollarSign, Quote } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import styles from './AboutPage.module.css'
import IndustriesGrid from '@/components/sections/IndustriesGrid'

// Animated counter component
function CountUp({ end, duration = 2, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
    const [count, setCount] = useState(0)
    const ref = useRef<HTMLSpanElement>(null)
    const isInView = useInView(ref, { once: true })

    useEffect(() => {
        if (!isInView) return

        let startTime: number
        let animationFrame: number

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp
            const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)

            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4)
            setCount(Math.floor(easeOutQuart * end))

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate)
            }
        }

        animationFrame = requestAnimationFrame(animate)
        return () => cancelAnimationFrame(animationFrame)
    }, [end, duration, isInView])

    return <span ref={ref}>{count}{suffix}</span>
}

const values = [
    {
        icon: Star,
        title: 'Excellence',
        description: 'We pursue excellence in everything we do, from code quality to client communication.',
        color: '#2DD4BF'
    },
    {
        icon: Shield,
        title: 'Integrity',
        description: 'We build trust through transparency, honesty, and delivering on our commitments.',
        color: '#60A5FA'
    },
    {
        icon: Sparkles,
        title: 'Innovation',
        description: 'We embrace cutting-edge technologies to solve complex challenges creatively.',
        color: '#A78BFA'
    },
    {
        icon: Users,
        title: 'Collaboration',
        description: 'We work as one team with our clients, treating their success as our own.',
        color: '#F472B6'
    },
]

const differentiators = [
    {
        icon: Star,
        title: 'Top 5% Global Talent',
        description: 'Our rigorous hiring process ensures only exceptional engineers join our team. Every developer undergoes technical assessments, culture fit interviews, and probationary projects.',
        stat: '2000+',
        statLabel: 'Applicants screened'
    },
    {
        icon: Sparkles,
        title: 'AI-Powered Development',
        description: 'We leverage GPT-4, custom ML models, and intelligent automation to accelerate delivery by 3x while maintaining enterprise-grade quality standards.',
        stat: '3x',
        statLabel: 'Faster delivery'
    },
    {
        icon: Zap,
        title: '48-Hour Prototyping',
        description: 'See your idea come to life in just 48 hours. Our rapid prototyping approach lets you validate concepts before committing to full development.',
        stat: '48hr',
        statLabel: 'To first prototype'
    },
    {
        icon: Shield,
        title: 'Enterprise Security',
        description: 'SOC 2 compliant processes, encrypted communications, and strict access controls. Your data and IP are protected by industry-leading security practices.',
        stat: '100%',
        statLabel: 'Compliance rate'
    },
    {
        icon: Globe,
        title: 'Global 24/7 Coverage',
        description: 'With teams across 4 time zones, we provide round-the-clock support and development. Your project never sleeps, and neither does our support.',
        stat: '24/7',
        statLabel: 'Availability'
    },
    {
        icon: Award,
        title: '100% Success Rate',
        description: 'Every project delivered on time and within budget. Our proven methodology and transparent communication ensure predictable, successful outcomes.',
        stat: '200+',
        statLabel: 'Projects delivered'
    },
    {
        icon: TrendingUp,
        title: 'Post-Launch Growth',
        description: 'We don\'t just build and walk away. Our ongoing partnership includes performance monitoring, optimization, and feature enhancements to drive continuous growth.',
        stat: '40%',
        statLabel: 'Avg. growth increase'
    },
    {
        icon: DollarSign,
        title: 'Transparent Pricing',
        description: 'No hidden fees, no scope creep surprises. Clear milestones, fixed-price options, and detailed progress reports keep you in control of your investment.',
        stat: '$0',
        statLabel: 'Hidden fees'
    },
]

const testimonials = [
    {
        quote: 'Bluquoise transformed our legacy system into a modern, scalable platform. Their AI expertise helped us achieve 60% cost reduction in customer support.',
        author: 'Jennifer Walsh',
        role: 'CTO, FinanceFlow',
        company: 'FinanceFlow',
        avatar: 'JW'
    },
    {
        quote: 'The team delivered our MVP in just 6 weeks. Their rapid prototyping approach helped us secure our Series A funding with a working product.',
        author: 'Michael Torres',
        role: 'Founder & CEO',
        company: 'HealthSync',
        avatar: 'MT'
    },
    {
        quote: 'Outstanding technical expertise combined with genuine partnership. They feel like an extension of our own team rather than an external vendor.',
        author: 'Sarah Patel',
        role: 'VP of Product',
        company: 'RetailGenius',
        avatar: 'SP'
    },
]

const achievements = [
    { value: '50+', label: 'Projects Delivered', description: 'Across 5+ industries' },
    { value: '10+', label: 'Happy Clients', description: 'And growing' },
    { value: '100%', label: 'On-Time Delivery', description: 'Every project' },
    { value: '98%', label: 'Client Retention', description: 'Year over year' },
]

const teamMembers = [
    { name: 'Bhumika Patel', role: 'CTO & Founder', initials: 'BP', image: '/images/team/bhumi-patel.png' },
    { name: 'Jinal Shah', role: 'CEO & Founder', initials: 'JS', image: '/images/team/jinal-shah.png' },
]

const culturePillars = [
    { icon: '🚀', title: 'Innovation', description: 'Pushing boundaries daily' },
    { icon: '🌍', title: 'Diversity', description: 'Global perspectives' },
    { icon: '📈', title: 'Growth', description: 'Continuous learning' },
    { icon: '🤝', title: 'Teamwork', description: 'Stronger together' },
]

export default function AboutPageClient() {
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
                            <span className={styles.badge}>About Bluquoise</span>
                            <h1 className={styles.title}>
                                Engineering Tomorrow's{' '}
                                <span className={styles.gradient}>Digital Excellence</span>
                            </h1>
                            <p className={styles.description}>
                                Transform your vision into reality with AI-powered solutions
                                delivered in 48 Hours. We combine cutting-edge technology with
                                decade-long expertise to build products that scale.
                            </p>

                            <div className={styles.trustRow}>
                                <div className={styles.trustBadge}>
                                    <div className={styles.avatarStack}>
                                        <span className={styles.avatar}>AC</span>
                                        <span className={styles.avatar}>SM</span>
                                        <span className={styles.avatar}>MJ</span>
                                        <span className={styles.avatar}>+</span>
                                    </div>
                                    <span>Trusted by <strong>15+</strong> Companies</span>
                                </div>
                                <div className={styles.metricCard}>
                                    <span className={styles.metricValue}>15+</span>
                                    <span className={styles.metricLabel}>Expert Engineers</span>
                                </div>
                            </div>
                        </motion.div>


                        <motion.div
                            className={styles.heroVisual}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            <div className={styles.statsShowcase}>
                                <div className={styles.statsGradient}></div>
                                <div className={styles.statsGrid}>
                                    <motion.div
                                        className={styles.statCard}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3 }}
                                    >
                                        <span className={styles.statValue}><CountUp end={2} suffix="+" /></span>
                                        <span className={styles.statLabel}>Years of Excellence</span>
                                    </motion.div>
                                    <motion.div
                                        className={styles.statCard}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.4 }}
                                    >
                                        <span className={styles.statValue}><CountUp end={50} suffix="+" /></span>
                                        <span className={styles.statLabel}>Projects Delivered</span>
                                    </motion.div>
                                    <motion.div
                                        className={styles.statCard}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.5 }}
                                    >
                                        <span className={styles.statValue}><CountUp end={15} suffix="+" /></span>
                                        <span className={styles.statLabel}>Expert Engineers</span>
                                    </motion.div>
                                    <motion.div
                                        className={styles.statCard}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.6 }}
                                    >
                                        <span className={styles.statValue}><CountUp end={5} suffix="+" /></span>
                                        <span className={styles.statLabel}>Countries Served</span>
                                    </motion.div>
                                </div>
                                <div className={styles.statsFooter}>
                                    <div className={styles.statsIcon}>🏆</div>
                                    <span>Trusted by Fortune 500 companies</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className={styles.missionVision}>
                <div className={styles.container}>
                    <div className={styles.mvGrid}>
                        <motion.div
                            className={`${styles.mvCard} ${styles.missionCard}`}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className={styles.mvIcon}>
                                <Target size={28} />
                            </div>
                            <h3>Our Mission</h3>
                            <p>
                                To empower businesses worldwide with transformative technology solutions
                                that drive growth, efficiency, and innovation. We make complex technology
                                accessible and actionable for organizations of all sizes.
                            </p>
                        </motion.div>

                        <motion.div
                            className={`${styles.mvCard} ${styles.visionCard}`}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className={styles.mvIconLight}>
                                <Eye size={28} />
                            </div>
                            <h3>Our Vision</h3>
                            <p>
                                To become the most trusted technology partner globally, known for
                                delivering exceptional results that exceed expectations. We envision
                                a future where every business thrives through digital transformation.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className={styles.values}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionBadge}>Our Values</span>
                        <h2 className={styles.sectionTitle}>The Principles That Guide Us</h2>
                    </div>
                    <div className={styles.valuesGrid}>
                        {values.map((value, i) => (
                            <motion.div
                                key={value.title}
                                className={styles.valueCard}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className={styles.valueIcon} style={{ background: `${value.color}20`, color: value.color }}>
                                    <value.icon size={24} />
                                </div>
                                <h3>{value.title}</h3>
                                <p>{value.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Industries We Serve */}
            <IndustriesGrid
                title="Industries We Serve"
                subtitle="We bring deep domain expertise across diverse industries, helping businesses leverage technology for competitive advantage."
            />

            {/* What Sets Us Apart */}
            <section className={styles.differentiators}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.sectionHeader}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className={styles.sectionBadge}>Why Choose Us</span>
                        <h2 className={styles.sectionTitle}>What Sets Us Apart</h2>
                    </motion.div>

                    <motion.div
                        className={styles.diffPills}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className={`${styles.diffPill} ${styles.diffPillTeal}`}>
                            <Star size={18} />
                            <span><strong>2000+</strong> Applicants Screened</span>
                        </div>
                        <div className={`${styles.diffPill} ${styles.diffPillPurple}`}>
                            <Sparkles size={18} />
                            <span><strong>3x</strong> Faster Delivery</span>
                        </div>
                        <div className={`${styles.diffPill} ${styles.diffPillOrange}`}>
                            <Zap size={18} />
                            <span><strong>48hr</strong> Prototyping</span>
                        </div>
                        <div className={`${styles.diffPill} ${styles.diffPillBlue}`}>
                            <Shield size={18} />
                            <span><strong>100%</strong> Compliance</span>
                        </div>
                        <div className={`${styles.diffPill} ${styles.diffPillGreen}`}>
                            <Globe size={18} />
                            <span><strong>24/7</strong> Support</span>
                        </div>
                        <div className={`${styles.diffPill} ${styles.diffPillPink}`}>
                            <Award size={18} />
                            <span><strong>50+</strong> Projects</span>
                        </div>
                    </motion.div>

                    <motion.div
                        className={styles.diffCta}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <Link href="/contact/" className={styles.ctaBtn}>
                            Start Your Project <ArrowRight size={18} />
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Achievements */}
            <section className={styles.achievements}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.sectionHeader}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className={styles.sectionBadge}>Our Impact</span>
                        <h2 className={styles.sectionTitle}>Results That Speak for Themselves</h2>
                    </motion.div>

                    <div className={styles.achievementsGrid}>
                        {achievements.map((item, i) => (
                            <motion.div
                                key={item.label}
                                className={styles.achievementCard}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <span className={styles.achievementValue}>{item.value}</span>
                                <span className={styles.achievementLabel}>{item.label}</span>
                                <span className={styles.achievementDesc}>{item.description}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className={styles.testimonials}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.sectionHeader}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className={styles.sectionBadge}>Client Stories</span>
                        <h2 className={styles.sectionTitle}>Trusted by Industry Leaders</h2>
                    </motion.div>

                    <div className={styles.testimonialsGrid}>
                        {testimonials.map((item, i) => (
                            <motion.div
                                key={item.author}
                                className={styles.testimonialCard}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Quote size={32} className={styles.quoteIcon} />
                                <p className={styles.testimonialQuote}>{item.quote}</p>
                                <div className={styles.testimonialAuthor}>
                                    <div className={styles.testimonialAvatar}>{item.avatar}</div>
                                    <div>
                                        <span className={styles.authorName}>{item.author}</span>
                                        <span className={styles.authorRole}>{item.role}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className={styles.team}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionBadge}>Leadership</span>
                        <h2 className={styles.sectionTitle}>Meet the Minds Behind Bluquoise</h2>
                    </div>
                    <div className={styles.teamGrid}>
                        {teamMembers.map((member, i) => (
                            <motion.div
                                key={member.name}
                                className={styles.teamCard}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className={styles.teamPhoto}>
                                    <Image
                                        src={member.image}
                                        alt={`${member.name} - ${member.role} at Bluquoise Solutions`}
                                        fill
                                        style={{ objectFit: 'cover', objectPosition: 'top' }}
                                    />
                                </div>
                                <h3 className={styles.teamName}>{member.name}</h3>
                                <p className={styles.teamRole}>{member.role}</p>
                                <div className={styles.teamSocial}>
                                    <a href="#" aria-label="LinkedIn"><Linkedin size={18} /></a>
                                    <a href="#" aria-label="Twitter"><Twitter size={18} /></a>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Culture */}
            <section className={styles.culture}>
                <div className={styles.container}>
                    <div className={styles.sectionHeaderLight}>
                        <span className={styles.sectionBadgeLight}>Our Culture</span>
                        <h2 className={styles.sectionTitleLight}>Where Innovation Meets Passion</h2>
                    </div>
                    <div className={styles.cultureGrid}>
                        {culturePillars.map((pillar, i) => (
                            <motion.div
                                key={pillar.title}
                                className={styles.cultureCard}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <span className={styles.cultureEmoji}>{pillar.icon}</span>
                                <h3>{pillar.title}</h3>
                                <p>{pillar.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.cta}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.ctaContent}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2>Ready to Transform Your <span className={styles.gradient}>Business</span>?</h2>
                        <p>Let's discuss how our team can help you achieve your digital goals.</p>
                        <div className={styles.ctaButtons}>
                            <Link href="/contact/" className={styles.primaryBtn}>
                                Get Started <ArrowRight size={18} />
                            </Link>
                            <Link href="/expertise/" className={styles.secondaryBtn}>
                                Our Expertise
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
