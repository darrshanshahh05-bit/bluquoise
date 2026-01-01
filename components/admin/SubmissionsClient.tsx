'use client'

import { useState, useEffect } from 'react'
import { Loader2, Mail } from 'lucide-react'
import styles from './SubmissionsClient.module.css'

interface Submission {
    id: string
    name: string
    email: string
    phone: string | null
    company: string | null
    message: string
    source: string
    createdAt: string
}

export default function SubmissionsClient() {
    const [submissions, setSubmissions] = useState<Submission[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        async function fetchSubmissions() {
            try {
                const res = await fetch('/api/contact')
                if (res.ok) {
                    const data = await res.json()
                    setSubmissions(data)
                }
            } catch (error) {
                console.error('Failed to fetch submissions', error)
            } finally {
                setIsLoading(false)
            }
        }
        fetchSubmissions()
    }, [])

    if (isLoading) return <div className={styles.loading}><Loader2 className={styles.spinner} size={32} /></div>

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Contact Submissions</h1>

            {submissions.length === 0 ? (
                <div className={styles.empty}>No submissions yet.</div>
            ) : (
                <div className={styles.grid}>
                    {submissions.map((sub) => (
                        <div key={sub.id} className={styles.card}>
                            <div className={styles.header}>
                                <div className={styles.user}>
                                    <div className={styles.avatar}>
                                        <Mail size={16} />
                                    </div>
                                    <div>
                                        <h3 className={styles.name}>{sub.name}</h3>
                                        <div className={styles.meta}>
                                            <span>{sub.company || 'No Company'}</span>
                                            <span>•</span>
                                            <span>{new Date(sub.createdAt).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className={styles.source}>{sub.source}</div>
                            </div>

                            <div className={styles.contact}>
                                <a href={`mailto:${sub.email}`}>{sub.email}</a>
                                {sub.phone && <a href={`tel:${sub.phone}`}>{sub.phone}</a>}
                            </div>

                            <p className={styles.message}>{sub.message}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
