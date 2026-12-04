# Shree Travels website

Website for Shree Travels, a corporate car rental service in Nagpur (since 1994). Live at https://www.shreetravelsnagpur.com, hosted on Netlify.

Next.js 16 (App Router) + React 19 + TypeScript + Tailwind, MongoDB (Atlas) for enquiries, payments and reviews, PhonePe for online payment.

## What is in it
- **Pages:** Home, About, Services (five service pages under `/services/<name>`), Rates, Outstation (six route pages under `/outstation/<route>`), Contact, Payment and payment status, Reviews, Privacy, Terms, Cancellation
- **Rates** come from one editable file, `src/data/pricing.json`. The Rates page and the rate cards on the service and outstation pages all read it, so editing it updates every page
- **Payments:** PhonePe (key-based v1 and OAuth v2 supported). The payment status is always re-checked with PhonePe's status API; webhook and redirect both reconcile, and emails are sent once only
- **Invoice portal:** the admin makes a payment link per customer with several invoices; the customer signs in and pays the ones they pick
- **Admin** at `/admin` (switched off until `ADMIN_PASSWORD` is set): enquiries, reviews, payments, payment links
- **SEO:** a page title, description and canonical link on every page, sitemap and robots, structured data (business, service, FAQ, breadcrumbs), share image. Plan and open tasks: `seo-plan.md` in the Claude project "Shree Travels Revamp"
- Billing, MIS and RCM are **not** part of the website. They live in the separate desktop billing app (https://github.com/VenuRao2205/shree-billing-app)

## Run it
    npm install
    npm run dev       # http://localhost:3000
    npm run lint
    npm run build     # also type-checks

Copy `.env.example` to `.env.local` and fill it in. Nothing works without `MONGODB_URI` for the forms and `PHONEPE_*` for payments; the pages themselves render without them.

## Settings (environment variables, set in Netlify for the live site)
`.env.example` lists them all. The ones that matter most:
- `NEXT_PUBLIC_SITE_URL` the public address (`https://www.shreetravelsnagpur.com`), used for links, sitemap and canonical tags
- `MONGODB_URI`, `ADMIN_PASSWORD`
- `PHONEPE_ENV` (test or production), then either `PHONEPE_MERCHANT_ID`, `PHONEPE_SALT_KEY`, `PHONEPE_SALT_INDEX` (key-based) or `PHONEPE_CLIENT_ID`, `PHONEPE_CLIENT_SECRET`, `PHONEPE_CLIENT_VERSION` (v2). Webhook sign-in uses `PHONEPE_WEBHOOK_USER` and `PHONEPE_WEBHOOK_PASS`
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` and `MAIL_TO` for the contact and payment emails
- `NEXT_PUBLIC_GOOGLE_REVIEW_URL` shows the "Write a Google review" button; `NEXT_PUBLIC_GOOGLE_MAPS_URL` sets the map link
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_SITE_VERIFICATION` for Search Console and Bing, if verified by HTML tag
- `WHATSAPP_*` are for automatic WhatsApp alerts through Meta's Cloud API and are off until configured; click-to-chat links work without them

Never commit real keys. After changing a variable in Netlify, redeploy.

## Deploy
Every push to `main` deploys on Netlify (`netlify.toml`). Make `www.shreetravelsnagpur.com` the primary domain there so the `netlify.app` address redirects to it.

## Changing things
- Vehicles, rates and notes: `src/data/pricing.json`
- Services, outstation routes and their FAQs: `src/content/landing.ts`
- Contact details, hours, service list: `src/lib/site.ts`
- Page titles and social tags: `pageMeta()` in `src/lib/seo.ts`
