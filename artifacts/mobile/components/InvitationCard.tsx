import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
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
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.82}
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
    >
      <View style={[styles.accentBar, { backgroundColor: theme.accent }]} />

      <View style={styles.content}>
        {/* Theme badge */}
        <View style={styles.topRow}>
          <View style={[styles.iconBadge, { backgroundColor: theme.accent + '22' }]}>
            <Ionicons name={theme.icon} size={14} color={theme.accent} />
          </View>
          <Text style={[styles.themeName, { color: theme.accent }]}>{theme.name}</Text>
        </View>

        {/* Event title */}
        <Text style={[styles.title, { color: colors.foreground }]} numberOfLines={1}>
          {invitation.title}
        </Text>

        {/* Host */}
        <Text style={[styles.host, { color: colors.mutedForeground }]} numberOfLines={1}>
          Ev sahibi: {invitation.hostName}
        </Text>

        {/* Date + location row */}
        <View style={styles.metaRow}>
          {invitation.date ? (
            <View style={styles.metaItem}>
              <Ionicons name="calendar-outline" size={12} color={colors.mutedForeground} />
              <Text style={[styles.metaText, { color: colors.mutedForeground }]}>
                {invitation.date}{invitation.time ? ` · ${invitation.time}` : ''}
              </Text>
            </View>
          ) : null}
          {invitation.location ? (
            <View style={styles.metaItem}>
              <Ionicons name="location-outline" size={12} color={colors.mutedForeground} />
              <Text
                style={[styles.metaText, { color: colors.mutedForeground }]}
                numberOfLines={1}
              >
                {invitation.location}
              </Text>
            </View>
          ) : null}
        </View>
      </View>

      <Ionicons name="chevron-forward" size={18} color={colors.mutedForeground} style={styles.chevron} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  accentBar: {
    width: 4,
    alignSelf: 'stretch',
  },
  content: {
    flex: 1,
    padding: 14,
    gap: 3,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  iconBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  themeName: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  title: {
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
    letterSpacing: -0.3,
  },
  host: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 4,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
  },
  chevron: {
    marginRight: 12,
  },
});
