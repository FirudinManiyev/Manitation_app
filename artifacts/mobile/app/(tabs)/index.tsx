import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
} from 'react-native-reanimated';
import { useColors } from '@/hooks/useColors';
import { useInvitations, type Invitation } from '@/context/InvitationsContext';
import InvitationCard from '@/components/InvitationCard';

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { invitations, loading } = useInvitations();

  const fabScale = useSharedValue(1);
  const fabAnimStyle = useAnimatedStyle(() => ({
    transform: [{ scale: fabScale.value }],
  }));

  const handleCreate = async () => {
    fabScale.value = withSequence(
      withSpring(0.85, { duration: 90 }),
      withSpring(1.05, { duration: 120 }),
      withSpring(1, { duration: 200 }),
    );
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push('/create');
  };

  const renderItem = ({ item }: { item: Invitation }) => (
    <InvitationCard
      invitation={item}
      onPress={() => router.push(`/preview/${item.id}`)}
    />
  );

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 0);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Premium multi-stop header gradient */}
      <LinearGradient
        colors={[colors.primary + '28', colors.primary + '0C', colors.background]}
        style={[styles.headerGradient, { height: topPad + 180 }]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 20 }]}>
        <View style={styles.headerText}>
          {/* Eyebrow */}
          <View style={styles.eyebrowRow}>
            <View style={[styles.eyebrowDot, { backgroundColor: colors.primary }]} />
            <Text style={[styles.eyebrow, { color: colors.primary }]}>DƏVƏTNAMƏ TƏTBİQİ</Text>
          </View>
          <Text style={[styles.appName, { color: colors.foreground }]}>Manitation</Text>
          <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
            {invitations.length > 0
              ? `${invitations.length} dəvətnamə`
              : 'Gözəl dəvətnamələr yaradın'}
          </Text>
        </View>
        {/* Logo badge */}
        <LinearGradient
          colors={[colors.primary + '30', colors.primary + '15']}
          style={[styles.logoBadge, { borderColor: colors.primary + '40' }]}
        >
          <Ionicons name="mail" size={24} color={colors.primary} />
        </LinearGradient>
      </View>

      {/* Section title — only when list has items */}
      {!loading && invitations.length > 0 && (
        <View style={[styles.sectionRow, { paddingHorizontal: 22 }]}>
          <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
            DƏVƏTNAMƏLƏR
          </Text>
          <View style={[styles.sectionLine, { backgroundColor: colors.border }]} />
        </View>
      )}

      {/* List */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator color={colors.primary} size="large" />
        </View>
      ) : (
        <FlatList
          data={invitations}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ListEmptyComponent={<EmptyState onCreatePress={handleCreate} colors={colors} />}
          contentContainerStyle={[
            styles.listContent,
            invitations.length === 0 && styles.emptyListContent,
            { paddingBottom: bottomPad + 120 },
          ]}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* FAB */}
      {!loading && invitations.length > 0 && (
        <Animated.View
          style={[
            styles.fab,
            fabAnimStyle,
            { bottom: bottomPad + 32, shadowColor: colors.primary },
          ]}
        >
          <LinearGradient
            colors={[colors.primary, colors.primary + 'CC']}
            style={styles.fabGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <TouchableOpacity onPress={handleCreate} style={styles.fabTouchable}>
              <Ionicons name="add" size={32} color={colors.primaryForeground} />
            </TouchableOpacity>
          </LinearGradient>
        </Animated.View>
      )}
    </View>
  );
}

function EmptyState({
  onCreatePress,
  colors,
}: {
  onCreatePress: () => void;
  colors: ReturnType<typeof import('@/hooks/useColors').useColors>;
}) {
  return (
    <View style={styles.emptyContainer}>
      {/* Icon */}
      <View style={styles.emptyIconStack}>
        <View style={[styles.emptyRing3, { borderColor: colors.primary + '10' }]} />
        <View style={[styles.emptyRing2, { borderColor: colors.primary + '20' }]} />
        <View style={[styles.emptyRing1, { borderColor: colors.primary + '35' }]} />
        <LinearGradient
          colors={[colors.primary + '25', colors.primary + '10']}
          style={styles.emptyIconCircle}
        >
          <Ionicons name="mail-open-outline" size={46} color={colors.primary} />
        </LinearGradient>
      </View>

      <View style={styles.emptyTextBlock}>
        <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
          Hələ dəvətnamə yoxdur
        </Text>
        <Text style={[styles.emptySubtitle, { color: colors.mutedForeground }]}>
          İlk gözəl dəvətnamənizi yaradın{'\n'}və sevdiklərinizlə paylaşın
        </Text>
      </View>

      <TouchableOpacity onPress={onCreatePress} activeOpacity={0.85}>
        <LinearGradient
          colors={[colors.primary, colors.primary + 'DD']}
          style={styles.emptyBtn}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <Ionicons name="add-circle-outline" size={20} color={colors.primaryForeground} />
          <Text style={[styles.emptyBtnText, { color: colors.primaryForeground }]}>
            Dəvətnamə Yarat
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerGradient: { position: 'absolute', top: 0, left: 0, right: 0 },
  header: {
    paddingHorizontal: 22,
    paddingBottom: 20,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  headerText: { flex: 1, gap: 4 },
  eyebrowRow: { flexDirection: 'row', alignItems: 'center', gap: 7, marginBottom: 2 },
  eyebrowDot: { width: 5, height: 5, borderRadius: 2.5 },
  eyebrow: {
    fontSize: 10,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 1.8,
  },
  appName: {
    fontSize: 36,
    fontFamily: 'Inter_700Bold',
    letterSpacing: -1.5,
    lineHeight: 42,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    marginTop: 2,
  },
  logoBadge: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  sectionLabel: {
    fontSize: 10,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 1.5,
  },
  sectionLine: { flex: 1, height: 1 },
  loadingContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  listContent: { paddingHorizontal: 18, paddingTop: 4 },
  emptyListContent: { flexGrow: 1 },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 28,
    paddingHorizontal: 40,
    paddingTop: 20,
  },
  emptyIconStack: {
    width: 130,
    height: 130,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  emptyRing3: {
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 1,
  },
  emptyRing2: {
    position: 'absolute',
    width: 108,
    height: 108,
    borderRadius: 54,
    borderWidth: 1,
  },
  emptyRing1: {
    position: 'absolute',
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 1,
  },
  emptyIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTextBlock: { alignItems: 'center', gap: 10 },
  emptyTitle: {
    fontSize: 23,
    fontFamily: 'Inter_700Bold',
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  emptySubtitle: {
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
    lineHeight: 25,
  },
  emptyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    paddingHorizontal: 28,
    paddingVertical: 16,
    borderRadius: 32,
  },
  emptyBtnText: {
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
    letterSpacing: -0.2,
  },
  fab: {
    position: 'absolute',
    right: 22,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 14,
    borderRadius: 34,
  },
  fabGradient: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  fabTouchable: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
