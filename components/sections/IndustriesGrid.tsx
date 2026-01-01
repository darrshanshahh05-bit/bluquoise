'use client'

import { motion } from 'framer-motion'
import {
    Heart, Bitcoin, ShoppingCart, GraduationCap, Home, Truck,
    Plane, Cloud, Building2, Shield, Package, Settings, Users
} from 'lucide-react'
import styles from './IndustriesGrid.module.css'

const industries = [
    { name: 'Healthcare', icon: Heart, color: '#FF6B6B' },
    { name: 'FinTech', icon: Bitcoin, color: '#4ECDC4' },
    { name: 'E-Commerce', icon: ShoppingCart, color: '#F59E0B' },
    { name: 'Education', icon: GraduationCap, color: '#10B981' },
    { name: 'Real Estate', icon: Home, color: '#34D399' },
    { name: 'Logistics', icon: Truck, color: '#A855F7' },
    { name: 'Travel', icon: Plane, color: '#3B82F6' },
    { name: 'SaaS', icon: Cloud, color: '#1ED1AD' },
    { name: 'Banking', icon: Building2, color: '#6C5CE7' },
    { name: 'Insurance', icon: Shield, color: '#EC4899' },
    { name: 'CPG', icon: Package, color: '#D97706' },
    { name: 'HRMS', icon: Users, color: '#F472B6' },
]

interface IndustriesGridProps {
    title?: string
    subtitle?: string
    showHeader?: boolean
}

export default function IndustriesGrid({
    title = "Industries We Serve",
    subtitle = "We bring deep domain expertise across diverse industries, helping businesses leverage technology for competitive advantage.",
    showHeader = true
}: IndustriesGridProps) {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                {showHeader && (
                    <motion.div
                        className={styles.header}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className={styles.label}>Industries</span>
                        <h2 className={styles.title}>{title}</h2>
                        <p className={styles.subtitle}>{subtitle}</p>
                    </motion.div>
                )}

                <div className={styles.grid}>
                    {industries.map((industry, i) => (
                        <motion.div
                            key={industry.name}
                            className={styles.card}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05 }}
                            whileHover={{ y: -5 }}
                        >
                            <div
                                className={styles.iconWrapper}
                                style={{ backgroundColor: `${industry.color}20` }}
                            >
                                <industry.icon
                                    size={36}
                                    style={{ color: industry.color }}
                                />
                            </div>
                            <span className={styles.name}>{industry.name}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
