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

## Critical Package Versions (must match Expo SDK)
- `@react-native-community/datetimepicker@8.4.4` (not 9.x)
- `expo-sharing@14.0.8` (not 57.x)
- `react-native-view-shot@4.0.3` (not 5.x)

## Key Decisions

- App name: **Manitation**. All UI strings are in Azerbaijani.
- **Icon fix for Expo Go**: spread `...Ionicons.font` into `useFonts` in `_layout.tsx`. Without this, icons don't appear on device.
- **DateTimePicker web crash**: `@react-native-community/datetimepicker` does not support web. Using `.native.tsx` / `.web.tsx` platform files so Metro doesn't bundle native picker for web. `DateTimeInput.tsx` re-exports native for TypeScript resolution only.
- Tab bar hidden via `tabBarStyle: { display: 'none' }` in `(tabs)/_layout.tsx`.
- `captureRef` requires `collapsable={false}` on the target View.
- `useColors()` hook type-cast: `(colors as { light: ...; dark: ...; radius: number }).dark`.
- `fontFamily` must go in `style`, NOT as a direct TextInput prop.
- Use `KeyboardAwareScrollViewCompat` from `@/components/` for web compatibility.

**Why:** Icon fix is critical for Expo Go on device — without `...Ionicons.font` in useFonts, icons render as empty boxes. DateTimePicker web crash fixed with platform-specific files.
