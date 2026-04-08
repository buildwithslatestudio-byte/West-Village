# West Village Tailors — Website

A premium, modern business website for **West Village Tailors (George & Mina)**, built with **Next.js 14 (App Router)** and **Tailwind CSS**.

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
west-village-tailors/
├── app/
│   ├── layout.js          # Root layout (Navbar, Footer, FloatingButtons)
│   ├── globals.css        # Global styles + Tailwind directives
│   ├── page.js            # Home page
│   ├── about/page.js      # About page
│   ├── services/page.js   # Services page
│   ├── gallery/page.js    # Gallery page
│   └── contact/
│       ├── layout.js      # Contact layout (for metadata)
│       └── page.js        # Contact page (client component)
├── components/
│   ├── Navbar.js          # Sticky navigation
│   ├── Footer.js          # Site footer
│   ├── FloatingButtons.js # WhatsApp + mobile call button
│   └── AnimateOnScroll.js # Scroll-triggered animation wrapper
├── public/
│   └── favicon.svg
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── jsconfig.json
```

---

## ✉️ EmailJS Setup (Contact Form)

The contact form is wired for **EmailJS** (no backend needed).

1. Create a free account at [https://www.emailjs.com](https://www.emailjs.com)
2. Create a **service** (Gmail, Outlook, etc.)
3. Create an **email template** with these variables:
   - `{{from_name}}`, `{{from_email}}`, `{{phone}}`, `{{service}}`, `{{message}}`
4. In `app/contact/page.js`, uncomment and fill in:

```js
import emailjs from 'emailjs-com'

await emailjs.sendForm(
  'YOUR_SERVICE_ID',
  'YOUR_TEMPLATE_ID',
  formRef.current,
  'YOUR_PUBLIC_KEY'
)
```

---

## 🗺️ Google Maps

The map iframe in the Contact page uses a standard embed URL for **535 Hudson St, New York, NY 10014**.

For a production site, replace the iframe `src` with a URL from [Google Maps Embed API](https://developers.google.com/maps/documentation/embed/get-started) using your own API key.

---

## 🌐 Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) for automatic deployments.

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary Font | Cormorant Garamond (display) |
| Body Font | DM Sans |
| Accent Color | `#C9A84C` (Gold) |
| Background | `#FAF8F2` (Ivory) |
| Text | `#1A1A1A` (Charcoal) |

---

## 📞 Business Info

| | |
|---|---|
| **Business** | West Village Tailors — George & Mina |
| **Address** | 535 Hudson St, New York, NY 10014 |
| **Phone** | (646) 678-4009 |
| **Hours** | Mon–Fri 9AM–5:30PM · Sat 10AM–4PM |
| **Rating** | ⭐ 5.0 · 395 Google Reviews |

---

*Website by [Slate Studio](https://slatestudio.com)*
