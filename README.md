# PedaNova Ed-Tech

Public source for the PedaNova Ed-Tech website, presenting the company, its team, and its General Adaptive Interactive System (GAIS) for AI-powered adaptive learning.

## Technology

- Next.js App Router
- React and TypeScript
- Tailwind CSS
- Vercel Analytics
- Resend for contact-form email delivery

## Run locally

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The website renders without email credentials. To enable the contact form, configure these variables in `.env.local` or the deployment environment:

- `RESEND_API_KEY`
- `CONTACT_EMAIL_FROM`
- `CONTACT_EMAIL_TO`

## Verify

```bash
npm run check
npm run build
```

The language-standard audit can be run separately with `npm run quality:audit`; its reports track outstanding editorial review items under `quality/`.

## Website

[pedanova.tech](https://www.pedanova.tech)

Copyright © 2026 PedaNova Ed-Tech. All rights reserved.
