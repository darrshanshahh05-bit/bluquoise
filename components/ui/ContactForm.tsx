'use client'

import { useState } from 'react'
import { Loader2, CheckCircle, Send } from 'lucide-react'
import styles from './ContactForm.module.css'

interface ContactFormProps {
    source?: string
}

// Web3Forms Access Key
const WEB3FORMS_ACCESS_KEY = '631bbd17-3d7d-466b-841d-dacf2de195d0'

export default function ContactForm({ source = 'website' }: ContactFormProps) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: '',
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)
    const [error, setError] = useState('')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')

        if (!formData.name || !formData.email || !formData.message) {
            setError('Please fill in all required fields')
            return
        }

        setIsSubmitting(true)

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    access_key: WEB3FORMS_ACCESS_KEY,
                    subject: `New Contact Form Submission from ${formData.name}`,
                    from_name: 'Bluquoise Website',
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone || 'Not provided',
                    company: formData.company || 'Not provided',
                    message: formData.message,
                    source: source,
                    to: 'support@bluquoise.com', // Explicit recipient
                }),
            })

            const result = await response.json()

            if (result.success) {
                setIsSuccess(true)
                setFormData({ name: '', email: '', phone: '', company: '', message: '' })
            } else {
                throw new Error(result.message || 'Failed to submit')
            }
        } catch {
            setError('Failed to send message. Please try again or email us directly.')
        } finally {
            setIsSubmitting(false)
        }
    }

    if (isSuccess) {
        return (
            <div className={styles.success}>
                <CheckCircle size={48} className={styles.successIcon} />
                <h4>Message Sent!</h4>
                <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
            </div>
        )
    }

    return (
        <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.row}>
                <div className={styles.field}>
                    <label htmlFor="name">Name *</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                    />
                </div>
                <div className={styles.field}>
                    <label htmlFor="email">Email *</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        required
                    />
                </div>
            </div>

            <div className={styles.row}>
                <div className={styles.field}>
                    <label htmlFor="phone">Phone</label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 9876543210"
                    />
                </div>
                <div className={styles.field}>
                    <label htmlFor="company">Company</label>
                    <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Your company"
                    />
                </div>
            </div>

            <div className={styles.field}>
                <label htmlFor="message">Message *</label>
                <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    rows={5}
                    required
                />
            </div>

            {error && <div className={styles.error}>{error}</div>}

            <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
                {isSubmitting ? (
                    <>
                        <Loader2 size={18} className={styles.spinner} />
                        Sending...
                    </>
                ) : (
                    <>
                        <Send size={18} />
                        Send Message
                    </>
                )}
            </button>
        </form>
    )
}
