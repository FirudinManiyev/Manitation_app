/**
 * Semantic design tokens — deep plum + warm gold palette for Invitely.
 * Both light and dark modes defined. useColors() picks the right one automatically.
 */

const colors = {
  light: {
    text: '#1A0F2E',
    tint: '#7C3AED',
    background: '#FAF7FF',
    foreground: '#1A0F2E',
    card: '#FFFFFF',
    cardForeground: '#1A0F2E',
    primary: '#7C3AED',
    primaryForeground: '#FFFFFF',
    secondary: '#F3EEF9',
    secondaryForeground: '#1A0F2E',
    muted: '#F3EEF9',
    mutedForeground: '#7A6B8E',
    accent: '#D4A843',
    accentForeground: '#1A0F2E',
    destructive: '#EF4444',
    destructiveForeground: '#FFFFFF',
    border: '#E8DFF5',
    input: '#E8DFF5',
  },
  dark: {
    text: '#F2EBF9',
    tint: '#D4A843',
    background: '#0F0A14',
    foreground: '#F2EBF9',
    card: '#1E1428',
    cardForeground: '#F2EBF9',
    primary: '#D4A843',
    primaryForeground: '#0F0A14',
    secondary: '#271C36',
    secondaryForeground: '#F2EBF9',
    muted: '#271C36',
    mutedForeground: '#9B8AAD',
    accent: '#A855F7',
    accentForeground: '#F2EBF9',
    destructive: '#EF4444',
    destructiveForeground: '#FFFFFF',
    border: '#3D2D55',
    input: '#3D2D55',
  },
  radius: 16,
};

export default colors;
