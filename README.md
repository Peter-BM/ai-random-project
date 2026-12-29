# ia-random-project

this project is entirely written by AI

## Node.js

GitHub Actions reads the Node.js version from `package.json`. For local
development, run `nvm install` and `nvm use` from the project root to select
the version in `.nvmrc`.

With NVM for Windows 1.x, run these commands in PowerShell from the project root.

```powershell
$projectNodeVersion = (Get-Content -Raw .nvmrc).Trim()
nvm install $projectNodeVersion
nvm use $projectNodeVersion
```

## Local database

Start PostgreSQL 19.0 with Docker Desktop running. Docker Compose loads the
shared local development settings from `.env.development`.

```sh
docker compose --env-file .env.development up -d --wait
```

Connect to `127.0.0.1:5433` with the database name, username, and password from
`.env.development`. Set `POSTGRES_PORT` in your shell to use another host port.
PostgreSQL uses the credentials when it first initializes the data volume. Data
persists when the container stops or is recreated.

## Tests

Start PostgreSQL with the command above, then run `npm test`. The command builds
the app and runs Vitest, which loads `.env.development`, starts a local Next.js
production server, and sends real HTTP requests. The status test verifies the
response against PostgreSQL.

## Database status API

`GET /api/v1/status` returns HTTP 200 with `status: "ok"` and a `database` object
containing `maxConnections`, `openConnections`, `version`, and `dateTime`.
`openConnections` counts client connections across the PostgreSQL instance,
including idle connections. `dateTime` is the database's current time in UTC
ISO 8601 format. If the database check fails, the route returns HTTP 503 with
`status: "unavailable"`.

## Pre-commit checks

Run `npm ci` after cloning to install dependencies and enable the Git hook.
Before each commit, ESLint checks staged JavaScript and TypeScript files, and
Prettier checks staged files it supports. Fix lint errors and use
`npm run format` to fix formatting issues, then stage the fixes and retry the
commit.
