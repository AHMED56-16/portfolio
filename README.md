# Muhammad Ahmed Raza — Portfolio (MERN)

A full-stack portfolio site: React frontend, Express/Node backend, MongoDB
database. Projects and achievements live in the database, not hardcoded in
the code — you can add, edit, or delete them anytime from a built-in admin
panel without touching a single file.

Design: a "PCB datasheet" theme — copper/teal accents, monospace headers,
an oscilloscope-style hero readout — built around embedded-systems/hardware
work rather than a generic template.

## Folder structure

```
portfolio/
  server/     Express + MongoDB API
  client/     React (Vite) frontend
```

## 1. Requirements

- Node.js 18+ installed
- A MongoDB database — either:
  - Local MongoDB (`mongodb://127.0.0.1:27017`), or
  - A free MongoDB Atlas cluster (atlas.mongodb.com) — copy its connection string

## 2. Backend setup

```bash
cd server
npm install
cp .env.example .env
```

Open `.env` and set:
- `MONGODB_URI` — your local or Atlas connection string
- `ADMIN_PASSCODE` — a password only you know (used to unlock the admin panel)

Seed the database with your resume content (one-time, safe to re-run):

```bash
npm run seed
```

Start the server:

```bash
npm run dev
```

It runs on `http://localhost:5000`. Visit `http://localhost:5000/api/health`
to confirm it's working.

## 3. Frontend setup

In a new terminal:

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173` — your portfolio is live.

## 4. Editing content later — no code required

Go to `http://localhost:5173/#admin`, enter the passcode you set in
`server/.env`, and you can:
- Add a new project
- Edit an existing project's text, tags, or order
- Delete a project

Changes save straight to MongoDB and show up immediately on the site.

Achievements (Leadership section) currently use the same CRUD routes on the
backend (`/api/achievements`) — the admin UI covers projects for now; you
can extend the same `Admin.jsx` pattern for achievements, or edit
`server/seed.js` and re-run `npm run seed` if that's easier.

## 5. Editing content by changing code (optional)

If you'd rather just edit text directly:
- Resume-derived starting content lives in `server/seed.js`
- Section copy (About text, hero description, etc.) lives directly in the
  matching component under `client/src/components/`

## 6. Deploying it live (when you're ready)

- **Backend**: Render, Railway, or Fly.io all have free tiers that run
  Node + connect to MongoDB Atlas easily.
- **Frontend**: Vercel or Netlify — run `npm run build` in `client/` and
  deploy the `dist/` folder, or connect the repo directly.
- Update `client/.env`'s `VITE_API_URL` and `server/.env`'s `CLIENT_ORIGIN`
  to your live URLs once deployed.

## Notes

- The admin passcode is a simple shared-secret check meant for a personal
  single-admin site — good enough for your own portfolio, not meant for a
  multi-user product.
- Contact section links directly to:
  - Email: muhammadahmedraza445@gmail.com
  - LinkedIn: linkedin.com/in/muhammad-ahmed-raza-a16b2a2b3
"# portfolio" 
