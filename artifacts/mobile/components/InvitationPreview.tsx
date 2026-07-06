import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import type { Invitation } from '@/context/InvitationsContext';
import { THEMES } from '@/constants/themes';

interface Props {
  invitation: Invitation;
}

function Ornament({ color }: { color: string }) {
  return (
    <View style={styles.ornamentRow}>
      <View style={[styles.ornamentLine, { backgroundColor: color + '50' }]} />
      <View style={[styles.ornamentDot, { backgroundColor: color + '80' }]} />
      <View style={[styles.ornamentDiamond, { borderColor: color }]} />
      <View style={[styles.ornamentDot, { backgroundColor: color + '80' }]} />
      <View style={[styles.ornamentLine, { backgroundColor: color + '50' }]} />
    </View>
  );
}

export default function InvitationPreview({ invitation }: Props) {
  const theme = THEMES[invitation.theme];

  return (
    <LinearGradient
      colors={theme.gradient}
      style={styles.container}
      start={{ x: 0.2, y: 0 }}
      end={{ x: 0.8, y: 1 }}
    >
      {/* Subtle corner glow */}
      <View style={[styles.cornerGlow, { backgroundColor: theme.accent }]} />

      {/* Outer frame */}
      <View style={[styles.frame, { borderColor: theme.accent + '40' }]}>
        <View style={[styles.innerFrame, { borderColor: theme.accent + '20' }]}>

          {/* Icon + category */}
          <View style={styles.topSection}>
            <LinearGradient
              colors={[theme.accent + '30', theme.accent + '10']}
              style={styles.iconCircle}
            >
              <Ionicons name={theme.icon} size={30} color={theme.accent} />
            </LinearGradient>
            <View style={[styles.categoryChip, { backgroundColor: theme.accent + '20', borderColor: theme.accent + '40' }]}>
              <Text style={[styles.categoryLabel, { color: theme.accent }]}>
                {theme.name.toUpperCase()}
              </Text>
            </View>
          </View>

          <Ornament color={theme.accent} />

          {/* Headline */}
          <Text style={[styles.headline, { color: theme.subtext }]}>
            — Dəvət Olunmusunuz —
          </Text>

          {/* Event title */}
          <Text style={[styles.eventTitle, { color: theme.text }]}>
            {invitation.title || 'Tədbir Adı'}
          </Text>

          <Ornament color={theme.accent} />

          {/* Details block */}
          <View style={[styles.detailsBlock, { backgroundColor: theme.accent + '10', borderColor: theme.accent + '20' }]}>
            {invitation.hostName ? (
              <View style={styles.detailRow}>
                <View style={[styles.detailIcon, { backgroundColor: theme.accent + '20' }]}>
                  <Ionicons name="person-outline" size={12} color={theme.accent} />
                </View>
                <Text style={[styles.detailLabel, { color: theme.subtext }]}>Ev sahibi</Text>
                <Text style={[styles.detailValue, { color: theme.text }]}>
                  {invitation.hostName}
                </Text>
              </View>
            ) : null}

            {(invitation.date || invitation.time) ? (
              <View style={styles.detailRow}>
                <View style={[styles.detailIcon, { backgroundColor: theme.accent + '20' }]}>
                  <Ionicons name="calendar-outline" size={12} color={theme.accent} />
                </View>
                <Text style={[styles.detailLabel, { color: theme.subtext }]}>Zaman</Text>
                <Text style={[styles.detailValue, { color: theme.text }]}>
                  {[invitation.date, invitation.time].filter(Boolean).join(' · ')}
                </Text>
              </View>
            ) : null}

            {invitation.location ? (
              <View style={styles.detailRow}>
                <View style={[styles.detailIcon, { backgroundColor: theme.accent + '20' }]}>
                  <Ionicons name="location-outline" size={12} color={theme.accent} />
                </View>
                <Text style={[styles.detailLabel, { color: theme.subtext }]}>Yer</Text>
                <Text style={[styles.detailValue, { color: theme.text }]}>
                  {invitation.location}
                </Text>
              </View>
            ) : null}
          </View>

          {invitation.description ? (
            <>
              <View style={[styles.descDivider, { backgroundColor: theme.accent + '25' }]} />
              <Text style={[styles.description, { color: theme.subtext }]}>
                ❝ {invitation.description} ❞
              </Text>
            </>
          ) : null}

          <Ornament color={theme.accent} />

          <Text style={[styles.rsvpText, { color: theme.accent }]}>
            ✦ Sizi görməyi ümid edirik ✦
          </Text>

        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 24,
    padding: 14,
    overflow: 'hidden',
  },
  cornerGlow: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    top: -100,
    right: -60,
    opacity: 0.08,
  },
  frame: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 5,
  },
  innerFrame: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 22,
    alignItems: 'center',
    gap: 14,
  },
  topSection: {
    alignItems: 'center',
    gap: 10,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
  },
  categoryLabel: {
    fontSize: 9,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 3,
  },
  ornamentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    gap: 6,
  },
  ornamentLine: {
    flex: 1,
    height: 1,
  },
  ornamentDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  ornamentDiamond: {
    width: 7,
    height: 7,
    borderWidth: 1.5,
    transform: [{ rotate: '45deg' }],
  },
  headline: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    letterSpacing: 1.5,
    fontStyle: 'italic',
  },
  eventTitle: {
    fontSize: 28,
    fontFamily: 'Inter_700Bold',
    textAlign: 'center',
    letterSpacing: -0.5,
    lineHeight: 35,
  },
  detailsBlock: {
    width: '100%',
    borderRadius: 12,
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 14,
    gap: 10,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailLabel: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    width: 56,
  },
  detailValue: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
    flex: 1,
  },
  descDivider: {
    width: '80%',
    height: 1,
  },
  description: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
    lineHeight: 21,
    fontStyle: 'italic',
  },
  rsvpText: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 1,
  },
});
