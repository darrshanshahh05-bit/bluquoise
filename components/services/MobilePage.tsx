'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import {
    Smartphone, Zap, Shield, Cloud, ArrowRight, Check,
    ChevronDown, Layers, RefreshCw, Bell, Globe,
    ShoppingCart, Package, Watch, Headphones, Briefcase, Camera, CreditCard
} from 'lucide-react'
import styles from './ServiceDetailPage.module.css'
import CaseStudyCard from '@/components/case-studies/CaseStudyCard'
import { getCaseStudiesByService } from '@/data/caseStudiesData'
import TechStackGrid from '@/components/shared/TechStackGrid'
import { blogPosts } from '@/data/blogsData'
import { Calendar, Clock } from 'lucide-react'

const benefits = [
    {
        icon: Smartphone,
        title: 'Native Performance',
        description: 'High-performance apps built with React Native for smooth 60fps animations.',
    },
    {
        icon: Zap,
        title: 'Fast Iteration',
        description: 'Cross-platform development allows for faster development and easier maintenance.',
    },
    {
        icon: Shield,
        title: 'Platform Native',
        description: 'Full access to device features like camera, GPS, and push notifications.',
    },
    {
        icon: Cloud,
        title: 'Easy Deployment',
        description: 'Automated CI/CD pipelines for seamless App Store and Play Store releases.',
    },
]

const features = [
    {
        title: 'Cross-Platform Development',
        description: 'We build high-quality mobile applications for both iOS and Android using a single codebase. This approach reduces development time and costs without compromising on performance or user experience.',
        points: [
            'React Native & Expo development',
            'Native module integration',
            'Shared business logic',
            'Platform-specific optimizations',
        ],
    },
    {
        title: 'User Experience & Interface',
        description: 'Our designs follow platform-specific guidelines (Human Interface Guidelines for iOS and Material Design for Android) while maintaining a consistent brand identity across all devices.',
        points: [
            'Intuitive navigation patterns',
            'Smooth gesture-based interactions',
            'Dark mode support',
            'Accessibility compliance',
        ],
    },
    {
        title: 'Hardware & API Integration',
        description: 'We leverage the full potential of mobile devices by integrating with hardware features and third-party APIs to create powerful, feature-rich applications.',
        points: [
            'Camera & biometric auth',
            'GPS & location services',
            'Local storage & SQLite',
            'Push notification systems',
        ],
    },
]

const processSteps = [
    {
        number: '01',
        title: 'Strategy & Wireframing',
        description: 'Define mobile-specific user journeys and architecture.',
    },
    {
        number: '02',
        title: 'UI Design & Prototyping',
        description: 'Create high-fidelity designs and interactive prototypes.',
    },
    {
        number: '03',
        title: 'Agile Development',
        description: 'Iterative building with regular testing on real devices.',
    },
    {
        number: '04',
        title: 'Store Launch & Support',
        description: 'Manage app store submissions and ongoing maintenance.',
    },
]

const techStack = [
    'React Native', 'Expo', 'TypeScript', 'Redux', 'Zustand', 'React Query',
    'Node.js', 'Firebase', 'Supabase', 'App Store Connect', 'Google Play Console',
    'Codepush', 'Fastlane', 'Bitrise', 'Sentry', 'Mixpanel',
]

const faqs = [
    {
        question: 'Should I build for iOS or Android first?',
        answer: 'With our cross-platform approach using React Native, we can build for both simultaneously. This saves time and ensures a consistent experience for all users.',
    },
    {
        question: 'What is the advantage of React Native?',
        answer: 'React Native allows for native-like performance with the development speed of web technologies. It is used by major companies like Facebook, Instagram, and Shopify.',
    },
    {
        question: 'How do you handle app store submissions?',
        answer: 'We handle the entire process, from preparing assets and metadata to managing the review process with Apple and Google. We also set up automated deployment pipelines.',
    },
    {
        question: 'Can you integrate with device hardware?',
        answer: 'Absolutely. We have extensive experience integrating cameras, GPS, Bluetooth, biometrics (FaceID/TouchID), and other native device capabilities.',
    },
]

