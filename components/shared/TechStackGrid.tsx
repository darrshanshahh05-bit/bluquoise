'use client'

import { motion } from 'framer-motion'
import { Code2, Database, Cloud, Wrench, Lightbulb } from 'lucide-react'
import styles from './TechStackGrid.module.css'
import { getTechConfig, type TechConfig } from '@/data/techStackConfig'

interface TechStackGridProps {
    technologies: string[];
    title?: string;
    subtitle?: string;
}

// Get category icon based on tech category
const getCategoryIcon = (category: TechConfig['category']) => {
    switch (category) {
        case 'language':
        case 'framework':
            return Code2;
        case 'database':
            return Database;
        case 'cloud':
            return Cloud;
        case 'methodology':
            return Lightbulb;
        case 'tool':
        default:
            return Wrench;
    }
};

export default function TechStackGrid({
    technologies,
    title = "Our Tech Stack",
    subtitle
}: TechStackGridProps) {
    return (
        <div className={styles.techStackWrapper}>
            {title && (
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <span className={styles.label}>Technologies</span>
                    <h2 className={styles.title}>{title}</h2>
                    {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
                </motion.div>
            )}

            <motion.div
                className={styles.grid}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                {technologies.map((tech, i) => {
                    const techConfig = getTechConfig(tech);
                    const CategoryIcon = getCategoryIcon(techConfig.category);

                    return (
                        <motion.div
                            key={tech}
                            className={styles.card}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.03 }}
                            whileHover={{ y: -4, scale: 1.02 }}
                            style={{
                                '--tech-color': techConfig.color,
                                '--tech-bg': techConfig.bgColor,
                            } as React.CSSProperties}
                        >
                            <div className={styles.iconWrapper}>
                                <CategoryIcon size={22} />
                            </div>
                            <span className={styles.name}>{techConfig.name}</span>
                        </motion.div>
                    );
                })}
            </motion.div>
        </div>
    )
}
