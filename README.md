# ia-random-project

this project is entirely written by AI

## Tests

Run `npm test` to build the app and run the Vitest smoke tests against a local
production server. The tests verify that `/` returns HTTP 200 with the home page
message and that an unknown URL returns HTTP 404.

## Pre-commit checks

Run `npm ci` after cloning to install dependencies and enable the Git hook.
Before each commit, ESLint checks staged JavaScript and TypeScript files, and
Prettier checks staged files it supports. Fix lint errors and use
`npm run format` to fix formatting issues, then stage the fixes and retry the
commit.
