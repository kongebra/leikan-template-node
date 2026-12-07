# Frontend

Next.js-app for TrønderLeikan.
Starter på `http://localhost:3000` med `npm run dev -w @leikan/web` fra repo-roten.
Appen trenger API-et i `apps/api` på `http://localhost:5080` (overstyres med `API_BASE_URL`).

Admin-panelet under `/admin` krever innlogging med e-post og passord.
Lokalt seedes brukeren `admin@leikan.local` med passord `Password1!`.
Brukerne ligger i SQLite i `data/auth.db` (overstyres med `AUTH_DATABASE_PATH`).

Utenfor utviklingsmodus må `BETTER_AUTH_SECRET` være satt.
Oppsett for hele repoet står i [rot-README](../../README.md).
