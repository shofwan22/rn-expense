# React Native – Finance App

React Native personal finance tracker built with Expo + React Native. Offline-first with persisted state, quick entry UX, and a clean dashboard.

## Quick Start

- Install dependencies:

  ```bash
  npm install
  ```

- Start the app:

  ```bash
  npm run start
  ```

- Open on device:
  - iOS simulator: press `i`
  - Android emulator: press `a`
  - Web: press `w`

## Features

- Authentication (mock) with redirect to login until signed in
- Offline-first state with `AsyncStorage` persisted via Zustand
- Transactions: add income/expense with amount, category, note, timestamp
- Categories: manage categories, per-category colors
- Dashboard: donut chart summary with Expenses/Income toggle, legend, currency formatting
- Settings: theme preference (`system | light | dark`), sign out
- Forms: validation with Zod + React Hook Form
- Micro-interactions: haptics on key actions

## App Structure

- Login: `app/(auth)/login.tsx`
- Tabs layout and routes: `app/(tabs)/_layout.tsx`
- Dashboard: `app/(tabs)/dashboard.tsx`
- Transactions: `app/(tabs)/transactions.tsx`
- Categories: `app/(tabs)/categories.tsx`
- Settings: `app/(tabs)/settings.tsx`
- State and helpers: `store/finance.ts`
  - Monthly summary: `store/finance.ts:103`
- Theming hooks: `hooks/use-color-scheme.ts`, `hooks/use-color-scheme.web.ts`
- Themed components: `components/themed-view.tsx`, `components/themed-text.tsx`

## Usage Notes

- Login
  - Enter any valid email + 4+ char password, tap `Continue`
  - Or tap `Continue as demo` to login instantly
- Transactions
  - Toggle Income/Expense and select a category (active chip shows filled color)
  - Use quick amount chips (50/100/200/500) for rapid entry
  - Enter a note, tap `Add`
- Dashboard
  - Toggle `Expenses` / `Income` to view category distribution for the current month
  - Center label shows total; legend lists categories and amounts

## Design & UX

- Active chips and toggles with theme tint and haptics
- Currency formatting via `Intl.NumberFormat`
- Panel-style form with subtle shadow and rounded corners

## Tech Stack

- Expo 54, React 19, React Native 0.81
- Expo Router 6
- Zustand 5 + `@react-native-async-storage/async-storage`
- React Hook Form 7 + Zod 4
- Charts: `react-native-svg` + `d3-shape`
- Haptics: `expo-haptics`

## Scripts

- Start dev server: `npm run start`
- Lint: `npx eslint .`
- Typecheck: `npx tsc --noEmit`

## Troubleshooting

- Dev Menu overlay blocks touches (dimmed screen)
  - Open Dev Menu (iOS: `Cmd + D`, Android: `Cmd/Ctrl + M`), disable Inspector/Performance Monitor, then Reload
- iOS simulator keyboard issues
  - I/O → Keyboard → Toggle Software Keyboard; try disabling “Connect Hardware Keyboard”
- Expo Go compatibility
  - Charts use `react-native-svg` + `d3-shape` (no Skia required) and work in Expo Go

## Notes

- Theme preference override uses `hooks/use-color-scheme.ts` to respect `system | light | dark` from the store
- Auth is mocked; swap with real provider (e.g., Firebase Auth) by replacing `login/logout` in `store/finance.ts`

## License

MIT
