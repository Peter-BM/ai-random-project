# Project guide

- Follow GitHub Flow. Switch to `main` and fast-forward it from `origin/main` before creating a branch for each change. Open a pull request into `main`. After the pull request is merged, delete both the local and remote feature branches.
- The project uses the Next.js App Router with JavaScript and plain CSS. Routes and layouts live in `app/`.
- Install dependencies with `npm ci`, run locally with `npm run dev`, and verify changes with `npm run build`.
- Every route must have an end-to-end test that makes an HTTP request to a running Next.js server. Run the tests with real PostgreSQL available and exercise each route's database operations against it without mocks.