function MobileEcommerceIOSProto() {
    const [screen, setScreen] = useState(0)

    useEffect(() => {
        const timer = setInterval(() => {
            setScreen((prev) => (prev + 1) % 3)
        }, 4000)
        return () => clearInterval(timer)
    }, [])

    return (
        <div className={styles.iphoneFrame}>
            <div className={styles.iphoneScreen}>
                <div className={styles.iosScreen}>
                    <div className={styles.iosStatus}>
                        <span>9:41</span>
                        <div className={styles.iosIcons} />
                    </div>
                    <AnimatePresence mode="wait">
                        {screen === 0 && (
                            <motion.div
                                key="list"
                                className={styles.ecomApp}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <div className={styles.ecomHeader}>
                                    <span>Store</span>
                                    <div className={styles.ecomCart}><ShoppingCart size={16} /> <span>3</span></div>
                                </div>
                                <div className={styles.ecomProducts}>
                                    {[
                                        { i: <Package size={24} />, n: 'Sneakers', p: '$129' },
                                        { i: <Watch size={24} />, n: 'Watch', p: '$299' },
                                        { i: <Headphones size={24} />, n: 'Audio', p: '$199' },
                                        { i: <Briefcase size={24} />, n: 'Bag', p: '$89' }
                                    ].map((p, idx) => (
                                        <div key={idx} className={styles.ecomProduct}>
                                            <div className={styles.ecomProductImg}>{p.i}</div>
                                            <span>{p.n}</span>
                                            <strong>{p.p}</strong>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                        {screen === 1 && (
                            <motion.div
                                key="detail"
                                className={styles.ecomApp}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <div className={styles.ecomHeader}>
                                    <span>← Detail</span>
                                </div>
                                <div className={styles.ecomDetail}>
                                    <div className={styles.ecomDetailImg}><Package size={80} /></div>
                                    <h3>Premium Sneakers</h3>
                                    <p>High-quality materials with modern design.</p>
                                    <div className={styles.ecomBuyBtn}>Add to Cart</div>
                                </div>
                            </motion.div>
                        )}
                        {screen === 2 && (
                            <motion.div
                                key="success"
                                className={styles.ecomApp}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <div className={styles.ecomSuccess}>
                                    <div className={styles.successIcon}><Check size={40} color="var(--primary)" /></div>
                                    <strong>Order Placed!</strong>
                                    <span>Your sneakers are on the way.</span>
                                    <div className={styles.ecomBuyBtn} style={{ marginTop: '20px' }}>Track Order</div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                    <div className={styles.iosNav}>
                        <div className={styles.iosNavDot} />
                        <div className={styles.iosNavDot} />
                        <div className={styles.iosNavDot} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default function MobilePage() {
    const [openFaq, setOpenFaq] = useState<number | null>(null)
    const caseStudies = getCaseStudiesByService('mobile')

    return (
        <div className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.container}>
                    <div className={styles.heroGrid}>
                        <motion.div
                            className={styles.heroContent}
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <span className={styles.badge}>
                                <Smartphone size={16} /> Mobile Development
                            </span>
                            <h1 className={styles.heroTitle}>
                                Mobile Apps That <span className={styles.gradient}>Users Love</span>
                            </h1>
                            <p className={styles.heroDescription}>
                                We build high-performance, native mobile applications for iOS and Android
                                using a single codebase. Delivering seamless experiences across all devices.
                            </p>
                            <div className={styles.heroCtas}>
                                <Link href="/contact/" className={styles.primaryBtn}>
                                    Build Your App <ArrowRight size={18} />
                                </Link>
                                <Link href="#case-studies" className={styles.secondaryBtn}>
                                    View Case Studies
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div
                            className={styles.heroVisual}
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            style={{ background: 'linear-gradient(180deg, var(--bg-light) 0%, var(--bg-white) 100%)' }}
                        >
                            <img
                                src="/images/mobile-hero.jpg"
                                alt="Mobile app development showcase"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'contain',
                                    borderRadius: 'var(--radius-2xl)'
                                }}
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section id="benefits" className={styles.benefitsSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.sectionHeader}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className={styles.sectionLabel}>Why Mobile First</span>
                        <h2 className={styles.sectionTitle}>Built for the Modern User</h2>
                        <p className={styles.sectionDescription}>
                            Reach your customers wherever they are with a powerful,
                            intuitive mobile experience.
                        </p>
                    </motion.div>

                    <div className={styles.benefitsGrid}>
                        {benefits.map((benefit, i) => (
                            <motion.div
                                key={benefit.title}
                                className={styles.benefitCard}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className={styles.benefitIcon}>
                                    <benefit.icon size={28} />
                                </div>
                                <h3>{benefit.title}</h3>
                                <p>{benefit.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Case Studies Section */}
            <section id="case-studies" className={styles.caseStudiesSection}>
                <div className={styles.container}>
                    <div className={styles.caseStudiesHeader}>
                        <div>
                            <span className={styles.sectionLabel}>Success Stories</span>
                            <h2>Mobile Development Case Studies</h2>
                        </div>
                        <Link href="/case-studies/?service=mobile" className={styles.viewAllLink}>
                            View All <ArrowRight size={16} />
                        </Link>
                    </div>

                    <div className={styles.caseStudiesGrid}>
                        {caseStudies.slice(0, 4).map((cs, i) => (
                            <CaseStudyCard key={cs.slug} caseStudy={cs} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className={styles.featuresSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.sectionHeader}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className={styles.sectionLabel}>Capabilities</span>
                        <h2 className={styles.sectionTitle}>What We Build</h2>
                    </motion.div>

                    {features.map((feature, i) => (
                        <motion.div
                            key={feature.title}
                            className={styles.featureBlock}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className={styles.featureContent}>
                                <div>
                                    <h3>
                                        {i === 0 && <Layers size={24} />}
                                        {i === 1 && <Smartphone size={24} />}
                                        {i === 2 && <RefreshCw size={24} />}
                                        {feature.title}
                                    </h3>
                                    <p>{feature.description}</p>
                                </div>
                                <ul className={styles.featureList}>
                                    {feature.points.map((point) => (
                                        <li key={point}>
                                            <Check size={16} /> {point}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Process Section */}
            <section className={styles.processSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.sectionHeader}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className={styles.sectionTitle}>Our Mobile Process</h2>
                        <p className={styles.sectionDescription}>
                            A streamlined approach to mobile app development and launch
                        </p>
                    </motion.div>

                    <div className={styles.processGrid}>
                        {processSteps.map((step, i) => (
                            <motion.div
                                key={step.number}
                                className={styles.processStep}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className={styles.stepNumber}>{step.number}</div>
                                <h3>{step.title}</h3>
                                <p>{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Tech Stack Section */}
            <section className={styles.techSection}>
                <div className={styles.container}>
                    <TechStackGrid
                        technologies={techStack}
                        title="Our Mobile Stack"
                    />
                </div>
            </section>

            {/* FAQ Section */}
            <section className={styles.faqSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.sectionHeader}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className={styles.sectionLabel}>FAQ</span>
                        <h2 className={styles.sectionTitle}>Common Questions</h2>
                    </motion.div>

                    <div className={styles.faqList}>
                        {faqs.map((faq, i) => (
                            <motion.div
                                key={i}
                                className={styles.faqItem}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <button
                                    className={`${styles.faqQuestion} ${openFaq === i ? styles.open : ''}`}
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                >
                                    {faq.question}
                                    <ChevronDown size={20} />
                                </button>
                                <AnimatePresence>
                                    {openFaq === i && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <p className={styles.faqAnswer}>{faq.answer}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Latest Insights Section */}
            <section className={styles.insightsSection}>
                <div className={styles.container}>
                    <div className={styles.insightsHeader}>
                        <div>
                            <span className={styles.sectionLabel}>Insights</span>
                            <h2 className={styles.sectionTitle}>Latest from our Blog</h2>
                        </div>
                        <Link href="/blogs/" className={styles.viewAllLink}>
                            View All <ArrowRight size={16} />
                        </Link>
                    </div>

                    <div className={styles.insightsGrid}>
                        {blogPosts
                            .filter(post => post.category === 'Management' || post.category === 'Design')
                            .slice(0, 3)
                            .map((post, i) => (
                                <motion.div
                                    key={post.slug}
                                    className={styles.insightCard}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <div className={styles.insightImageWrapper}>
                                        <img src={post.image} alt={post.title} className={styles.insightImage} />
                                    </div>
                                    <div className={styles.insightContent}>
                                        <span className={styles.insightCategory}>{post.category}</span>
                                        <h3 className={styles.insightTitle}>
                                            <Link href={`/blogs/${post.slug}/`}>{post.title}</Link>
                                        </h3>
                                        <div className={styles.insightMeta}>
                                            <span><Calendar size={14} /> {post.date}</span>
                                            <span><Clock size={14} /> {post.readTime}</span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className={styles.ctaSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.ctaContent}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2>Ready to Build Your Mobile App?</h2>
                        <p>
                            Let's discuss your project and create a powerful mobile experience for your users.
                        </p>
                        <Link href="/contact/" className={styles.ctaBtn}>
                            Start Your Project <ArrowRight size={18} />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
