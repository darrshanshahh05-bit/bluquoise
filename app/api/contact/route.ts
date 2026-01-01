import { NextRequest, NextResponse } from 'next/server'
import { appendToSheet, ContactSubmission } from '@/lib/googleSheets'

// Simple email validation regex
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Rate limiting (basic in-memory store - consider Redis for production)
const submissions = new Map<string, number[]>()
const RATE_LIMIT = 5 // max submissions per IP
const RATE_WINDOW = 60 * 60 * 1000 // 1 hour in milliseconds

function checkRateLimit(ip: string): boolean {
    const now = Date.now()
    const userSubmissions = submissions.get(ip) || []

    // Clean old submissions
    const recentSubmissions = userSubmissions.filter(time => now - time < RATE_WINDOW)

    if (recentSubmissions.length >= RATE_LIMIT) {
        return false
    }

    submissions.set(ip, [...recentSubmissions, now])
    return true
}

export async function POST(request: NextRequest) {
    try {
        // Get client IP for rate limiting
        const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown'

        // Check rate limit
        if (!checkRateLimit(ip)) {
            return NextResponse.json(
                { error: 'Too many submissions. Please try again later.' },
                { status: 429 }
            )
        }

        // Parse request body
        const body = await request.json()
        const { name, email, phone, company, message, source } = body

        // Validate required fields
        if (!name || !email || !message) {
            return NextResponse.json(
                { error: 'Name, email, and message are required' },
                { status: 400 }
            )
        }

        // Validate email format
        if (!EMAIL_REGEX.test(email)) {
            return NextResponse.json(
                { error: 'Invalid email format' },
                { status: 400 }
            )
        }

        // Sanitize inputs (basic XSS prevention)
        const sanitize = (str: string) => str.trim().slice(0, 5000)

        const submission: ContactSubmission = {
            name: sanitize(name),
            email: sanitize(email),
            phone: phone ? sanitize(phone) : undefined,
            company: company ? sanitize(company) : undefined,
            message: sanitize(message),
            source: source || 'website',
        }

        // Append to Google Sheets
        await appendToSheet(submission)

        // Optional: Send email notification
        // await sendEmailNotification(submission)

        return NextResponse.json(
            {
                success: true,
                message: 'Thank you for your message. We will get back to you soon!'
            },
            { status: 200 }
        )
    } catch (error) {
        console.error('Contact form error:', error)

        return NextResponse.json(
            { error: 'Failed to submit form. Please try again or contact us directly.' },
            { status: 500 }
        )
    }
}

// Health check endpoint
export async function GET() {
    return NextResponse.json({ status: 'ok' })
}
