import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Page Not Found | Bluquoise',
    description: 'The page you are looking for does not exist. Browse our services, case studies, or get in touch with our team.',
    robots: {
        index: false,
        follow: true,
    },
}

export default function NotFound() {
    return (
        <section
            style={{
                minHeight: '80vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: '2rem',
                background: 'linear-gradient(180deg, #0a0a0a 0%, #111 100%)',
            }}
        >
            <div style={{ maxWidth: '600px' }}>
                <h1
                    style={{
                        fontSize: 'clamp(4rem, 10vw, 8rem)',
                        fontWeight: 800,
                        background: 'linear-gradient(135deg, #1ED1AD, #15a88a)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        margin: '0 0 1rem',
                        lineHeight: 1,
                    }}
                >
                    404
                </h1>
                <h2
                    style={{
                        fontSize: 'clamp(1.25rem, 3vw, 1.75rem)',
                        color: '#fff',
                        fontWeight: 600,
                        margin: '0 0 1rem',
                    }}
                >
                    Page Not Found
                </h2>
                <p
                    style={{
                        fontSize: '1rem',
                        color: 'rgba(255,255,255,0.6)',
                        lineHeight: 1.7,
                        margin: '0 0 2rem',
                    }}
                >
                    The page you&apos;re looking for doesn&apos;t exist or has been moved.
                    Explore our services or head back to the homepage.
                </p>
                <div
                    style={{
                        display: 'flex',
                        gap: '1rem',
                        justifyContent: 'center',
                        flexWrap: 'wrap',
                    }}
                >
                    <Link
                        href="/"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.875rem 2rem',
                            background: 'linear-gradient(135deg, #1ED1AD, #15a88a)',
                            color: '#000',
                            borderRadius: '8px',
                            fontWeight: 600,
                            fontSize: '0.95rem',
                            textDecoration: 'none',
                            transition: 'transform 0.2s, box-shadow 0.2s',
                        }}
                    >
                        ← Back to Home
                    </Link>
                    <Link
                        href="/services/"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.875rem 2rem',
                            background: 'transparent',
                            color: '#1ED1AD',
                            border: '1px solid rgba(30, 209, 173, 0.3)',
                            borderRadius: '8px',
                            fontWeight: 600,
                            fontSize: '0.95rem',
                            textDecoration: 'none',
                            transition: 'border-color 0.2s',
                        }}
                    >
                        Our Services →
                    </Link>
                    <Link
                        href="/contact/"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.875rem 2rem',
                            background: 'transparent',
                            color: 'rgba(255,255,255,0.7)',
                            border: '1px solid rgba(255,255,255,0.15)',
                            borderRadius: '8px',
                            fontWeight: 600,
                            fontSize: '0.95rem',
                            textDecoration: 'none',
                            transition: 'border-color 0.2s',
                        }}
                    >
                        Contact Us
                    </Link>
                </div>
            </div>
        </section>
    )
}
