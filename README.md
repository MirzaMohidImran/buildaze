# Buildaze website

Source of [buildaze.com](https://www.buildaze.com). Next.js (App Router), React 19, plain CSS.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm start
```

Needs Node.js 20.9 or newer.

## Environment variables

Copy `.env.example` to `.env.local`. On Vercel, set them under Settings, Environment Variables, then redeploy.

| Name | What it does |
| --- | --- |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Delivers form enquiries to the inbox (`NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` also works) |
| `SMTP_USER`, `SMTP_PASS` | Mailbox that sends the confirmation email. Without them no confirmation is sent |
| `SMTP_HOST`, `SMTP_PORT` | Optional. Default `smtp.hostinger.com` and `465` |

Never commit `.env.local`.

## Where things are

| Path | What it is |
| --- | --- |
| `app/` | Pages, sitemap, robots and `api/confirm` (confirmation email) |
| `components/` | Header, footer, menu, service page kits |
| `components/GoogleTag.jsx` | Google Analytics 4, runs on buildaze.com only |
| `lib/emails/confirmation.js` | Text and design of the confirmation email |
| `styles/` | Stylesheets |
| `public/brand/` | Logo, favicon and share image |
| `next.config.mjs` | Redirects from old URLs |

Use plain `<a href>` links, not `next/link`: the page transitions expect a full page load.
