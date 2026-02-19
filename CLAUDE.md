# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start                                    # Dev server at http://localhost:4200/ with live reload
npm run build                                # Production bundle → dist/
npm run watch                                # Rebuild on changes (dev config)
npm test                                     # Karma + Jasmine unit tests (ChromeHeadless)
npm test -- --watch=false --code-coverage    # Single run with coverage report → coverage/
```

Use `ng generate component <name>` to scaffold new components (creates `.ts`, `.html`, `.scss`, `.spec.ts`).

No ESLint config exists — code style is enforced via Prettier (2-space indent, single quotes, 100-char line width, configured in `package.json`).

## Architecture

Eventspire is an **Angular 20 SPA** for planning event-driven travel experiences with AI agent support. It is currently in the UI prototyping phase with mock data.

**App bootstrap**: `src/main.ts` → `app.config.ts` (providers: `provideZoneChangeDetection`, `provideRouter`) → `app.routes.ts`.

**Routing**: All routes redirect to `/experiences` (the only feature implemented). Routes are defined in `src/app/app.routes.ts`.

**Feature structure**: New features go in `src/app/features/<feature-name>/`. Each feature is a standalone component with its own `.html`, `.scss`, and `.spec.ts`.

**State management**: Angular Signals (`signal()`, `computed()`) for local state. NgRx (store, effects, signals, entity) is installed but not yet wired up — intended for future use as features grow.

**UI**: PrimeNG components + Tailwind CSS utility classes. Custom Tailwind theme (primary blue, accent pink) is defined in `tailwind.config.cjs`. Global styles in `src/styles.scss` import Tailwind.

**Planned backend** (per `.github/PROJECT_PLAN.md`): NestJS API + LangChain.js AI agent orchestrator, Supabase (database), BullMQ + Redis (job queues), external APIs (Ticketmaster, Amadeus, Booking.com).
