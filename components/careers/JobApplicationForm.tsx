'use client'

import { useState, useRef } from 'react'
import { Upload, X, Loader2, CheckCircle } from 'lucide-react'
import styles from './JobApplicationForm.module.css'

interface JobApplicationFormProps {
    jobId: string
    jobTitle: string
}

export default function JobApplicationForm({ jobId, jobTitle }: JobApplicationFormProps) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        linkedin: '',
        coverLetter: '',
    })
    const [resume, setResume] = useState<File | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)
    const [error, setError] = useState('')
    const fileInputRef = useRef<HTMLInputElement>(null)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                setError('File size must be less than 5MB')
                return
            }
            const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
            if (!allowedTypes.includes(file.type)) {
                setError('Please upload a PDF or DOC file')
                return
            }
            setResume(file)
            setError('')
        }
    }

    const removeFile = () => {
        setResume(null)
        if (fileInputRef.current) fileInputRef.current.value = ''
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')

        if (!formData.name || !formData.email || !formData.phone) {
            setError('Please fill in all required fields')
            return
        }

        setIsSubmitting(true)

        try {
            // Create mailto link with application details
            const subject = encodeURIComponent(`Job Application: ${jobTitle}`)
            const body = encodeURIComponent(
                `Name: ${formData.name}\n` +
                `Email: ${formData.email}\n` +
                `Phone: ${formData.phone}\n` +
                `LinkedIn: ${formData.linkedin || 'Not provided'}\n\n` +
                `Cover Letter:\n${formData.coverLetter || 'Not provided'}\n\n` +
                `Note: Please attach your resume when replying.`
            )

            // Open email client
            window.location.href = `mailto:careers@bluquoise.com?subject=${subject}&body=${body}`

            // Show success after short delay
            setTimeout(() => {
                setIsSuccess(true)
            }, 1000)
        } catch {
            setError('Failed to submit application. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    if (isSuccess) {
        return (
            <div className={styles.success}>
                <CheckCircle size={48} className={styles.successIcon} />
                <h4>Application Submitted!</h4>
                <p>Thank you for applying. We'll review your application and get back to you soon.</p>
            </div>
        )
    }

    return (
        <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.field}>
                <label htmlFor="name">Full Name *</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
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
                    placeholder="john@example.com"
                    required
                />
            </div>

            <div className={styles.field}>
                <label htmlFor="phone">Phone *</label>
                <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 9876543210"
                    required
                />
            </div>

            <div className={styles.field}>
                <label htmlFor="linkedin">LinkedIn Profile</label>
                <input
                    type="url"
                    id="linkedin"
                    name="linkedin"
                    value={formData.linkedin}
                    onChange={handleChange}
                    placeholder="https://linkedin.com/in/yourprofile"
                />
            </div>

            <div className={styles.field}>
                <label htmlFor="coverLetter">Cover Letter</label>
                <textarea
                    id="coverLetter"
                    name="coverLetter"
                    value={formData.coverLetter}
                    onChange={handleChange}
                    placeholder="Tell us why you're interested in this role..."
                    rows={4}
                />
            </div>

            <div className={styles.field}>
                <label>Resume / CV</label>
                <div className={styles.fileUpload}>
                    {resume ? (
                        <div className={styles.filePreview}>
                            <span className={styles.fileName}>{resume.name}</span>
                            <button type="button" onClick={removeFile} className={styles.removeFile}>
                                <X size={16} />
                            </button>
                        </div>
                    ) : (
                        <label className={styles.uploadLabel}>
                            <Upload size={20} />
                            <span>Upload PDF or DOC (max 5MB)</span>
                            <input
                                ref={fileInputRef}
                                type="file"
                                onChange={handleFileChange}
                                accept=".pdf,.doc,.docx"
                                className={styles.fileInput}
                            />
                        </label>
                    )}
                </div>
            </div>

            {error && <div className={styles.error}>{error}</div>}

            <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
                {isSubmitting ? (
                    <>
                        <Loader2 size={18} className={styles.spinner} />
                        Submitting...
                    </>
                ) : (
                    'Submit Application'
                )}
            </button>
        </form>
    )
}
