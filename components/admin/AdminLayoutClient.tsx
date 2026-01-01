'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
    LayoutDashboard,
    Users,
    FileText,
    MessageSquare,
    LogOut,
    Menu,
    X
} from 'lucide-react'
import styles from './AdminLayout.module.css'

const navItems = [
    { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Applications', href: '/admin/applications', icon: Users },
    { label: 'Form Submissions', href: '/admin/submissions', icon: MessageSquare },
    // { label: 'Blog Posts', href: '/admin/posts', icon: FileText },
]

export default function AdminLayoutClient({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const router = useRouter()
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)

    // Don't show layout on login page
    if (pathname === '/admin') {
        return <>{children}</>
    }

    const handleLogout = () => {
        // In a real app, clear cookies/tokens
        router.push('/admin')
    }

    return (
        <div className={styles.container}>
            {/* Sidebar */}
            <aside className={`${styles.sidebar} ${isSidebarOpen ? styles.open : ''}`}>
                <div className={styles.logo}>
                    <span>B</span> Admin
                </div>

                <nav className={styles.nav}>
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`${styles.navLink} ${pathname === item.href ? styles.active : ''}`}
                            onClick={() => setIsSidebarOpen(false)}
                        >
                            <item.icon size={20} />
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <button onClick={handleLogout} className={styles.logoutBtn}>
                    <LogOut size={20} />
                    Sign Out
                </button>
            </aside>

            {/* Main Content */}
            <div className={styles.main}>
                <header className={styles.header}>
                    <button
                        className={styles.menuBtn}
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    >
                        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                    <h2>{navItems.find(item => item.href === pathname)?.label || 'Admin'}</h2>
                </header>

                <div className={styles.content}>
                    {children}
                </div>
            </div>
        </div>
    )
}
