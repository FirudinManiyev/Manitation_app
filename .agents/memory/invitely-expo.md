---
name: Manitation Expo App
description: Azerbaijani invitation creator & sharer mobile app, Expo frontend-only with AsyncStorage persistence
---

## Architecture

- Frontend-only: no backend API. All data in AsyncStorage via `InvitationsContext`.
- Stack navigation (no tab bar — single hidden tab group, Stack for create/preview).
- 11 themes (Azerbaijani names): Bayram, Toy, Ad Günü, İldönümü, Toplanış, Mezuniyyət, Bağça, Korporativ, Vida, Yeni İl, Körpə Ziyafəti — defined in `constants/themes.ts`.
- Share: `captureRef` (react-native-view-shot@4.0.3) → `expo-sharing@14.x shareAsync` as PNG on native. Web: `navigator.share` / clipboard text fallback.
- Splash animation: `SplashAnimation` component mounted as absolute overlay in `_layout.tsx`, removed via `onFinish` state. Uses `react-native-reanimated` with `runOnJS(onFinish)` in withTiming callback.
- Date/time input: platform-specific files — `DateTimeInput.native.tsx` (native picker), `DateTimeInput.web.tsx` (TextInput fallback), `DateTimeInput.tsx` (TypeScript re-export only).

## Critical Package Versions (must match Expo SDK 54)
- `@react-native-community/datetimepicker@8.4.4` (not 9.x)
- `expo-sharing@14.0.8` (not 57.x)
- `react-native-view-shot@4.0.3` (not 5.x)

## Key Decisions

- App name: **Manitation**. All UI strings are in Azerbaijani. Author: Firudin Maniyev.
- Root `README.md` at workspace root for GitHub. App-level `README.md` at `artifacts/mobile/README.md`.
- **FORCED DARK THEME**: `useColors()` always returns `colors.dark` — NO `useColorScheme()`. Also `app.json` has `"userInterfaceStyle": "dark"`. This ensures consistent appearance in Expo Go regardless of device light/dark mode setting.
- **Icon fix for Expo Go (CRITICAL)**: 
  1. Import `useFonts` from `expo-font` (NOT from `@expo-google-fonts/inter`). Import Inter font data separately.
  2. Spread BOTH `...Ionicons.font` AND `...MaterialCommunityIcons.font` into the useFonts call.
  3. `metro.config.js` MUST set `config.resolver.unstable_enableSymlinks = true` — pnpm stores fonts in `.pnpm/.../Fonts/Ionicons.ttf` (symlinked) and Metro won't find them without this.
  4. Metro config EXTENDS defaults (don't replace): `config.watchFolders = [monorepoRoot, ...(config.watchFolders || [])]` and similarly for `nodeModulesPaths`.
- **DateTimePicker web crash**: `@react-native-community/datetimepicker` does not support web. Using `.native.tsx` / `.web.tsx` platform files so Metro doesn't bundle native picker for web. `DateTimeInput.tsx` re-exports native for TypeScript resolution only.
- Tab bar hidden via `tabBarStyle: { display: 'none' }` in `(tabs)/_layout.tsx`.
- `captureRef` requires `collapsable={false}` on the target View.
- `fontFamily` must go in `style`, NOT as a direct TextInput prop.
- `pointerEvents` as a prop on View/LinearGradient is deprecated in new arch — remaining warning in browser console is from a third-party library (not our code).
- Use `KeyboardAwareScrollViewCompat` from `@/components/` for web compatibility.

## InvitationCard design pattern
- Full theme gradient background (`theme.cardBg → theme.bg`)
- Left column: large icon circle with themed gradient fill + border ring
- Right column: theme pill, title, host row, divider, chips
- Ambient glow shadow beneath card with `theme.accent` color

## InvitationPreview design pattern
- Luxury physical-card aesthetic: outer frame → inner frame → content
- Corner flourish text characters (`✦`) at absolute positions
- OrnamentDivider: dots + diamond between sections
- Crest section: stacked lines above icon ring (double ring + gradient)
- Details in a card block; RSVP seal at the bottom
- Multiple gradient layers for depth

**Why:** 
- Icon fix: pnpm symlinks require `unstable_enableSymlinks: true` in Metro for TTF font files to resolve on native device; web uses SVG so it works without this.
- Forced dark: `useColorScheme()` returns 'light' on many devices; without forcing dark, the app shows a white/light theme that doesn't match the premium dark design.
