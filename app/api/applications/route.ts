import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/db'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'

export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData()
        const jobId = formData.get('jobId') as string
        const name = formData.get('name') as string
        const email = formData.get('email') as string
        const phone = formData.get('phone') as string
        const linkedin = formData.get('linkedin') as string
        const coverLetter = formData.get('coverLetter') as string
        const resume = formData.get('resume') as File

        if (!jobId || !name || !email || !resume) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            )
        }

        // Handle File Upload
        const bytes = await resume.arrayBuffer()
        const buffer = Buffer.from(bytes)

        // Create unique filename
        const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`
        const filename = `${uniqueSuffix}-${resume.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`

        // Ensure upload directory exists
        const uploadDir = join(process.cwd(), 'public/uploads/resumes')
        await mkdir(uploadDir, { recursive: true })

        const filePath = join(uploadDir, filename)
        await writeFile(filePath, buffer)

        // Public URL path
        const resumePath = `/uploads/resumes/${filename}`

        // Save to database
        const application = await prisma.jobApplication.create({
            data: {
                jobId,
                jobTitle: 'Application', // Will be updated on the admin side
                name,
                email,
                phone: phone || undefined,
                linkedin: linkedin || undefined,
                coverLetter: coverLetter || undefined,
                resumePath,
            },
        })

        return NextResponse.json({ success: true, application }, { status: 201 })
    } catch (error) {
        console.error('Error submitting application:', error)
        return NextResponse.json(
            { error: 'Failed to submit application' },
            { status: 500 }
        )
    }
}

export async function GET() {
    try {
        const applications = await prisma.jobApplication.findMany({
            include: {
                job: {
                    select: { title: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        })
        return NextResponse.json(applications)
    } catch (error) {
        console.error('Error fetching applications:', error)
        return NextResponse.json({ error: 'Failed to fetch applications' }, { status: 500 })
    }
}
