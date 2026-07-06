import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';
import type { Invitation } from '@/context/InvitationsContext';
import { THEMES } from '@/constants/themes';

interface Props {
  invitation: Invitation;
  onPress: () => void;
}

export default function InvitationCard({ invitation, onPress }: Props) {
  const colors = useColors();
  const theme = THEMES[invitation.theme];

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.78} style={styles.wrapper}>
      {/* Ambient glow */}
      <View style={[styles.glow, { backgroundColor: theme.accent }]} />

      <View style={[styles.card, { backgroundColor: colors.card, borderColor: theme.accent + '28' }]}>
        {/* Left gradient strip */}
        <LinearGradient
          colors={[theme.accent, theme.accent + 'AA']}
          style={styles.strip}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
        />

        <View style={styles.content}>
          {/* Top row: icon + theme + chevron */}
          <View style={styles.topRow}>
            <View style={[styles.iconBadge, { backgroundColor: theme.accent + '20' }]}>
              <Ionicons name={theme.icon} size={15} color={theme.accent} />
            </View>
            <Text style={[styles.themeName, { color: theme.accent }]}>{theme.name}</Text>
            <Ionicons name="chevron-forward" size={16} color={colors.mutedForeground} />
          </View>

          {/* Event title */}
          <Text style={[styles.title, { color: colors.foreground }]} numberOfLines={1}>
            {invitation.title}
          </Text>

          {/* Host */}
          {invitation.hostName ? (
            <View style={styles.hostRow}>
              <Ionicons name="person-outline" size={12} color={colors.mutedForeground} />
              <Text style={[styles.host, { color: colors.mutedForeground }]} numberOfLines={1}>
                {invitation.hostName}
              </Text>
            </View>
          ) : null}

          {/* Date + location chips */}
          {(invitation.date || invitation.location) ? (
            <View style={styles.metaRow}>
              {invitation.date ? (
                <View style={[styles.chip, { backgroundColor: theme.accent + '15' }]}>
                  <Ionicons name="calendar-outline" size={11} color={theme.accent} />
                  <Text style={[styles.chipText, { color: theme.accent }]}>
                    {invitation.date}{invitation.time ? ` · ${invitation.time}` : ''}
                  </Text>
                </View>
              ) : null}
              {invitation.location ? (
                <View style={[styles.chip, { backgroundColor: theme.accent + '15' }]}>
                  <Ionicons name="location-outline" size={11} color={theme.accent} />
                  <Text style={[styles.chipText, { color: theme.accent }]} numberOfLines={1}>
                    {invitation.location}
                  </Text>
                </View>
              ) : null}
            </View>
          ) : null}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 14,
    position: 'relative',
  },
  glow: {
    position: 'absolute',
    left: 0,
    top: 8,
    bottom: 8,
    width: 6,
    borderRadius: 3,
    opacity: 0.7,
    // blur handled by elevation/shadow on the card
  },
  card: {
    flexDirection: 'row',
    alignItems: 'stretch',
    borderRadius: 18,
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 5,
  },
  strip: {
    width: 5,
  },
  content: {
    flex: 1,
    padding: 16,
    gap: 5,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 2,
  },
  iconBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  themeName: {
    fontSize: 11,
    fontFamily: 'Inter_700Bold',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    flex: 1,
  },
  title: {
    fontSize: 19,
    fontFamily: 'Inter_700Bold',
    letterSpacing: -0.4,
  },
  hostRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  host: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 2,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  chipText: {
    fontSize: 11,
    fontFamily: 'Inter_500Medium',
  },
});
