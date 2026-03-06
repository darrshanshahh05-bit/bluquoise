import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'
import FloatingButton from '@/components/layout/FloatingButton'
import ClientLayoutWrapper from '@/components/layout/ClientLayoutWrapper'
import './globals.css'

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
})

const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Bluquoise',
    alternateName: 'Bluquoise IT Solutions',
    url: 'https://www.bluquoise.com',
    logo: 'https://www.bluquoise.com/images/bluquoise-logo.png',
    sameAs: [
        'https://x.com/bluquoise',
        'https://www.linkedin.com/company/bluquoise/',
        'https://www.instagram.com/bluquoise/'
    ],
    contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+91-7304568249',
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['en', 'hi']
    }
}

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    themeColor: '#1ED1AD',
}

export const metadata: Metadata = {
    metadataBase: new URL('https://www.bluquoise.com/'),
    title: {
        default: 'Hire Top AI & Software Developers India | Bluquoise IT Solutions',
        template: '%s | Bluquoise'
    },
    description: 'Bluquoise is a premier software development company in India. Hire vetted engineers for AI, Web, & Mobile apps. Deployed in 48 hours. Save 40% on development costs. Get a free quote!',
    keywords: [
        'Hire software developers India', 'AI development company Mumbai', 'custom software development',
        'offshore development team India', 'hire react developers india', 'hire nodejs developers',
        'top IT outsourcing company', 'AI chatbot development India', 'next.js development services',
        'MVP development for startups', 'mobile app developers Mumbai', 'UI UX design agency India',
        'enterprise software solutions', 'digital transformation partner', 'Bluquoise IT solutions'
    ],
    authors: [{ name: 'Bluquoise', url: 'https://www.bluquoise.com/' }],
    creator: 'Bluquoise',
    publisher: 'Bluquoise',
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    alternates: {
        canonical: 'https://www.bluquoise.com/',
    },
    openGraph: {
        type: 'website',
        locale: 'en_IN',
        url: 'https://www.bluquoise.com',
        siteName: 'Bluquoise',
        title: 'Hire Vetted AI & Software Developers in India | Bluquoise',
        description: 'Elite software development company in India offering AI, Web, and Mobile solutions. Scale your team with expert engineers in 48 hours.',
        images: [
            {
                url: 'https://www.bluquoise.com/images/og-image.jpg',
                width: 1200,
                height: 630,
                alt: 'Bluquoise - Scaling Digital Excellence',
            }
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Hire Top Software Developers India | Bluquoise',
        description: 'Scale your engineering team with vetted AI, Web, and Mobile developers. 48-hour deployment. Save 40% costs.',
        images: ['https://www.bluquoise.com/images/og-image.jpg'],
        creator: '@bluquoise',
        site: '@bluquoise',
    },
    verification: {
        google: '0_4oy-SvHUAPhBlsa4FpBXfbK-MobyDGAEYuwqy2xC4',
    },
    category: 'technology',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <head>
                {/* Google Tag Manager */}
                <script
                    dangerouslySetInnerHTML={{
                        __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                        })(window,document,'script','dataLayer','GTM-W4WLZLFS');`,
                    }}
                />
                {/* Google Analytics */}
                <script async src="https://www.googletagmanager.com/gtag/js?id=G-EKNBGRVEK3"></script>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
                            window.dataLayer = window.dataLayer || [];
                            function gtag(){dataLayer.push(arguments);}
                            gtag('js', new Date());
                            gtag('config', 'G-EKNBGRVEK3');
                        `,
                    }}
                />
                <link rel="icon" type="image/png" href="/favicon.png" />
                <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png" />
                <link rel="icon" type="image/png" sizes="16x16" href="/favicon.png" />
                <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
                <link rel="manifest" href="/manifest.json" />
            </head>
            <body className={inter.variable}>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
                />
                {/* Google Tag Manager (noscript) */}
                <noscript>
                    <iframe
                        src="https://www.googletagmanager.com/ns.html?id=GTM-W4WLZLFS"
                        height="0"
                        width="0"
                        style={{ display: 'none', visibility: 'hidden' }}
                    />
                </noscript>
                <ClientLayoutWrapper>{children}</ClientLayoutWrapper>
            </body>
        </html>
    )
}
