'use client'

import { useState, useEffect } from 'react'
import { FileText, Download, Loader2 } from 'lucide-react'
import styles from './ApplicationsClient.module.css'

interface Application {
    id: string
    jobId: string
    name: string
    email: string
    phone: string | null
    linkedin: string | null
    resumePath: string
    status: string
    createdAt: string
    job: {
        title: string
    }
}

export default function ApplicationsClient() {
    const [applications, setApplications] = useState<Application[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        async function fetchApplications() {
            try {
                const res = await fetch('/api/applications')
                if (res.ok) {
                    const data = await res.json()
                    setApplications(data)
                }
            } catch (error) {
                console.error('Failed to fetch applications', error)
            } finally {
                setIsLoading(false)
            }
        }
        fetchApplications()
    }, [])

    if (isLoading) return <div className={styles.loading}><Loader2 className={styles.spinner} size={32} /></div>

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Job Applications</h1>

            {applications.length === 0 ? (
                <div className={styles.empty}>No applications received yet.</div>
            ) : (
                <div className={styles.tableWrap}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Candidate</th>
                                <th>Role</th>
                                <th>Contact</th>
                                <th>Applied Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {applications.map((app) => (
                                <tr key={app.id}>
                                    <td>
                                        <div className={styles.candidate}>
                                            <span className={styles.name}>{app.name}</span>
                                            {app.linkedin && (
                                                <a href={app.linkedin} target="_blank" className={styles.linkedin}>LinkedIn</a>
                                            )}
                                        </div>
                                    </td>
                                    <td>{app.job?.title || 'Unknown Role'}</td>
                                    <td>
                                        <div className={styles.contact}>
                                            <span>{app.email}</span>
                                            <span>{app.phone}</span>
                                        </div>
                                    </td>
                                    <td>{new Date(app.createdAt).toLocaleDateString()}</td>
                                    <td>
                                        <a
                                            href={app.resumePath}
                                            target="_blank"
                                            download
                                            className={styles.downloadBtn}
                                        >
                                            <Download size={16} /> Resume
                                        </a>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}
