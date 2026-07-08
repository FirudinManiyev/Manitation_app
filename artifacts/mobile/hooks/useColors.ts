import colors from '@/constants/colors';

/**
 * Returns the dark design tokens.
 *
 * Manitation is a dark-themed app — we always return the dark palette
 * regardless of the device's system color scheme. This ensures consistent
 * appearance in both Expo Go and standalone builds across all devices.
 */
export function useColors() {
  const palette = (colors as { light: typeof colors.light; dark: typeof colors.light; radius: number }).dark;
  return { ...palette, radius: colors.radius };
}
