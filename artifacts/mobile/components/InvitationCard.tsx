import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import type { Invitation } from '@/context/InvitationsContext';
import { THEMES } from '@/constants/themes';

interface Props {
  invitation: Invitation;
  onPress: () => void;
}

export default function InvitationCard({ invitation, onPress }: Props) {
  const theme = THEMES[invitation.theme];

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.82}
      style={styles.wrapper}
    >
      {/* Ambient glow beneath card */}
      <View style={[styles.glowShadow, { backgroundColor: theme.accent, shadowColor: theme.accent }]} />

      <View style={[styles.card, { shadowColor: theme.accent }]}>
        {/* Full-card gradient background */}
        <LinearGradient
          colors={[theme.cardBg, theme.bg, theme.bg + 'EE']}
          style={StyleSheet.absoluteFill}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />

        {/* Decorative radial glow top-right */}
        <View style={[styles.cornerGlow, { backgroundColor: theme.accent }]} />

        {/* Content */}
        <View style={styles.content}>
          {/* Left: large icon badge */}
          <View style={styles.leftCol}>
            <View style={[styles.iconCircle, { borderColor: theme.accent + '50' }]}>
              <LinearGradient
                colors={[theme.accent + '30', theme.accent + '10']}
                style={styles.iconGrad}
              >
                <Ionicons name={theme.icon} size={26} color={theme.accent} />
              </LinearGradient>
            </View>
          </View>

          {/* Right: text */}
          <View style={styles.rightCol}>
            {/* Theme pill */}
            <View style={[styles.themePill, { backgroundColor: theme.accent + '20', borderColor: theme.accent + '40' }]}>
              <Text style={[styles.themePillText, { color: theme.accent }]}>
                {theme.name.toUpperCase()}
              </Text>
            </View>

            {/* Title */}
            <Text style={[styles.title, { color: theme.text }]} numberOfLines={2}>
              {invitation.title}
            </Text>

            {/* Host */}
            {invitation.hostName ? (
              <View style={styles.hostRow}>
                <Ionicons name="person-outline" size={11} color={theme.subtext} />
                <Text style={[styles.hostText, { color: theme.subtext }]} numberOfLines={1}>
                  {invitation.hostName}
                </Text>
              </View>
            ) : null}

            {/* Divider */}
            <View style={[styles.divider, { backgroundColor: theme.accent + '25' }]} />

            {/* Chips row */}
            <View style={styles.chipsRow}>
              {invitation.date ? (
                <View style={[styles.chip, { backgroundColor: theme.accent + '18', borderColor: theme.accent + '35' }]}>
                  <Ionicons name="calendar-outline" size={10} color={theme.accent} />
                  <Text style={[styles.chipText, { color: theme.subtext }]}>
                    {invitation.date}{invitation.time ? ` · ${invitation.time}` : ''}
                  </Text>
                </View>
              ) : null}
              {invitation.location ? (
                <View style={[styles.chip, { backgroundColor: theme.accent + '18', borderColor: theme.accent + '35' }]}>
                  <Ionicons name="location-outline" size={10} color={theme.accent} />
                  <Text style={[styles.chipText, { color: theme.subtext }]} numberOfLines={1}>
                    {invitation.location}
                  </Text>
                </View>
              ) : null}
            </View>
          </View>

          {/* Arrow */}
          <Ionicons name="chevron-forward" size={16} color={theme.accent + '80'} style={styles.arrow} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 18,
    position: 'relative',
  },
  glowShadow: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: -6,
    height: 20,
    borderRadius: 18,
    opacity: 0.22,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.8,
    shadowRadius: 12,
    elevation: 0,
  },
  card: {
    borderRadius: 22,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 18,
    elevation: 10,
  },
  cornerGlow: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    top: -70,
    right: -40,
    opacity: 0.06,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    paddingRight: 14,
    gap: 14,
  },
  leftCol: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    borderWidth: 1.5,
    overflow: 'hidden',
  },
  iconGrad: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rightCol: {
    flex: 1,
    gap: 5,
  },
  arrow: {
    alignSelf: 'center',
    marginLeft: 2,
  },
  themePill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  themePillText: {
    fontSize: 9,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 1.2,
  },
  title: {
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
    letterSpacing: -0.4,
    lineHeight: 24,
  },
  hostRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  hostText: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
  },
  divider: {
    height: 1,
    marginVertical: 2,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 10,
    fontFamily: 'Inter_500Medium',
  },
});
