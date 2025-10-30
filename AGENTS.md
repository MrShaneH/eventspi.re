# Repository Guidelines

## Project Structure & Module Organization
Eventspire is an Angular workspace. Application code lives in `src/app`, grouped by feature folders (components with their templates, styles, and `*.spec.ts` test files). Global bootstrap logic is in `src/main.ts`, with shared styling in `src/styles.scss`. Static assets served as-is belong in `public/`. Project-wide build and lint settings are defined in `angular.json` and TypeScript configs under the repo root.

## Build, Test, and Development Commands
- `npm install` – install Angular CLI tooling and dependencies.
- `npm start` – run `ng serve` with live-reload dev server at http://localhost:4200/.
- `npm run build` – produce an optimized production bundle in `dist/`.
- `npm run watch` – rebuild on source changes using the development configuration.
- `npm test` – execute Karma + Jasmine unit suite with ChromeHeadless.

## Coding Style & Naming Conventions
Use TypeScript with Angular style guide conventions: PascalCase for components/services (`UserCardComponent`), camelCase for members, and SCREAMING_SNAKE_CASE for global constants. Keep component folders cohesive (`component.ts`, `.html`, `.scss`, `.spec.ts`). Prettier enforces 2-space indentation, single quotes, and 100-character line width (`package.json` config). Style sheets should prefer SCSS nesting sparingly and align with Angular component-scoped styles.

## Testing Guidelines
Unit tests belong beside implementation in `*.spec.ts` files and use Angular TestBed for setup. Add new tests alongside new features; focus on view-model interactions rather than DOM snapshots. Run `npm test -- --watch=false --code-coverage` before submitting to populate `coverage/` and ensure meaningful expectations. Follow descriptive `should...` spec names mirroring the behavior under test.

## Commit & Pull Request Guidelines
Commits in this repo use short, imperative summaries (`connect to api`, `return user from api`). Follow that tone and scope: one logical change per commit. Before opening a PR, sync with `main`, describe the change, risks, and testing results, and link any Jira/GitHub issue. Include screenshots or terminal output when modifying UI or CLI flows. Ensure the PR passes CI, includes updated tests, and flags configuration changes that require deployment updates.
