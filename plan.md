# Plan to Convert SvelteKit Project to React (Next.js)

This plan outlines the steps to convert the existing SvelteKit "Sverdle" demo project to a React application using **Next.js**. Next.js is chosen because it matches SvelteKit's full-stack capabilities (Server Components, Server Actions, API routes), which are essential for the "Sverdle" game logic that requires server-side validation and secrets.

## 1. Project Initialization & Setup

- [ ] **Backup**: Move existing SvelteKit files (`src`, `static`, `*.config.js`, `*.json`) to `svelte-source/` to preserve reference.
- [ ] **Initialize Next.js App**: Create a new Next.js project in the root directory.
  ```bash
  npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
  ```
- [ ] **Dependencies**: Install necessary dependencies:
  - `clsx`, `tailwind-merge` (for dynamic classes).
  - `framer-motion` (for animations, replacing Svelte spring).
  - `canvas-confetti` (or `react-confetti`).
  - `@types/node` (dev dependency).

## 2. Asset & Utility Migration

- [ ] **Static Assets**: Copy contents of `static/` to `public/`.
- [ ] **Images**: Copy `src/lib/images/` to `public/images/`.
- [ ] **Global CSS**: Port minimal setup from `src/routes/layout.css` to `app/globals.css` (mainly theme variables).
- [ ] **Game Logic**: Copy `src/routes/sverdle/game.ts` and `src/routes/sverdle/words.server.ts` to `app/lib/game/`.
  - _Note_: Ensure strict typing (replace any implicit types).

## 3. Component Migration

Convert Svelte components to React components using **Tailwind CSS** for all styling (no CSS modules).

- [ ] **Header**: Convert `src/routes/Header.svelte` -> `components/Header.tsx`.
  - Refactor `<style>` to Tailwind classes.
- [ ] **Counter**: Convert `src/routes/Counter.svelte` -> `components/Counter.tsx`.
  - Replace Svelte `spring` motion with `framer-motion` `useSpring` or `motion.div`.
  - Refactor `<style>` to Tailwind classes.
- [ ] **Icons/Images**: Update image imports to use Next.js `<Image />`.

## 4. Routing & Layout Migration

- [ ] **Root Layout**: Convert `src/routes/+layout.svelte` -> `app/layout.tsx`.
  - Include `Header` and global styles here.
- [ ] **Home Page**: Convert `src/routes/+page.svelte` -> `app/page.tsx`.
- [ ] **About Page**: Convert `src/routes/about/+page.svelte` -> `app/about/page.tsx`.

## 5. Sverdle Game Migration (Complex)

The Sverdle game uses `+page.server.ts` for logic. In Next.js, we will use **Server Actions**.

- [ ] **Game Logic**: Ensure `Game` class in `game.ts` works in the Node.js environment (it should, as it's just TS).
- [ ] **Server Actions**: Create `app/sverdle/actions.ts`.
  - Implement `enter`, `restart`, `update` functions.
  - Use `next/headers` (cookies) to read/write the game state cookie, mirroring `+page.server.ts`.
- [ ] **Page Component**: Create `app/sverdle/page.tsx` (Server Component).
  - Load game state from cookies.
  - Pass data to a client component for interaction.
- [ ] **Interactive Client Component**: Create `app/sverdle/SverdleGame.tsx`.
  - Handle keyboard inputs and visual state.
  - Call Server Actions (`enter`, `update`, `restart`) on interaction.
  - Use `useFormStatus` or `useTransition` for loading states.
- [ ] **How to Play**: Convert `src/routes/sverdle/how-to-play/+page.svelte` -> `app/sverdle/how-to-play/page.tsx`.

## 6. Testing

- [ ] **E2E Tests**: Copy `e2e/` folder.
  - Update `playwright.config.ts` to point to the Next.js dev server port (usually 3000).
  - Update selectors in tests if class names or HTML structure changed slightly.
  - Run tests to verify feature parity.

## 7. Cleanup

- [ ] Remove Svelte configuration files.
- [ ] Ensure `package.json` scripts are updated.

## Key Decisions

- **Styling**: Tailwind CSS for everything. No CSS modules or scoped `<style>`.
- **Animations**: `framer-motion` to replicate Svelte physics.
- **Typing**: Strict TypeScript. Use `type` aliases (not interfaces) as requested.
- **Structure**: Next.js App Router with Server Actions for game logic.
