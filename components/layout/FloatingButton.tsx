'use client'

import { useState } from 'react'
import { Calendar, MessageCircle, X } from 'lucide-react'
import styles from './FloatingButton.module.css'

export default function FloatingButton() {
    const [isOpen, setIsOpen] = useState(false)

    const whatsappNumber = '917304568249'
    const whatsappMessage = encodeURIComponent('Hi! I am interested in your services. Can we discuss?')
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

    return (
        <div className={styles.container}>
            {/* Action buttons that appear when expanded */}
            <div className={`${styles.actions} ${isOpen ? styles.actionsOpen : ''}`}>
                {/* WhatsApp Button */}
                <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.actionButton} ${styles.whatsapp}`}
                    aria-label="Chat on WhatsApp"
                >
                    <MessageCircle size={22} />
                    <span className={styles.actionLabel}>WhatsApp</span>
                </a>

                {/* Calendly Button */}
                <a
                    href="https://calendly.com/bluquoise-support/30min"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.actionButton} ${styles.calendly}`}
                    aria-label="Book a Meeting"
                >
                    <Calendar size={22} />
                    <span className={styles.actionLabel}>Book Meeting</span>
                </a>
            </div>

            {/* Main toggle button */}
            <button
                className={`${styles.button} ${isOpen ? styles.buttonOpen : ''}`}
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? 'Close menu' : 'Contact us'}
            >
                {!isOpen && <span className={styles.pulse}></span>}
                {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
            </button>
        </div>
    )
}
