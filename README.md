# SheBlooms Website

A Next.js starter storefront for the SheBlooms bouquet business.

## Requirements
- Node.js 18.17 or newer
- npm
- Git

## Run locally
1. Extract the project and open this folder in VS Code.
2. Open Terminal in VS Code.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local` and fill in values only when you have configured services. Never commit `.env.local`.
5. Run `npm run dev`.
6. Open http://localhost:3000.

## Database (optional local development)
Run `docker compose up -d`, then execute `database/schema.sql` against the local PostgreSQL database. Set `DATABASE_URL` in `.env.local`.

## Included
- Responsive bouquet storefront
- Product search and category filters
- Demo cart and demo checkout messaging
- Instagram contact link: @sheblooms_.co
- Basic demo store settings page
- PostgreSQL schema and sample order API endpoint

## Important launch limitations
This is a starter project, not a production-ready online store. The checkout is a demo and does not collect or process payments. The admin page is not protected by authentication and saves demo settings only in the current browser. Before accepting real customer orders, implement secure admin authentication, product/order management, server-side validation and rate limiting, privacy/terms/refund policies, delivery rules, backups, and a real payment gateway (such as an appropriately configured provider). Confirm hosting provider terms allow commercial use.

## Contact settings
Use environment variables for public contact details after deciding what to publish:
- `NEXT_PUBLIC_STORE_EMAIL`
- `NEXT_PUBLIC_STORE_PHONE`
Do not put passwords, payment secrets, or database credentials in public variables or commit them to GitHub.


## Cloudflare Pages free static deployment
- Connect this GitHub repository to Cloudflare Pages.
- Framework preset: `Next.js (Static HTML Export)`
- Production branch: `main`
- Build command: `npx next build`
- Build output directory: `out`

This Cloudflare package is a static storefront demo. Dynamic order API/database functionality has been excluded because static Pages hosting does not run a Next.js POST route. Demo cart does not process payments or save orders.
