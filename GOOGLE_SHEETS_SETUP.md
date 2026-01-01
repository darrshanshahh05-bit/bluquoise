# Google Sheets Setup for Contact Form

Follow these steps to set up Google Sheets integration for contact form submissions.

## Step 1: Create Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet named **"Bluquoise Contact Submissions"**
3. Copy the **Sheet ID** from the URL:
   ```
   https://docs.google.com/spreadsheets/d/SHEET_ID_HERE/edit
   ```
4. The sheet will auto-populate headers on first submission

---

## Step 2: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project named **"Bluquoise Website"**
3. Note the **Project ID**

---

## Step 3: Enable Google Sheets API

1. In your project, go to **APIs & Services** → **Library**
2. Search for **"Google Sheets API"**
3. Click **Enable**

---

## Step 4: Create Service Account

1. Go to **APIs & Services** → **Credentials**
2. Click **Create Credentials** → **Service Account**
3. Fill in details:
   - **Name:** `bluquoise-contact-form`
   - **ID:** `bluquoise-contact-form`
   - **Description:** `Service account for contact form submissions`
4. Click **Create and Continue**
5. Click **Done** (no roles needed for now)

---

## Step 5: Create Service Account Key

1. Click on the service account you just created
2. Go to **Keys** tab
3. Click **Add Key** → **Create New Key**
4. Select **JSON** format
5. Click **Create**
6. Save the downloaded JSON file securely

---

## Step 6: Share Google Sheet

1. Open your Google Sheet
2. Click **Share** button
3. Copy the service account email from the JSON file:
   ```
   bluquoise-contact-form@project-id.iam.gserviceaccount.com
   ```
4. Add it with **Editor** permissions
5. Uncheck **"Notify people"** 
6. Click **Share**

---

## Step 7: Configure Environment Variables

Create a `.env.local` file in your project root:

```bash
# From Google Sheet URL
GOOGLE_SHEET_ID=your_sheet_id_from_step_1

# From service account JSON
GOOGLE_SERVICE_ACCOUNT_EMAIL=bluquoise-contact-form@project-id.iam.gserviceaccount.com

# From service account JSON (private_key field)
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIE...your_key_here...==\n-----END PRIVATE KEY-----\n"

# Optional
NOTIFICATION_EMAIL=support@bluquoise.com
NEXT_PUBLIC_SITE_URL=https://www.bluquoise.com
```

**Important:** Add `.env.local` to `.gitignore` to keep credentials secure!

---

## Step 8: Test Locally

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Visit http://localhost:3000/contact
# Fill out and submit the form
# Check your Google Sheet for the new row
```

---

## Step 9: Deploy to Vercel

1. Push code to GitHub
2. Go to [Vercel Dashboard](https://vercel.com)
3. Click **Add New** → **Project**
4. Import your GitHub repository
5. In **Environment Variables**, add:
   - `GOOGLE_SHEET_ID`
   - `GOOGLE_SERVICE_ACCOUNT_EMAIL`
   - `GOOGLE_PRIVATE_KEY`
6. Click **Deploy**

---

## Troubleshooting

### "Missing Google Sheets environment variables"
- Check that all 3 environment variables are set in Vercel
- Make sure `GOOGLE_PRIVATE_KEY` includes the `\n` characters

### "Permission denied"
- Verify the Google Sheet is shared with the service account email
- Check the service account has Editor permissions

### "API has not been used in project"
- Enable Google Sheets API in your Google Cloud Project
- Wait a few minutes for it to propagate

---

## Sheet Columns

The sheet will have these columns:
1. Timestamp
2. Name
3. Email
4. Phone
5. Company
6. Message
7. Source
