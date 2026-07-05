---
name: Invitely Expo App
description: Invitation creator & sharer mobile app built with Expo (frontend-only, AsyncStorage persistence)
---

## Architecture

- Frontend-only: no backend API used. All data in AsyncStorage via `InvitationsContext`.
- Stack navigation (no tab bar — single hidden tab group for root route, Stack for create/preview).
- 5 themes: celebration, wedding, birthday, corporate, garden — defined in `constants/themes.ts`.
- Share: React Native's `Share.share()` on native; `navigator.share` / `navigator.clipboard` on web.

## Key Decisions

- Tab bar hidden via `tabBarStyle: { display: 'none' }` in `(tabs)/_layout.tsx`. Root Stack registers `create` and `preview/[id]` screens.
- `useColors()` hook required a type-cast fix to support `dark` key: `(colors as { light: ...; dark: ...; radius: number }).dark`.
- `fontFamily` must be in `style` prop, NOT as a direct TextInput prop — TypeScript catches this.
- Use `KeyboardAwareScrollViewCompat` from `@/components/` (not `KeyboardAwareScrollView` directly) for web compatibility.
- UUID generation: `Date.now().toString() + Math.random().toString(36).substring(2, 9)`.

**Why:** Frontend-only + AsyncStorage was chosen because the user didn't request backend persistence. Avoids complexity of OpenAPI/codegen for first build.
