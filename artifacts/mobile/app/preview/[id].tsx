import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { captureRef } from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';
import { useColors } from '@/hooks/useColors';
import { useInvitations } from '@/context/InvitationsContext';
import InvitationPreview from '@/components/InvitationPreview';
import { THEMES } from '@/constants/themes';

export default function PreviewScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getInvitation, deleteInvitation } = useInvitations();
  const previewRef = useRef<View>(null);
  const [sharing, setSharing] = useState(false);

  const invitation = id ? getInvitation(id) : undefined;
  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 0);

  if (!invitation) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.header, { paddingTop: topPad + 12 }]}>
          <TouchableOpacity onPress={() => router.back()} style={[styles.iconBtn, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Ionicons name="chevron-back" size={22} color={colors.foreground} />
          </TouchableOpacity>
        </View>
        <View style={styles.notFound}>
          <Ionicons name="mail-open-outline" size={52} color={colors.mutedForeground} />
          <Text style={[styles.notFoundText, { color: colors.mutedForeground }]}>
            Dəvətnamə tapılmadı
          </Text>
        </View>
      </View>
    );
  }

  const theme = THEMES[invitation.theme];

  const handleShare = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSharing(true);
    try {
      if (Platform.OS === 'web') {
        const msg = buildShareText(invitation);
        if (typeof navigator !== 'undefined' && navigator.share) {
          await navigator.share({ title: invitation.title, text: msg });
        } else if (typeof navigator !== 'undefined' && navigator.clipboard) {
          await navigator.clipboard.writeText(msg);
          Alert.alert('Kopyalandı!', 'Dəvətnamə buferə kopyalandı.');
        }
        return;
      }
      if (!previewRef.current) return;
      const uri = await captureRef(previewRef, { format: 'png', quality: 1, result: 'tmpfile' });
      const canShare = await Sharing.isAvailableAsync();
      if (canShare) {
        await Sharing.shareAsync(uri, { mimeType: 'image/png', dialogTitle: invitation.title, UTI: 'public.png' });
      } else {
        Alert.alert('Paylaşmaq mümkün deyil', 'Cihazınız bu funksiyanı dəstəkləmir.');
      }
    } catch (err) {
      console.warn('Share error:', err);
    } finally {
      setSharing(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Dəvətnaməni Sil',
      `"${invitation.title}" silinsin?`,
      [
        { text: 'Ləğv et', style: 'cancel' },
        {
          text: 'Sil',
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
      {/* Subtle themed background tint */}
      <LinearGradient
        colors={[theme.accent + '12', colors.background]}
        style={[styles.bgGradient, { height: topPad + 160 }]}
        pointerEvents="none"
      />

      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 14 }]}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={[styles.iconBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
          hitSlop={12}
        >
          <Ionicons name="chevron-back" size={22} color={colors.foreground} />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <View style={[styles.themeChip, { backgroundColor: theme.accent + '20', borderColor: theme.accent + '40' }]}>
            <Ionicons name={theme.icon} size={13} color={theme.accent} />
            <Text style={[styles.themeChipText, { color: theme.accent }]}>{theme.name}</Text>
          </View>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            onPress={() => router.push(`/create?id=${invitation.id}`)}
            style={[styles.iconBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
            hitSlop={12}
          >
            <Ionicons name="pencil-outline" size={18} color={colors.foreground} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleDelete}
            style={[styles.iconBtn, { backgroundColor: colors.destructive + '15', borderColor: colors.destructive + '30' }]}
            hitSlop={12}
          >
            <Ionicons name="trash-outline" size={18} color={colors.destructive} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Scrollable preview */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: bottomPad + 130 }]}
      >
        {/* Capturable invitation card */}
        <View style={styles.previewWrapper} ref={previewRef} collapsable={false}>
          <InvitationPreview invitation={invitation} />
        </View>

        {/* Info below */}
        <View style={styles.infoSection}>
          <Text style={[styles.infoTitle, { color: colors.foreground }]}>{invitation.title}</Text>
          {invitation.hostName ? (
            <View style={styles.infoHostRow}>
              <Ionicons name="person-outline" size={14} color={colors.mutedForeground} />
              <Text style={[styles.infoHost, { color: colors.mutedForeground }]}>
                {invitation.hostName}
              </Text>
            </View>
          ) : null}
        </View>

        {/* Quick info chips */}
        {(invitation.date || invitation.location) ? (
          <View style={styles.chipsRow}>
            {invitation.date ? (
              <View style={[styles.infoChip, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <Ionicons name="calendar-outline" size={13} color={colors.primary} />
                <Text style={[styles.infoChipText, { color: colors.foreground }]}>
                  {invitation.date}{invitation.time ? ` · ${invitation.time}` : ''}
                </Text>
              </View>
            ) : null}
            {invitation.location ? (
              <View style={[styles.infoChip, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <Ionicons name="location-outline" size={13} color={colors.primary} />
                <Text style={[styles.infoChipText, { color: colors.foreground }]}>
                  {invitation.location}
                </Text>
              </View>
            ) : null}
          </View>
        ) : null}
      </ScrollView>

      {/* Share action bar */}
      <View style={[styles.actionBar, { paddingBottom: bottomPad + 18, backgroundColor: colors.background + 'F0', borderTopColor: colors.border }]}>
        <TouchableOpacity
          onPress={handleShare}
          disabled={sharing}
          activeOpacity={0.85}
          style={styles.shareBtn}
        >
          <LinearGradient
            colors={[theme.accent, theme.accent + 'BB']}
            style={styles.shareBtnGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            {sharing
              ? <ActivityIndicator size="small" color={theme.bg} />
              : <Ionicons name="share-social-outline" size={21} color={theme.bg} />
            }
            <Text style={[styles.shareBtnText, { color: theme.bg }]}>
              {sharing ? 'Hazırlanır…' : 'Şəkil kimi Paylaş'}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function buildShareText(inv: ReturnType<typeof useInvitations>['invitations'][number]) {
  const lines = ['🎉 Dəvət Olunmusunuz!', '', inv.title];
  if (inv.hostName) lines.push(`👤 Ev sahibi: ${inv.hostName}`);
  if (inv.date || inv.time) lines.push(`📅 Zaman: ${[inv.date, inv.time].filter(Boolean).join(' · ')}`);
  if (inv.location) lines.push(`📍 Yer: ${inv.location}`);
  if (inv.description) lines.push('', inv.description);
  lines.push('', '— Manitation tətbiqi ilə göndərildi');
  return lines.join('\n');
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  bgGradient: { position: 'absolute', top: 0, left: 0, right: 0 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 14,
    gap: 10,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCenter: { flex: 1, alignItems: 'center' },
  themeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
  },
  themeChipText: {
    fontSize: 13,
    fontFamily: 'Inter_600SemiBold',
  },
  headerRight: { flexDirection: 'row', gap: 8 },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14 },
  notFoundText: { fontSize: 16, fontFamily: 'Inter_400Regular' },
  scrollContent: { paddingTop: 4 },
  previewWrapper: { marginHorizontal: 16 },
  infoSection: { paddingHorizontal: 22, paddingTop: 22, gap: 6 },
  infoTitle: { fontSize: 24, fontFamily: 'Inter_700Bold', letterSpacing: -0.5 },
  infoHostRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  infoHost: { fontSize: 15, fontFamily: 'Inter_400Regular' },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: 22,
    paddingTop: 10,
  },
  infoChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
  },
  infoChipText: { fontSize: 13, fontFamily: 'Inter_500Medium' },
  actionBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingTop: 14,
    borderTopWidth: 1,
  },
  shareBtn: { borderRadius: 18, overflow: 'hidden' },
  shareBtnGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 17,
    borderRadius: 18,
  },
  shareBtnText: { fontSize: 17, fontFamily: 'Inter_700Bold' },
});
