'use client'

import Link from 'next/link'
import { Phone, Mail, MapPin, Twitter, Linkedin, Instagram, ArrowRight } from 'lucide-react'
import styles from './Footer.module.css'

const usefulLinks1 = [
    { label: 'About Us', href: '/about/' },
    { label: 'Our Services', href: '/services/' },
    { label: 'Our Expertise', href: '/expertise/' },
    { label: 'Case Studies', href: '/case-studies/' },
]

const usefulLinks2 = [
    { label: 'AI Development', href: '/services/ai-development/' },
    { label: 'Web Development', href: '/services/web/' },
    { label: 'Mobile App Development', href: '/services/mobile/' },
    { label: 'UI/UX Design', href: '/services/ui-ux/' },
    { label: 'Blogs', href: '/blogs/' },
    { label: 'Careers', href: '/careers/' },
    { label: 'Contact Us', href: '/contact/' },
]

const socialLinks = [
    { icon: Twitter, href: 'https://x.com/bluquoise', label: 'X (Twitter)' },
    { icon: Linkedin, href: 'https://www.linkedin.com/company/bluquoise/', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://www.instagram.com/bluquoise/', label: 'Instagram' },
]

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                {/* Brand Section */}
                <div className={styles.brand}>
                    <Link href="/" className={styles.logo}>
                        <div className={styles.logoWrapper}>
                            <img
                                src="/images/bluquoise-logo.png"
                                alt="Bluquoise - Premier Software Development Company"
                                className={styles.logoImage}
                            />
                        </div>
                    </Link>
                    <p className={styles.tagline}>
                        Engineering Tomorrow's Digital Excellence. We specialize in delivering
                        tailored technology and IT solutions for modern businesses.
                    </p>
                    <div className={styles.social}>
                        {socialLinks.map((social) => (
                            <a
                                key={social.label}
                                href={social.href}
                                className={styles.socialLink}
                                aria-label={social.label}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <social.icon size={18} />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Links Section 1 */}
                <div className={styles.linksColumn}>
                    <h3 className={styles.columnTitle}>Useful Links</h3>
                    <ul className={styles.linksList}>
                        {usefulLinks1.map((link) => (
                            <li key={link.label}>
                                <Link href={link.href} className={styles.link}>
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Links Section 2 */}
                <div className={styles.linksColumn}>
                    <h3 className={styles.columnTitle}>Quick Links</h3>
                    <ul className={styles.linksList}>
                        {usefulLinks2.map((link) => (
                            <li key={link.label}>
                                <Link href={link.href} className={styles.link}>
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact Section */}
                <div className={styles.contactColumn}>
                    <h3 className={styles.columnTitle}>Get In Touch</h3>
                    <div className={styles.contactList}>
                        <a href="tel:+917304568249" className={styles.contactItem}>
                            <Phone size={16} />
                            <span>+91 7304568249</span>
                        </a>
                        <a href="mailto:support@bluquoise.com" className={styles.contactItem}>
                            <Mail size={16} />
                            <span>support@bluquoise.com</span>
                        </a>
                        <div className={styles.contactItem}>
                            <MapPin size={16} />
                            <span>Mumbai, Maharashtra, India</span>
                        </div>
                    </div>

                    <div className={styles.newsletter}>
                        <h4 className={styles.newsletterTitle}>Subscribe to Newsletter</h4>
                        <form className={styles.newsletterForm}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className={styles.newsletterInput}
                            />
                            <button type="submit" className={styles.newsletterBtn}>
                                <ArrowRight size={18} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className={styles.bottom}>
                <div className={styles.bottomContainer}>
                    <p className={styles.copyright}>
                        Copyright © {new Date().getFullYear()} <Link href="/">Bluquoise</Link>. All Rights Reserved.
                    </p>
                    <nav className={styles.bottomNav}>
                        <Link href="/terms-of-service/">Terms & Conditions</Link>
                        <Link href="/privacy-policy/">Privacy Policy</Link>
                        <Link href="/careers/">Careers</Link>
                    </nav>
                </div>
            </div>
        </footer>
    )
}
