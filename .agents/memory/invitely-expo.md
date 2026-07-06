---
name: Manitation Expo App
description: Azerbaijani invitation creator & sharer mobile app (formerly Invitely), Expo frontend-only with AsyncStorage persistence
---

## Architecture

- Frontend-only: no backend API. All data in AsyncStorage via `InvitationsContext`.
- Stack navigation (no tab bar — single hidden tab group, Stack for create/preview).
- 5 themes (Azerbaijani names): Bayram, Toy, Ad Günü, Korporativ, Bağça — defined in `constants/themes.ts`.
- Share: `captureRef` (react-native-view-shot) → `expo-sharing shareAsync` as PNG on native. Web: `navigator.share` / clipboard text fallback.
- Splash animation: `SplashAnimation` component mounted as absolute overlay in `_layout.tsx`, removed via `onFinish` state. Uses `react-native-reanimated` with `runOnJS(onFinish)` in withTiming callback.

## Key Decisions

- App name: **Manitation** (was Invitely). All UI strings are in Azerbaijani.
- Tab bar hidden via `tabBarStyle: { display: 'none' }` in `(tabs)/_layout.tsx`. Root Stack registers `create` and `preview/[id]`.
- `captureRef` requires `collapsable={false}` on the target View — already set in `preview/[id].tsx`.
- `useColors()` hook required a type-cast fix: `(colors as { light: ...; dark: ...; radius: number }).dark`.
- `fontFamily` must go in `style`, NOT as a direct TextInput prop.
- Use `KeyboardAwareScrollViewCompat` from `@/components/` (not raw import) for web compatibility.
- UUID: `Date.now().toString() + Math.random().toString(36).substring(2, 9)`.

**Why:** Frontend-only + AsyncStorage for simplicity; image sharing chosen so recipients see a beautiful visual card, not plain text.
