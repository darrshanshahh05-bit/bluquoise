'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react'
import styles from './Navigation.module.css'

const navItems = [
    {
        label: 'Our Services',
        href: '/services/',
        isDropdownOnly: true,
        children: [
            { label: 'AI Development', href: '/services/ai-development/' },
            { label: 'Product Strategy', href: '/services/product-strategy/' },
            { label: 'UI/UX Design', href: '/services/ui-ux/' },
            { label: 'Mobile Development', href: '/services/mobile/' },
            { label: 'Web Development', href: '/services/web/' },
            { label: 'MVP Development', href: '/services/mvp/' },
        ]
    },
    { label: 'Our Expertise', href: '/expertise/' },
    { label: 'Success Stories', href: '/case-studies/' },
    { label: 'Blogs', href: '/blogs/' },
    { label: 'About Us', href: '/about/' },
    { label: 'Contact Us', href: '/contact/' },
    { label: 'Careers', href: '/careers/' },
]

export default function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileOpen, setIsMobileOpen] = useState(false)
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
    const pathname = usePathname()

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        setIsMobileOpen(false)
        setActiveDropdown(null)
    }, [pathname])

    const navClass = `${styles.nav} ${isScrolled ? styles.scrolled : ''}`

    return (
        <header className={navClass}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    <img
                        src="/images/bluquoise-logo.png"
                        alt="Bluquoise - AI-Powered Software Development & IT Solutions"
                        className={styles.logoImage}
                    />
                </Link>

                <nav className={styles.desktopNav}>
                    {navItems.map((item) => (
                        <div
                            key={item.label}
                            className={styles.navItem}
                            onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                            onMouseLeave={() => setActiveDropdown(null)}
                        >
                            <Link
                                href={item.href}
                                className={`${styles.navLink} ${pathname === item.href ? styles.active : ''}`}
                            >
                                {item.label}
                                {item.children && <ChevronDown size={14} className={styles.chevron} />}
                            </Link>

                            {item.children && activeDropdown === item.label && (
                                <div className={styles.dropdown}>
                                    {item.children.map((child) => (
                                        <Link key={child.label} href={child.href} className={styles.dropdownLink}>
                                            {child.label}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </nav>

                <Link href="/contact/" className={styles.ctaButton}>
                    Get In Touch
                    <ArrowRight size={16} />
                </Link>

                <button
                    className={styles.mobileToggle}
                    onClick={() => setIsMobileOpen(!isMobileOpen)}
                    aria-label="Toggle menu"
                >
                    <span className={`${styles.hamburger} ${isMobileOpen ? styles.open : ''}`}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </span>
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`${styles.mobileMenu} ${isMobileOpen ? styles.mobileOpen : ''}`}>
                <nav className={styles.mobileNav}>
                    {navItems.map((item) => (
                        <div key={item.label} className={styles.mobileNavItem}>
                            <Link href={item.href} className={styles.mobileNavLink}>
                                {item.label}
                            </Link>
                            {item.children && (
                                <div className={styles.mobileSubnav}>
                                    {item.children.map((child) => (
                                        <Link key={child.label} href={child.href} className={styles.mobileSubLink}>
                                            {child.label}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                    <Link href="/contact/" className={styles.mobileCta}>
                        Get In Touch
                        <ArrowRight size={16} />
                    </Link>
                </nav>
            </div>
        </header>
    )
}
