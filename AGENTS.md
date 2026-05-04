# Repository Guidelines

## Project Structure & Module Organization

This is a mobile-only Expo Router app. Tab routes live in `src/app/(tabs)/`: `index.tsx` is the Tools tab and `settings.tsx` is the Settings tab. Root stack screens and nested route stacks live under `src/app/`, such as `src/app/feed-calculator/`. Shared UI belongs in `src/components/`, hooks in `src/hooks/`, and theme constants in `src/constants/theme.ts`. Static images and native app icons live under `assets/`. There is currently no dedicated test directory.

## Build, Test, and Development Commands

- `npm install`: install dependencies from `package-lock.json`.
- `npm start`: start Expo for interactive mobile development.
- `npm run ios`: start the app on the iOS simulator.
- `npm run android`: start the app on an Android emulator or device.
- `npm run format`: format project files with Prettier.
- `npm run lint`: run Expo ESLint checks.
- `npx tsc --noEmit`: run TypeScript validation without producing build output.

There is intentionally no web script or web configuration; keep changes focused on iOS and Android.

## Coding Style & Naming Conventions

Use TypeScript and React function components. Keep route files in `src/app/` and shared code out of routes unless it is screen-specific. Prefer path aliases such as `@/components/themed-text` over long relative imports. Use kebab-case for new file names, for example `feed-calculator.tsx` or `tool-card.tsx`. Match the existing style: two-space indentation, single quotes, semicolons, and `StyleSheet.create` for reusable React Native styles.

## Testing Guidelines

No test framework is configured yet. For now, validate changes with `npm run format`, `npm run lint`, and `npx tsc --noEmit`. When adding tests, prefer colocated `*.test.ts` or `*.test.tsx` files near the code under test, and add an `npm test` script in `package.json`.

## Commit & Pull Request Guidelines

The current Git history only contains `Initial commit`, so there is no established convention. Use short imperative commit messages, for example `Add feed calculator route` or `Remove web support`. Pull requests should include a concise summary, the commands run for verification, linked issues when relevant, and screenshots or simulator captures for visible UI changes.

## Agent-Specific Instructions

Do not reintroduce web-only files, scripts, or dependencies. Avoid editing generated Expo files under `.expo/`. Preserve existing user changes in the working tree and keep edits scoped to the requested feature or documentation update. Back buttons should not show text labels; configure stack navigators with `headerBackButtonDisplayMode: 'minimal'`. Run `npm run format` after editing files, then run the usual lint and TypeScript checks.
