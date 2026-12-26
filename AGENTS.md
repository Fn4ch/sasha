# Repository Guidelines

## Project Structure & Module Organization

This Nuxt 3 application uses Vue 3, TypeScript, and server-side rendering. `app.vue` wraps each page with the site header and footer. Routes live in `pages/`, including `index.vue`, `product/[id].vue`, and `privacy-policy.vue`.

- Keep Feature Slised Design structure
- be breef
- Use scss and BEM for styles


## Build & Development Commands

Use Yarn 1.22.22 from the repository root.

- `yarn install --frozen-lockfile` installs locked dependencies and runs Nuxt preparation.
- `yarn dev` starts the local development server.
- `yarn eslint .` runs ESLint with the generated Nuxt configuration.
- `yarn build` creates the production server bundle. Run `yarn preview` to inspect it locally.
- `yarn generate` prerenders static pages. Static hosting requires a separate server for `POST /api/submit`.

## Coding Style & Naming

Use two-space indentation, single-quoted TypeScript strings, and Vue `<script setup lang="ts">`. Name components in PascalCase (`ProductCard.vue`) and composables in camelCase with a `use` prefix (`useProduct.ts`). Follow existing `index.ts` exports when exposing shared components.

## Testing Guidelines

The repository has no configured test runner, test naming convention, or coverage threshold. Run lint and a production build before submitting changes. Check affected routes on desktop and mobile. For product changes, open a card and reload its detail URL to verify server rendering.

## Configuration & Secrets

Set `VITE_S3_URL` in the ignored `.env` file for remote images. Keep `MAX_BOT_ACCESS_TOKEN` and `MAX_CHAT_ID` server-side. Use a test chat when verifying notifications.

## Commits & Pull Requests

Follow the recent history with short Russian commit subjects describing one change, such as `обновлены отступы карточки товара`. In the pull request, summarize the change, link any related issue, and list checks performed. Include desktop and mobile screenshots for visual changes.
