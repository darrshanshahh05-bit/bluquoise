'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import styles from './CookieConsent.module.css'

export default function CookieConsent() {
    const [showBanner, setShowBanner] = useState(false)

    useEffect(() => {
        const consent = localStorage.getItem('cookieConsent')
        if (!consent) {
            // Delay showing banner for better UX
            const timer = setTimeout(() => setShowBanner(true), 1500)
            return () => clearTimeout(timer)
        }
    }, [])

    const acceptCookies = () => {
        localStorage.setItem('cookieConsent', 'accepted')
        setShowBanner(false)
    }

    const declineCookies = () => {
        localStorage.setItem('cookieConsent', 'declined')
        setShowBanner(false)
    }

    if (!showBanner) return null

    return (
        <div className={styles.banner}>
            <div className={styles.content}>
                <p className={styles.text}>
                    We use cookies to enhance your experience on our website. By continuing to browse,
                    you agree to our use of cookies.{' '}
                    <Link href="/privacy-policy" className={styles.link}>
                        Learn more
                    </Link>
                </p>
                <div className={styles.buttons}>
                    <button onClick={declineCookies} className={styles.declineBtn}>
                        Decline
                    </button>
                    <button onClick={acceptCookies} className={styles.acceptBtn}>
                        Accept
                    </button>
                </div>
            </div>
        </div>
    )
}
