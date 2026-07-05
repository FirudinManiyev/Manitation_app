import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Share,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useColors } from '@/hooks/useColors';
import { useInvitations } from '@/context/InvitationsContext';
import InvitationPreview from '@/components/InvitationPreview';
import { THEMES } from '@/constants/themes';

function formatShareText(invitation: ReturnType<typeof useInvitations>['invitations'][number]) {
  const lines: string[] = [];
  lines.push(`You're Invited!`);
  lines.push('');
  lines.push(invitation.title);
  if (invitation.hostName) lines.push(`Hosted by ${invitation.hostName}`);
  lines.push('');
  if (invitation.date || invitation.time) {
    const when = [invitation.date, invitation.time].filter(Boolean).join(' at ');
    lines.push(`When: ${when}`);
  }
  if (invitation.location) lines.push(`Where: ${invitation.location}`);
  if (invitation.description) {
    lines.push('');
    lines.push(invitation.description);
  }
  lines.push('');
  lines.push('— Sent via Invitely');
  return lines.join('\n');
}

export default function PreviewScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getInvitation, deleteInvitation } = useInvitations();

  const invitation = id ? getInvitation(id) : undefined;

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 0);

  if (!invitation) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.header, { paddingTop: topPad + 12 }]}>
          <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.foreground} />
          </TouchableOpacity>
        </View>
        <View style={styles.notFound}>
          <Ionicons name="mail-outline" size={48} color={colors.mutedForeground} />
          <Text style={[styles.notFoundText, { color: colors.mutedForeground }]}>
            Invitation not found
          </Text>
        </View>
      </View>
    );
  }

  const theme = THEMES[invitation.theme];

  const handleShare = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const message = formatShareText(invitation);
    if (Platform.OS === 'web') {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({ title: invitation.title, text: message });
      } else if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(message);
        Alert.alert('Copied!', 'Invitation copied to clipboard.');
      }
    } else {
      await Share.share({ message, title: invitation.title });
    }
  };

  const handleEdit = () => {
    router.push(`/create?id=${invitation.id}`);
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Invitation',
      `Are you sure you want to delete "${invitation.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            await deleteInvitation(invitation.id);
            router.replace('/');
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn} hitSlop={12}>
          <Ionicons name="chevron-back" size={24} color={colors.foreground} />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <View style={[styles.themeChip, { backgroundColor: theme.accent + '20' }]}>
            <Ionicons name={theme.icon} size={12} color={theme.accent} />
            <Text style={[styles.themeChipText, { color: theme.accent }]}>{theme.name}</Text>
          </View>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity onPress={handleEdit} style={styles.headerBtn} hitSlop={12}>
            <Ionicons name="pencil-outline" size={20} color={colors.foreground} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleDelete} style={styles.headerBtn} hitSlop={12}>
            <Ionicons name="trash-outline" size={20} color={colors.destructive} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Scrollable preview */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: bottomPad + 120 }]}
      >
        <View style={styles.previewWrapper}>
          <InvitationPreview invitation={invitation} />
        </View>

        {/* Info below card */}
        <View style={styles.infoSection}>
          <Text style={[styles.infoTitle, { color: colors.foreground }]}>
            {invitation.title}
          </Text>
          {invitation.hostName ? (
            <Text style={[styles.infoHost, { color: colors.mutedForeground }]}>
              Hosted by {invitation.hostName}
            </Text>
          ) : null}
        </View>
      </ScrollView>

      {/* Share button */}
      <View
        style={[
          styles.shareBar,
          {
            paddingBottom: bottomPad + 16,
            backgroundColor: colors.background,
            borderTopColor: colors.border,
          },
        ]}
      >
        <TouchableOpacity
          onPress={handleShare}
          activeOpacity={0.85}
          style={[styles.shareButton, { backgroundColor: theme.accent }]}
        >
          <Ionicons name="share-outline" size={20} color={theme.bg} />
          <Text style={[styles.shareButtonText, { color: theme.bg }]}>Share Invitation</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 8,
  },
  headerBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  themeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  themeChipText: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 0,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  notFoundText: {
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
  },
  scrollContent: {
    paddingTop: 4,
  },
  previewWrapper: {
    marginHorizontal: 16,
  },
  infoSection: {
    paddingHorizontal: 24,
    paddingTop: 20,
    gap: 4,
  },
  infoTitle: {
    fontSize: 22,
    fontFamily: 'Inter_700Bold',
    letterSpacing: -0.3,
  },
  infoHost: {
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
  },
  shareBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 16,
    borderRadius: 16,
  },
  shareButtonText: {
    fontSize: 17,
    fontFamily: 'Inter_600SemiBold',
  },
});
