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
- README.md at `artifacts/mobile/README.md` in Azerbaijani.
- **Icon fix for Expo Go (CRITICAL)**: import `useFonts` from `expo-font` (NOT from `@expo-google-fonts/inter`). Import Inter font data separately from `@expo-google-fonts/inter`. Spread BOTH `...Ionicons.font` AND `...MaterialCommunityIcons.font` into the useFonts call. Without this, icons render as empty glyphs on device.
- **DateTimePicker web crash**: `@react-native-community/datetimepicker` does not support web. Using `.native.tsx` / `.web.tsx` platform files so Metro doesn't bundle native picker for web. `DateTimeInput.tsx` re-exports native for TypeScript resolution only.
- Tab bar hidden via `tabBarStyle: { display: 'none' }` in `(tabs)/_layout.tsx`.
- `captureRef` requires `collapsable={false}` on the target View.
- `useColors()` hook type-cast: `(colors as { light: ...; dark: ...; radius: number }).dark`.
- `fontFamily` must go in `style`, NOT as a direct TextInput prop.
- `pointerEvents` as a prop on View/LinearGradient is deprecated in new arch — use `style.pointerEvents` or remove it.
- Use `KeyboardAwareScrollViewCompat` from `@/components/` for web compatibility.

## InvitationCard design pattern
- Full theme gradient background (`theme.cardBg → theme.bg`)
- Left column: large icon circle with themed gradient fill
- Right column: theme pill, title, host row, divider, chips
- Ambient glow shadow beneath card with `theme.accent` color

## InvitationPreview design pattern
- Luxury physical-card aesthetic: outer frame → inner frame → content
- Corner flourish text characters (`✦`) at absolute positions
- OrnamentDivider: dots + diamond between sections
- Crest section: stacked lines above icon ring
- Details in a card block; RSVP seal at the bottom
- Multiple gradient layers for depth

**Why:** Icon fix is critical for Expo Go on device — `useFonts` from `@expo-google-fonts/inter` can silently fail to register vector icon fonts; the canonical `expo-font` version handles this reliably.
