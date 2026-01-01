'use client'

import { Users, FileText, MessageSquare, Briefcase } from 'lucide-react'
import styles from './Dashboard.module.css'

const stats = [
    { label: 'Total Applications', value: '124', icon: Users, change: '+12% from last month' },
    { label: 'Open Positions', value: '8', icon: Briefcase, change: '2 new this month' },
    { label: 'Form Submissions', value: '45', icon: MessageSquare, change: '+5% from last month' },
    { label: 'Blog Posts', value: '12', icon: FileText, change: '1 published this week' },
]

export default function DashboardClient() {
    return (
        <div className={styles.dashboard}>
            <div className={styles.grid}>
                {stats.map((stat) => (
                    <div key={stat.label} className={styles.card}>
                        <div className={styles.icon}>
                            <stat.icon size={24} />
                        </div>
                        <div className={styles.value}>{stat.value}</div>
                        <div className={styles.label}>{stat.label}</div>
                        <div className={styles.change}>{stat.change}</div>
                    </div>
                ))}
            </div>

            <div className={styles.recent}>
                <h2>Recent Activity</h2>
                <p>This is a placeholder for a recent activity feed or chart.</p>
            </div>
        </div>
    )
}
