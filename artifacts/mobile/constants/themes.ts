import type { ComponentProps } from 'react';
import type { Ionicons } from '@expo/vector-icons';

export type ThemeKey = 'celebration' | 'wedding' | 'birthday' | 'corporate' | 'garden';

export interface InvitationTheme {
  key: ThemeKey;
  name: string;
  bg: string;
  cardBg: string;
  accent: string;
  accentSoft: string;
  text: string;
  subtext: string;
  icon: ComponentProps<typeof Ionicons>['name'];
  gradient: [string, string, string];
}

export const THEMES: Record<ThemeKey, InvitationTheme> = {
  celebration: {
    key: 'celebration',
    name: 'Celebration',
    bg: '#16103A',
    cardBg: '#241B5E',
    accent: '#D4A843',
    accentSoft: '#F5E4A8',
    text: '#FDF6E3',
    subtext: '#C9B87A',
    icon: 'star',
    gradient: ['#241B5E', '#16103A', '#0E0820'],
  },
  wedding: {
    key: 'wedding',
    name: 'Wedding',
    bg: '#280B1A',
    cardBg: '#3D1030',
    accent: '#F0A0C0',
    accentSoft: '#FFE0EE',
    text: '#FFF5F9',
    subtext: '#D494B4',
    icon: 'heart',
    gradient: ['#3D1030', '#280B1A', '#180510'],
  },
  birthday: {
    key: 'birthday',
    name: 'Birthday',
    bg: '#1A0A30',
    cardBg: '#2E1055',
    accent: '#FF6B9D',
    accentSoft: '#FFD0E6',
    text: '#FFF0FA',
    subtext: '#FF9DC0',
    icon: 'gift',
    gradient: ['#2E1055', '#1A0A30', '#0F0520'],
  },
  corporate: {
    key: 'corporate',
    name: 'Corporate',
    bg: '#050A18',
    cardBg: '#0D1B30',
    accent: '#60A5FA',
    accentSoft: '#C0DEFF',
    text: '#EEF4FF',
    subtext: '#8BB8F8',
    icon: 'briefcase',
    gradient: ['#0D1B30', '#050A18', '#020610'],
  },
  garden: {
    key: 'garden',
    name: 'Garden',
    bg: '#041210',
    cardBg: '#0A2018',
    accent: '#4ADE80',
    accentSoft: '#C0F0D0',
    text: '#F0FFF5',
    subtext: '#80D8A0',
    icon: 'leaf',
    gradient: ['#0A2018', '#041210', '#020C08'],
  },
};

export const THEME_ORDER: ThemeKey[] = ['celebration', 'wedding', 'birthday', 'corporate', 'garden'];
