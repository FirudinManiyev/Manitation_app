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
      <View style={[styles.ornamentLine, { backgroundColor: color + '60' }]} />
      <View style={[styles.ornamentDiamond, { borderColor: color }]} />
      <View style={[styles.ornamentLine, { backgroundColor: color + '60' }]} />
    </View>
  );
}

export default function InvitationPreview({ invitation }: Props) {
  const theme = THEMES[invitation.theme];

  return (
    <LinearGradient
      colors={theme.gradient}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
    >
      {/* Border frame */}
      <View style={[styles.frame, { borderColor: theme.accent + '55' }]}>
        <View style={[styles.innerFrame, { borderColor: theme.accent + '33' }]}>

          {/* Icon + category */}
          <View style={styles.topSection}>
            <View style={[styles.iconCircle, { borderColor: theme.accent + '66', backgroundColor: theme.accent + '18' }]}>
              <Ionicons name={theme.icon} size={28} color={theme.accent} />
            </View>
            <Text style={[styles.categoryLabel, { color: theme.accent }]}>
              {theme.name.toUpperCase()}
            </Text>
          </View>

          <Ornament color={theme.accent} />

          {/* You're Invited headline */}
          <Text style={[styles.headline, { color: theme.subtext }]}>
            You're Invited
          </Text>

          {/* Event title */}
          <Text style={[styles.eventTitle, { color: theme.text }]}>
            {invitation.title || 'Your Event'}
          </Text>

          <Ornament color={theme.accent} />

          {/* Details */}
          <View style={styles.details}>
            {invitation.hostName ? (
              <View style={styles.detailRow}>
                <Ionicons name="person-outline" size={14} color={theme.accent} />
                <Text style={[styles.detailLabel, { color: theme.subtext }]}>Host</Text>
                <Text style={[styles.detailValue, { color: theme.text }]}>
                  {invitation.hostName}
                </Text>
              </View>
            ) : null}

            {(invitation.date || invitation.time) ? (
              <View style={styles.detailRow}>
                <Ionicons name="calendar-outline" size={14} color={theme.accent} />
                <Text style={[styles.detailLabel, { color: theme.subtext }]}>When</Text>
                <Text style={[styles.detailValue, { color: theme.text }]}>
                  {[invitation.date, invitation.time].filter(Boolean).join(' · ')}
                </Text>
              </View>
            ) : null}

            {invitation.location ? (
              <View style={styles.detailRow}>
                <Ionicons name="location-outline" size={14} color={theme.accent} />
                <Text style={[styles.detailLabel, { color: theme.subtext }]}>Where</Text>
                <Text style={[styles.detailValue, { color: theme.text }]}>
                  {invitation.location}
                </Text>
              </View>
            ) : null}
          </View>

          {invitation.description ? (
            <>
              <View style={[styles.descDivider, { backgroundColor: theme.accent + '33' }]} />
              <Text style={[styles.description, { color: theme.subtext }]}>
                {invitation.description}
              </Text>
            </>
          ) : null}

          <Ornament color={theme.accent} />

          <Text style={[styles.rsvpText, { color: theme.accent }]}>
            We hope to see you there
          </Text>

        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    padding: 16,
    overflow: 'hidden',
  },
  frame: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 6,
  },
  innerFrame: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    gap: 12,
  },
  topSection: {
    alignItems: 'center',
    gap: 8,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryLabel: {
    fontSize: 10,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 3,
  },
  ornamentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    gap: 8,
  },
  ornamentLine: {
    flex: 1,
    height: 1,
  },
  ornamentDiamond: {
    width: 8,
    height: 8,
    borderWidth: 1.5,
    transform: [{ rotate: '45deg' }],
  },
  headline: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    letterSpacing: 1,
    fontStyle: 'italic',
  },
  eventTitle: {
    fontSize: 26,
    fontFamily: 'Inter_700Bold',
    textAlign: 'center',
    letterSpacing: -0.5,
    lineHeight: 32,
  },
  details: {
    width: '100%',
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailLabel: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    width: 38,
  },
  detailValue: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    flex: 1,
  },
  descDivider: {
    width: '100%',
    height: 1,
    marginVertical: 2,
  },
  description: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
    lineHeight: 22,
    fontStyle: 'italic',
  },
  rsvpText: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    letterSpacing: 0.5,
  },
});
