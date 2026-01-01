# Vercel Deployment Guide

## Prerequisites

- GitHub account
- Vercel account (free)
- Code pushed to GitHub repository

---

## Step 1: Push to GitHub

```bash
# Initialize git (if not already)
git init
git add .
git commit -m "Add Vercel deployment with contact form storage"

# Create repository on GitHub, then:
git remote add origin https://github.com/yourusername/bluquoise-website.git
git branch -M main
git push -u origin main
```

---

## Step 2: Import to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **Add New** → **Project**
3. Import your GitHub repository
4. Configure project:
   - **Framework Preset:** Next.js (auto-detected)
   - **Root Directory:** `./`
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next` (auto)

---

## Step 3: Add Environment Variables

Click **Environment Variables** and add:

```
GOOGLE_SHEET_ID=your_sheet_id_here
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

**Important:** For `GOOGLE_PRIVATE_KEY`, paste the entire key including the BEGIN/END markers and keep the `\n` characters.

---

## Step 4: Deploy

1. Click **Deploy**
2. Wait for deployment to complete (~2 minutes)
3. You'll get a URL like: `https://your-project.vercel.app`

---

## Step 5: Add Custom Domain

1. Go to project **Settings** → **Domains**
2. Add your domain: `www.bluquoise.com`
3. Vercel will provide DNS instructions

---

## Step 6: Update Cloudflare DNS

In Cloudflare dashboard:

1. Go to **DNS** → **Records**
2. Update the **CNAME** record for `www`:
   - **Type:** CNAME
   - **Name:** `www`
   - **Target:** `cname.vercel-dns.com`
   - **Proxy:** OFF (gray cloud)

3. Update **A** records for root domain `@`:
   - Delete existing A records
   - Add Vercel's A records:
     - `76.76.21.21`
     - `76.76.21.142`

4. Wait for DNS propagation (5-30 minutes)

---

## Step 7: Configure SSL in Vercel

1. Vercel automatically provisions SSL certificates
2. Wait for SSL to be issued (~10 minutes)
3. Visit `https://www.bluquoise.com` to verify

---

## Step 8: Test Contact Form

1. Visit `https://www.bluquoise.com/contact`
2. Fill out and submit the form
3. Check your Google Sheet for the new submission

---

## Future Deployments

Vercel automatically deploys when you push to GitHub:

```bash
git add .
git commit -m "Update website"
git push
```

Preview URLs are created for branches and pull requests!

---

## Monitoring

- **Deployments:** vercel.com/dashboard → Your Project → Deployments
- **Analytics:** vercel.com/dashboard → Your Project → Analytics
- **Logs:** vercel.com/dashboard → Your Project → Settings → Logs

---

## Rollback

If something breaks:

1. Go to **Deployments**
2. Find a working deployment
3. Click **...** → **Promote to Production**
