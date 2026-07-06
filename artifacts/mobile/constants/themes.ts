import type { ComponentProps } from 'react';
import type { Ionicons } from '@expo/vector-icons';

export type ThemeKey =
  | 'celebration'
  | 'wedding'
  | 'birthday'
  | 'corporate'
  | 'garden'
  | 'graduation'
  | 'gathering'
  | 'anniversary'
  | 'farewell'
  | 'newyear'
  | 'babyshower';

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
    name: 'Bayram',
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
    name: 'Toy',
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
    name: 'Ad Günü',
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
    name: 'Korporativ',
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
    name: 'Bağça',
    bg: '#041210',
    cardBg: '#0A2018',
    accent: '#4ADE80',
    accentSoft: '#C0F0D0',
    text: '#F0FFF5',
    subtext: '#80D8A0',
    icon: 'leaf',
    gradient: ['#0A2018', '#041210', '#020C08'],
  },
  graduation: {
    key: 'graduation',
    name: 'Mezuniyyət',
    bg: '#0A1A1A',
    cardBg: '#0F2A28',
    accent: '#2DD4BF',
    accentSoft: '#A7F3D0',
    text: '#F0FFFE',
    subtext: '#5EEAD4',
    icon: 'school',
    gradient: ['#0F2A28', '#0A1A1A', '#061210'],
  },
  gathering: {
    key: 'gathering',
    name: 'Toplanış',
    bg: '#0E0A1E',
    cardBg: '#1A1040',
    accent: '#818CF8',
    accentSoft: '#C7D2FE',
    text: '#EEF2FF',
    subtext: '#A5B4FC',
    icon: 'people',
    gradient: ['#1A1040', '#0E0A1E', '#080512'],
  },
  anniversary: {
    key: 'anniversary',
    name: 'İldönümü',
    bg: '#1A0510',
    cardBg: '#300A20',
    accent: '#E879A0',
    accentSoft: '#FBCFE8',
    text: '#FFF0F6',
    subtext: '#F9A8C9',
    icon: 'ribbon',
    gradient: ['#300A20', '#1A0510', '#0F020A'],
  },
  farewell: {
    key: 'farewell',
    name: 'Vida',
    bg: '#0A0A18',
    cardBg: '#14143A',
    accent: '#94A3B8',
    accentSoft: '#E2E8F0',
    text: '#F1F5F9',
    subtext: '#CBD5E1',
    icon: 'airplane',
    gradient: ['#14143A', '#0A0A18', '#06060F'],
  },
  newyear: {
    key: 'newyear',
    name: 'Yeni İl',
    bg: '#080C1A',
    cardBg: '#101828',
    accent: '#FCD34D',
    accentSoft: '#FEF3C7',
    text: '#FFFBEB',
    subtext: '#FDE68A',
    icon: 'sparkles',
    gradient: ['#101828', '#080C1A', '#04060F'],
  },
  babyshower: {
    key: 'babyshower',
    name: 'Körpə Ziyafəti',
    bg: '#0A0E20',
    cardBg: '#10163A',
    accent: '#93C5FD',
    accentSoft: '#DBEAFE',
    text: '#EFF6FF',
    subtext: '#BFDBFE',
    icon: 'heart-circle',
    gradient: ['#10163A', '#0A0E20', '#05070F'],
  },
};

export const THEME_ORDER: ThemeKey[] = [
  'celebration',
  'wedding',
  'birthday',
  'anniversary',
  'gathering',
  'graduation',
  'garden',
  'corporate',
  'farewell',
  'newyear',
  'babyshower',
];
