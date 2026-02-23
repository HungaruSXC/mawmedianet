# MAW Media Networks Website

## Overview

This is a modern, startup-style corporate website for **MAW Media Networks**, a media-tech company built on three pillars: Media & Broadcasting, Hybrid Campaign & Advertising, and Event Management. The site is a single-page landing page with smooth animations, gradient accents, and a premium dark theme aesthetic (inspired by Stripe/Notion/Webflow). It includes sections for services, experience/portfolio, team profiles, and a contact form that stores messages in a PostgreSQL database and optionally sends email notifications via Resend.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework:** React 18 with TypeScript, bundled via Vite
- **Routing:** Wouter (lightweight client-side router) — currently just `/` (Landing) and a 404 fallback
- **Styling:** Tailwind CSS with CSS variables for theming (dark navy/charcoal theme with electric purple and cyan accents)
- **UI Components:** shadcn/ui (new-york style) built on Radix UI primitives, stored in `client/src/components/ui/`
- **Animations:** Framer Motion for scroll-triggered fade/slide animations
- **Forms:** React Hook Form with Zod validation via `@hookform/resolvers`
- **State Management:** TanStack React Query for server state (mutations for contact form)
- **Fonts:** Outfit (display headings) and DM Sans (body text) via Google Fonts
- **Path aliases:** `@/` → `client/src/`, `@shared/` → `shared/`, `@assets/` → `attached_assets/`

### Backend
- **Runtime:** Node.js with Express 5
- **Language:** TypeScript, executed via `tsx` in dev, compiled with esbuild for production
- **API:** Single REST endpoint `POST /api/contact` for contact form submissions
- **API Contract:** Shared route definitions in `shared/routes.ts` using Zod schemas — both client and server reference the same validation schemas
- **Static Serving:** In production, serves the Vite-built `dist/public/` directory with SPA fallback

### Shared Code (`shared/`)
- **`schema.ts`:** Drizzle ORM table definitions and Zod insert schemas (single `contact_messages` table)
- **`routes.ts`:** API route definitions with paths, methods, input/output Zod schemas — acts as a typed API contract between frontend and backend

### Database
- **ORM:** Drizzle ORM with PostgreSQL dialect
- **Database:** PostgreSQL via `node-postgres` (pg) pool
- **Connection:** Uses `DATABASE_URL` environment variable
- **Schema push:** `npm run db:push` uses drizzle-kit to push schema to database
- **Migrations:** Output to `./migrations/` directory

### Build Process
- **Dev:** `tsx server/index.ts` with Vite dev server middleware (HMR enabled)
- **Production build:** `script/build.ts` runs Vite build for client, then esbuild for server (outputs to `dist/`)
- **Server bundling:** Allowlisted dependencies are bundled into the server output to reduce cold start syscalls

## External Dependencies

### Required Services
- **PostgreSQL Database:** Required. Connection via `DATABASE_URL` environment variable. The app will crash on startup without it.
- **Resend (Email):** Optional. If `RESEND_API_KEY` environment variable is set, contact form submissions trigger an email to `mawmedia.adamidea@gmail.com`. If not set, emails are silently skipped.

### Key npm Packages
- `express` v5 — HTTP server
- `drizzle-orm` + `drizzle-kit` — Database ORM and migrations
- `drizzle-zod` — Generate Zod schemas from Drizzle tables
- `zod` — Schema validation (shared between client and server)
- `resend` — Email delivery service
- `framer-motion` — Animation library
- `react-hook-form` — Form handling
- `@tanstack/react-query` — Async state management
- `wouter` — Client-side routing
- `connect-pg-simple` — PostgreSQL session store (available but not actively used yet)
- Full suite of `@radix-ui` primitives via shadcn/ui component library