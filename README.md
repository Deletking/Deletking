# QR Pro - Monorepo (Angular 21 + NestJS + Shared)

A production-ready QR Code generator with Mercado Pago integration for PRO subscriptions.

## Features
- **Client-Side QR Generation**: 100% on the frontend (URL, WhatsApp, Wi-Fi, Pix).
- **SSR/SSG**: SEO friendly with dynamic meta tags and prerendering.
- **PRO Gating**: SVG export and ad-free experience for PRO users.
- **Mercado Pago Integration**: Seamless monthly subscription flow via webhooks.
- **Device-Based Identity**: No login required; uses persistent device tokens.

## Tech Stack
- **Frontend**: Angular 21 with SSR (Angular Universal).
- **Backend**: NestJS with Prisma ORM (SQLite for development).
- **Shared**: Common types and Zod schemas.
- **Payment**: Mercado Pago SDK.

## Project Structure
- `apps/web`: Angular application.
- `apps/api`: NestJS API.
- `libs/shared`: Shared types and logic.

## Prerequisites
- Node.js v22+
- npm v11+
- Docker (optional for Postgres, defaults to SQLite)

## Quickstart

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Setup environment**:
   Copy `.env.example` to `.env` in the root or in `apps/api/.env`.
   ```bash
   cp apps/api/.env.example apps/api/.env
   ```

3. **Initialize Database**:
   ```bash
   cd apps/api
   npx prisma db push
   npx prisma generate
   ```

4. **Run in development**:
   ```bash
   # From root
   npm run dev
   ```
   Web will be at `http://localhost:4200` and API at `http://localhost:3000`.

## How Payments & PRO Status Work
1. Each browser is assigned a unique UUID (**Device Token**) stored in `localStorage`.
2. When a user clicks "Go PRO", the API creates a Mercado Pago preference with the `deviceToken` as `external_reference`.
3. After payment, Mercado Pago sends a webhook to the API.
4. The API verifies the payment and updates the `Subscription` for that `deviceToken` to `pro` for 30 days.
5. The Web app calls `GET /me/status?deviceToken=...` to check and unlock features.

## SEO
- **Sitemap**: Generated at `/sitemap.xml`.
- **Robots.txt**: Configured in `public/robots.txt`.
- **Meta Tags**: Dynamic title and descriptions for all routes.
- **SSR**: Enabled via Angular SSR.

## Deployment
For a cheap VPS deployment:
1. Build the projects: `npm run build`
2. Run the API with PM2: `pm2 start apps/api/dist/main.js`
3. Run the Web SSR server: `node apps/web/dist/web/server/server.mjs`
4. Use Nginx as a reverse proxy for both.

## License
UNLICENSED
