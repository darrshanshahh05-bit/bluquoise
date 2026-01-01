'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'
import FloatingButton from '@/components/layout/FloatingButton'
import CookieConsent from '@/components/ui/CookieConsent'

export default function ClientLayoutWrapper({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const isAdmin = pathname?.startsWith('/admin')

    // Scroll to top on route change
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [pathname])

    if (isAdmin) {
        return <main>{children}</main>
    }

    return (
        <>
            <Navigation />
            <main>{children}</main>
            <Footer />
            <FloatingButton />
            <CookieConsent />
        </>
    )
}
