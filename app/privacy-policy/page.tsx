import type { Metadata } from 'next'
import Link from 'next/link'
import styles from './legal.module.css'

export const metadata: Metadata = {
    title: 'Privacy Policy',
    description: 'Privacy Policy for Bluquoise - Learn how we collect, use, and protect your personal information.',
    alternates: {
        canonical: 'https://www.bluquoise.com/privacy-policy/',
    },
}

export default function PrivacyPolicy() {
    return (
        <main className={styles.page}>
            <div className={styles.container}>
                <h1 className={styles.title}>Privacy Policy</h1>
                <p className={styles.lastUpdated}>Last updated: December 31, 2024</p>

                <section className={styles.section}>
                    <h2>1. Introduction</h2>
                    <p>
                        Welcome to Bluquoise (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). We are committed to protecting your personal information
                        and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard
                        your information when you visit our website www.bluquoise.com.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>2. Information We Collect</h2>
                    <h3>Personal Information</h3>
                    <p>We may collect personal information that you voluntarily provide to us when you:</p>
                    <ul>
                        <li>Fill out contact forms</li>
                        <li>Subscribe to our newsletter</li>
                        <li>Apply for job positions</li>
                        <li>Request a consultation</li>
                    </ul>
                    <p>This information may include:</p>
                    <ul>
                        <li>Name and email address</li>
                        <li>Phone number</li>
                        <li>Company name</li>
                        <li>Project requirements</li>
                    </ul>

                    <h3>Automatically Collected Information</h3>
                    <p>When you visit our website, we automatically collect certain information including:</p>
                    <ul>
                        <li>IP address and browser type</li>
                        <li>Device information</li>
                        <li>Pages visited and time spent</li>
                        <li>Referring website</li>
                    </ul>
                </section>

                <section className={styles.section}>
                    <h2>3. How We Use Your Information</h2>
                    <p>We use the information we collect to:</p>
                    <ul>
                        <li>Respond to your inquiries and requests</li>
                        <li>Send you relevant information about our services</li>
                        <li>Improve our website and services</li>
                        <li>Analyze usage patterns and trends</li>
                        <li>Comply with legal obligations</li>
                    </ul>
                </section>

                <section className={styles.section}>
                    <h2>4. Cookies and Tracking Technologies</h2>
                    <p>
                        We use cookies and similar tracking technologies to enhance your experience on our website.
                        These technologies help us understand how you use our site and allow us to improve our services.
                    </p>
                    <p>We use:</p>
                    <ul>
                        <li><strong>Google Analytics:</strong> To analyze website traffic and user behavior</li>
                        <li><strong>Google Tag Manager:</strong> To manage tracking scripts</li>
                        <li><strong>Essential Cookies:</strong> Required for website functionality</li>
                    </ul>
                    <p>You can control cookies through your browser settings.</p>
                </section>

                <section className={styles.section}>
                    <h2>5. Data Sharing and Disclosure</h2>
                    <p>We do not sell your personal information. We may share your information with:</p>
                    <ul>
                        <li>Service providers who assist in our operations</li>
                        <li>Analytics partners (Google Analytics)</li>
                        <li>Legal authorities when required by law</li>
                    </ul>
                </section>

                <section className={styles.section}>
                    <h2>6. Data Security</h2>
                    <p>
                        We implement appropriate technical and organizational security measures to protect your
                        personal information against unauthorized access, alteration, disclosure, or destruction.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>7. Your Rights</h2>
                    <p>Depending on your location, you may have the right to:</p>
                    <ul>
                        <li>Access your personal data</li>
                        <li>Correct inaccurate data</li>
                        <li>Request deletion of your data</li>
                        <li>Object to data processing</li>
                        <li>Data portability</li>
                    </ul>
                </section>

                <section className={styles.section}>
                    <h2>8. Third-Party Links</h2>
                    <p>
                        Our website may contain links to third-party websites. We are not responsible for the
                        privacy practices of these external sites.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>9. Changes to This Policy</h2>
                    <p>
                        We may update this Privacy Policy from time to time. We will notify you of any changes
                        by posting the new Privacy Policy on this page and updating the &quot;Last updated&quot; date.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>10. Contact Us</h2>
                    <p>If you have questions about this Privacy Policy, please contact us at:</p>
                    <ul>
                        <li>Email: support@bluquoise.com</li>
                        <li>Phone: +91 7304568249</li>
                        <li>Website: <Link href="/contact/">Contact Page</Link></li>
                    </ul>
                </section>
            </div>
        </main>
    )
}
