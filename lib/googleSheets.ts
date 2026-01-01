import { google } from 'googleapis'

export interface ContactSubmission {
    name: string
    email: string
    phone?: string
    company?: string
    message: string
    source?: string
}

/**
 * Appends a new contact form submission to Google Sheets
 */
export async function appendToSheet(submission: ContactSubmission) {
    try {
        // Validate environment variables
        if (!process.env.GOOGLE_SHEET_ID || !process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || !process.env.GOOGLE_PRIVATE_KEY) {
            throw new Error('Missing Google Sheets environment variables')
        }

        // Create auth client
        const auth = new google.auth.JWT({
            email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
            key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
            scopes: ['https://www.googleapis.com/auth/spreadsheets'],
        })

        const sheets = google.sheets({ version: 'v4', auth })

        // Prepare row data
        const timestamp = new Date().toISOString()
        const row = [
            timestamp,
            submission.name,
            submission.email,
            submission.phone || '',
            submission.company || '',
            submission.message,
            submission.source || 'website',
        ]

        // Append to sheet
        const response = await sheets.spreadsheets.values.append({
            spreadsheetId: process.env.GOOGLE_SHEET_ID,
            range: 'Sheet1!A:G', // Adjust if your sheet has a different name
            valueInputOption: 'USER_ENTERED',
            requestBody: {
                values: [row],
            },
        })

        return {
            success: true,
            rowNumber: response.data.updates?.updatedRows || 0,
        }
    } catch (error) {
        console.error('Error appending to sheet:', error)
        throw error
    }
}

/**
 * Initializes the Google Sheet with headers if it's empty
 */
export async function initializeSheet() {
    try {
        const auth = new google.auth.JWT({
            email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL!,
            key: process.env.GOOGLE_PRIVATE_KEY!.replace(/\\n/g, '\n'),
            scopes: ['https://www.googleapis.com/auth/spreadsheets'],
        })

        const sheets = google.sheets({ version: 'v4', auth })

        // Check if sheet has headers
        const response = await sheets.spreadsheets.values.get({
            spreadsheetId: process.env.GOOGLE_SHEET_ID!,
            range: 'Sheet1!A1:G1',
        })

        // If no data, add headers
        if (!response.data.values || response.data.values.length === 0) {
            await sheets.spreadsheets.values.update({
                spreadsheetId: process.env.GOOGLE_SHEET_ID!,
                range: 'Sheet1!A1:G1',
                valueInputOption: 'USER_ENTERED',
                requestBody: {
                    values: [['Timestamp', 'Name', 'Email', 'Phone', 'Company', 'Message', 'Source']],
                },
            })
        }

        return { success: true }
    } catch (error) {
        console.error('Error initializing sheet:', error)
        throw error
    }
}
