<p align="center">
  <img src="assets/bytelens_logo.jpg" alt="Bytelens — Digital Photography &amp; Videography Platform" width="220" />
</p>

<h1 align="center">Bytelens</h1>

<p align="center">
  Digital Photography &amp; Videography Marketplace — Web SPA, Midtrans Snap Payment Gateway, Supabase Cloud, and Discord Bot v14 Automation.
</p>

<p align="center">
  <a href="https://bytelens.codeproject.site/">Live Demo</a> &middot;
  <a href="CHANGELOG.md">Changelog</a>
</p>

---

## Overview

**Bytelens** connects independent photographers and videographers with buyers and service clients in one platform. Creators publish watermark-protected photography, organize private originals in **My Vault**, and offer visual services backed by automated **Midtrans** checkout and **Discord** ticketing.

## Core Features

- **Curated Photography Marketplace**: Browse blurred previews in the gallery and inspect frames with dynamic watermark protection before purchasing the original file.
- **My Vault (Personal Storage)**: Private creator vault backed by Supabase Storage (`vault-photos`) and PostgreSQL (`vault_photos`), supporting search, multi-select, deletion, and direct listing to the marketplace.
- **Service Listings & Creator Profiles**: Photographers and videographers publish service packages, manage profile bios, link external portfolios/socials, and receive direct client messages.
- **Instant Payments (Midtrans Snap)**: Supports QRIS, Virtual Accounts (BCA, Mandiri, BNI, BRI), and e-Wallets via `/api/create-transaction`, with server-side webhook verification at `/api/payment-notification`.
- **Discord Bot Automation (Discord.js v14)**:
  - Structured service ticketing system and storefront setup (`/setup-storefront`, `/setup-perks`, `/closeticket`).
  - Admin-only `/createinvoice` slash command inside ticket channels generating unique `BL-<timestamp>-<hex>` Midtrans invoices.
  - Real-time payment confirmation via Supabase Realtime (`transactions` table) with automatic **Exclusive** buyer role assignment.
- **Editorial Dark / Light Interface**: Monochrome darkroom and warm stone-paper UI with uniform inline SVG icons and responsive desktop/mobile layout.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | HTML5, Vanilla JavaScript (modular `js/`), Tailwind CSS |
| Backend API | Node.js, Express.js v5 (`server.js`, `src/api/`) |
| Bot Engine | Discord.js v14 (`src/bot/`) |
| Database & Auth | Supabase (PostgreSQL with RLS, Auth, Storage, Realtime) |
| Payment Gateway | Midtrans Snap SDK (`midtrans-client`) |

## Project Structure

```text
bytelens-web/
├── index.html              # Main web application (SPA)
├── changelog.html          # Public release notes page
├── server.js               # Entry point (Express API + Discord Bot)
├── css/styles.css          # Custom animations, scrollbars, vault states
├── js/                     # Modular frontend scripts (auth, gallery, myvault, payment, chat, profile, upload, theme)
├── assets/                 # Official logo, icon mark, and gallery media
└── src/
    ├── api/                # REST endpoints (/api/create-transaction, /api/discord/create-invoice, /api/payment-notification)
    ├── bot/                # Discord slash commands and event handlers
    ├── config/             # Supabase, Midtrans, and guild constants
    ├── services/           # Payment and Discord ticketing services
    └── utils/              # Logging utilities
```

## Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/gnarlyaxx/bytelens-web.git
   cd bytelens-web
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env` file in the project root (never commit secrets):
   ```env
   # Supabase
   SUPABASE_URL=your_supabase_url
   SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

   # Midtrans
   MIDTRANS_SERVER_KEY=your_midtrans_server_key
   MIDTRANS_CLIENT_KEY=your_midtrans_client_key
   MIDTRANS_IS_PRODUCTION=false

   # Discord Bot
   DISCORD_BOT_TOKEN=your_bot_token
   DISCORD_CLIENT_ID=your_client_id
   DISCORD_GUILD_ID=your_guild_id
   ```

4. **Deploy Discord slash commands (optional, first setup)**
   ```bash
   npm run deploy-commands
   ```

5. **Run the server**
   ```bash
   npm run dev
   ```
   The web app and REST API start at `http://localhost:3000`.

## Authors

- **[gnarlyaxx](https://github.com/gnarlyaxx)** — Owner / Lead Developer
- **[Bilal](https://github.com/biaro1)** — Collaborator / Frontend Developer

---
Built for Entrepreneurship EXPO 2026.
