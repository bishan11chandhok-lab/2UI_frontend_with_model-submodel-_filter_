# Stokes

Stokes is a responsive automotive aftermarket website with a product catalogue, vehicle-fitment information, contact forms, and an admin dashboard.

## Features

- Product and company pages covering steering and suspension, shock absorbers, filters, air suspension, brakes, engine components, and related categories.
- Product and OEM-number search, vehicle compatibility information, and a vehicle selection flow.
- Contact and newsletter forms.
- English, German, French, Spanish, and Arabic language options.
- Admin sign-in and dashboard for managing parts, viewing inquiries and newsletter subscribers, updating inquiry statuses, and editing translations.
- Express API with PostgreSQL support and a local JSON fallback for development.

## Requirements

- Node.js 18 or newer
- npm
- PostgreSQL only if you want to use a PostgreSQL database; it is not required for local development.

## Run locally

From the project directory:

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000). The server serves the website and API from the same port.

By default, the app uses `db/local-dev-db.json` as its local development database and initializes sample data automatically. The local database file is updated as the app is used.

To check that the server is ready, open [http://localhost:3000/api/health](http://localhost:3000/api/health). The response includes the active database mode.

## Configuration

Environment variables are optional for a local run. To configure them, copy `.env.example` to `.env` and edit the values:

| Variable | Purpose | Default |
| --- | --- | --- |
| `PORT` | HTTP port | `3000` |
| `JWT_SECRET` | Secret used to sign admin login tokens | Development fallback in `server.js` |
| `DATABASE_URL` | PostgreSQL connection string | Empty; uses local JSON storage |
| `ADMIN_EMAIL` | Email for the initial admin account | `admin@stokes.com` |
| `ADMIN_PASSWORD` | Password for the initial admin account | `StokesAdmin2026!` |

When `DATABASE_URL` points to a reachable PostgreSQL database, the app creates the schema from `db/schema.sql` and seeds initial admin and parts data if those tables are empty. If PostgreSQL is not configured or unavailable, the app falls back to the local JSON database.

The seeded development admin credentials are:

- Email: `admin@stokes.com`
- Password: `c:\Users\HP\Downloads\final_make_model_submodel.xlsx`

Sign in at [http://localhost:3000/admin-login.html](http://localhost:3000/admin-login.html). Change the development credentials and JWT secret before using the app outside a local development environment.

To initialize/seed the database separately:

```bash
npm run db:seed
```

The homepage vehicle selector uses `make_model_year_submodel.xlsx`. After updating that workbook, regenerate its JSON data with:

```bash
npm run vehicles:import
```

## Main pages

- `index.html` — home page and product catalogue
- `vehicle-compatibility.html` — vehicle compatibility information
- `part-availability.html` — availability and stock information
- `contact-form.html` and `contact-info.html` — contact options
- `admin-login.html` and `admin.html` — admin sign-in and dashboard

Additional pages provide product-category, quality, technology, and company information.

## API overview

- `GET /api/health` — service and database status
- `GET /api/parts` — list/search catalogue parts
- `POST /api/inquiries` and `POST /api/newsletter` — submit public forms
- `/api/auth/*` — admin authentication
- Admin-authenticated endpoints manage parts, inquiries, subscribers, and translations.

The admin API uses a bearer token returned by `POST /api/auth/login`.
