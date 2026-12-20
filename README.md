<<<<<<< HEAD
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
=======
# Portfolio
A modern, responsive personal portfolio showcasing my expertise in HR Operations, Data Analytics, technology, professional projects, and skills. Built with a clean, interactive, and futuristic UI.
>>>>>>> origin/main
