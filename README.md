# Pull Aggro

Gaming community site at **pullaggro.com**. Built from the Outkry codebase with Pull Aggro branding, Electrolize font, neon blue theme, and a gaming-focused menu.

## Run locally (localhost:3000)

```bash
npm install
npm run dev
```

Open **http://localhost:3000**.

## Environment (.env)

Your `.env` already has:

- `DATABASE_URL` – PostgreSQL (e.g. Railway)
- `SMTP_*` – Email for notifications

Optional:

- `ADMIN_EMAIL` – If set, only this email can access the admin panel. If unset, any user with `isAdmin` in the DB can access admin.
- `NEXT_PUBLIC_SITE_URL` – Used for links in emails (e.g. `http://localhost:3000` for local).

## Database and seed

1. Run migrations (or push schema):
   ```bash
   npm run db:push
   ```
2. Seed menu sections and categories (Latest + Community with all game genres):
   ```bash
   npm run seed
   ```
   Or from the admin panel (after logging in as admin): use the **Seed categories** action in the Categories tab.

Until categories are seeded, the sidebar still shows the full menu from config; posting and following categories will work once the DB has those category rows.

## Assets

Place in `public/`:

- `logo.png` – Site logo (sidebar and branding)
- `background.jpg` – Background image

## Menu structure

- **Latest**: Featured News → Latest News, Latest Videos, Trending Discussions  
- **Community**: RPG, MMORPG, Shooter, Action & Adventure, Strategy, Simulation, Survival, Sports, Racing, Fighting, Indie Games (each with sub-links as in your spec).

## Features

- Same as Outkry: auth (login/register), user profiles and stats, category follow, posts with voting, saves, connections feed, announcements, full admin (users, sections, categories, posts, announcements, settings).
- Image uploads are not configured yet; you can add Vercel Blob later and wire it into the posts API.
