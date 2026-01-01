'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Lock, Loader2 } from 'lucide-react'
import styles from './AdminLogin.module.css'

export default function AdminLoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')
    const router = useRouter()

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError('')

        // Simulate login for demo purposes
        if (email === 'admin@bluquoise.com' && password === 'admin') {
            setTimeout(() => {
                router.push('/admin/dashboard')
            }, 1000)
        } else {
            setTimeout(() => {
                setError('Invalid credentials')
                setIsLoading(false)
            }, 1000)
        }
    }

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <div className={styles.header}>
                    <div className={styles.icon}>
                        <Lock size={24} />
                    </div>
                    <h1>Admin Login</h1>
                    <p>Sign in to manage the application.</p>
                </div>

                <form onSubmit={handleLogin} className={styles.form}>
                    <div className={styles.field}>
                        <label>Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="admin@bluquoise.com"
                            required
                        />
                    </div>

                    <div className={styles.field}>
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    {error && <div className={styles.error}>{error}</div>}

                    <button type="submit" className={styles.submitBtn} disabled={isLoading}>
                        {isLoading ? <Loader2 className={styles.spinner} size={20} /> : 'Sign In'}
                    </button>
                </form>
            </div>
        </div>
    )
}
