# Abeera Iftikhar – Portfolio with admin panel

Needs Node.js 18+ (https://nodejs.org).

## Run on your computer
    npm install
    npm run dev          # site: http://localhost:5173   admin: http://localhost:5173/admin

Default admin password is `admin123` (log in at /admin). Change it:
- Windows (PowerShell):  $env:ADMIN_PASSWORD="your-strong-password"; npm run dev
- Mac/Linux:             ADMIN_PASSWORD="your-strong-password" npm run dev

## Run for real (production)
    npm run build
    npm start            # site + admin + API on http://localhost:3000

Deploy to any Node host (Render, Railway, a VPS). Set the ADMIN_PASSWORD environment variable
and keep the `data/` folder on persistent storage (or set DATA_DIR). It holds content.json (your edits),
messages.json (contact form inbox) and uploads/ (images). Back it up, or use "Download backup" in admin.

## Hosting: what works where
The admin panel, saved edits, contact inbox and Gmail delivery all need the Node server (`npm start`).
Static hosts (Vercel static, Netlify, GitHub Pages) show only the built-in default content and cannot run admin or email.
Use a Node host (Render, Railway, a VPS) and keep the `data/` folder on persistent storage, or edits are lost on redeploy.
On the host, set ADMIN_PASSWORD, GMAIL_USER and GMAIL_APP_PASSWORD as environment variables
(the password `admin123` only works if ADMIN_PASSWORD is not set).

## Deploy on Vercel (admin, messages and replies work online)
Vercel cannot keep files, so edits and messages are stored in a free Upstash Redis database.
1. Push this project to GitHub (Vercel redeploys automatically).
2. Vercel dashboard -> your project -> Storage (or Marketplace) -> create an Upstash Redis database (free plan) -> connect it to the project.
   This adds the variables KV_REST_API_URL and KV_REST_API_TOKEN (or UPSTASH_REDIS_REST_URL / _TOKEN).
3. Project -> Settings -> Environment Variables: add ADMIN_PASSWORD (required: choose a strong one),
   and optionally GMAIL_USER and GMAIL_APP_PASSWORD to send replies from the admin page.
4. Deployments -> latest -> Redeploy, so the new variables are used.
5. Open https://YOUR-SITE.vercel.app/admin and log in with your ADMIN_PASSWORD.
To move your local edits online: in local admin press "Download backup", then in the live admin press "Load backup"
and "Save changes". Images uploaded locally must be uploaded again on the live admin.

## Messages and replies
Visitor messages are saved in Admin -> Messages. Click Reply on a message:
- "Open in Gmail": opens Gmail with the visitor's address and your text filled in (no setup needed).
- "Send reply": emails the visitor directly from the admin page. Needs setup:
  1. Google account -> Security -> turn on 2-Step Verification.
  2. Create an app password at https://myaccount.google.com/apppasswords.
  3. Run `copy .env.example .env` (Windows) or `cp .env.example .env`, fill in GMAIL_USER and GMAIL_APP_PASSWORD, restart.
  Optional: set NOTIFY_OWNER=yes in .env to also get an email when a new message arrives.

## Admin panel (/admin)
Edit hero, contact details, about, services, skills, toolkit, projects (screenshots, live links,
built-in demo), experience, articles and approach. Add, delete and reorder items, then click
"Save changes" to publish. The Messages tab shows what visitors send through the contact form.

## Files
- src/content.default.js – starting content (used until you save from admin)
- src/components/ – hero, footer and tool logos
- src/style.css – colors and styles
- server/index.js – API, login, uploads, contact inbox
- public/hero.jpg – hero photo (also changeable in admin)
