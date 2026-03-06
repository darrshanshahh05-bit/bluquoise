import type { Metadata } from 'next'
import Link from 'next/link'
import styles from '../privacy-policy/legal.module.css'

export const metadata: Metadata = {
    title: 'Terms of Service',
    description: 'Terms of Service for Bluquoise - Read our terms and conditions for using our services.',
    alternates: {
        canonical: 'https://www.bluquoise.com/terms-of-service/',
    },
}

export default function TermsOfService() {
    return (
        <main className={styles.page}>
            <div className={styles.container}>
                <h1 className={styles.title}>Terms of Service</h1>
                <p className={styles.lastUpdated}>Last updated: December 31, 2024</p>

                <section className={styles.section}>
                    <h2>1. Agreement to Terms</h2>
                    <p>
                        By accessing or using the Bluquoise website (www.bluquoise.com) and our services, you agree
                        to be bound by these Terms of Service. If you disagree with any part of these terms, you
                        may not access our website or use our services.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>2. Description of Services</h2>
                    <p>Bluquoise provides software development and IT consulting services including:</p>
                    <ul>
                        <li>AI Development Solutions</li>
                        <li>Web Application Development</li>
                        <li>Mobile App Development</li>
                        <li>UI/UX Design Services</li>
                        <li>MVP Development</li>
                        <li>Product Strategy Consulting</li>
                    </ul>
                </section>

                <section className={styles.section}>
                    <h2>3. Intellectual Property Rights</h2>
                    <p>
                        Unless otherwise stated, Bluquoise owns the intellectual property rights for all material
                        on this website. All intellectual property rights are reserved.
                    </p>
                    <p>You may not:</p>
                    <ul>
                        <li>Republish material from this website</li>
                        <li>Sell, rent, or sub-license material</li>
                        <li>Reproduce, duplicate, or copy material</li>
                        <li>Redistribute content without permission</li>
                    </ul>
                </section>

                <section className={styles.section}>
                    <h2>4. User Responsibilities</h2>
                    <p>When using our website and services, you agree to:</p>
                    <ul>
                        <li>Provide accurate and complete information</li>
                        <li>Maintain the security of your account credentials</li>
                        <li>Not engage in any unlawful or harmful activities</li>
                        <li>Not attempt to access unauthorized areas of our systems</li>
                        <li>Comply with all applicable laws and regulations</li>
                    </ul>
                </section>

                <section className={styles.section}>
                    <h2>5. Project Engagements</h2>
                    <p>
                        For specific project engagements, separate agreements will be established outlining:
                    </p>
                    <ul>
                        <li>Scope of work and deliverables</li>
                        <li>Timeline and milestones</li>
                        <li>Pricing and payment terms</li>
                        <li>Intellectual property ownership</li>
                        <li>Confidentiality obligations</li>
                    </ul>
                </section>

                <section className={styles.section}>
                    <h2>6. Limitation of Liability</h2>
                    <p>
                        To the fullest extent permitted by law, Bluquoise shall not be liable for any indirect,
                        incidental, special, consequential, or punitive damages arising out of or relating to
                        your use of our website or services.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>7. Disclaimer of Warranties</h2>
                    <p>
                        Our website and services are provided &quot;as is&quot; without any warranties, expressed or implied.
                        We do not warrant that the website will be uninterrupted, error-free, or free of viruses.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>8. Indemnification</h2>
                    <p>
                        You agree to indemnify and hold harmless Bluquoise and its employees from any claims,
                        damages, or expenses arising from your use of our website or violation of these terms.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>9. Governing Law</h2>
                    <p>
                        These Terms of Service shall be governed by and construed in accordance with the laws
                        of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Mumbai, India.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>10. Changes to Terms</h2>
                    <p>
                        We reserve the right to modify these terms at any time. Changes will be effective
                        immediately upon posting on this page. Your continued use of the website constitutes
                        acceptance of the modified terms.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>11. Contact Information</h2>
                    <p>For questions about these Terms of Service, please contact us:</p>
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
