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
    fabScale.value = withSpring(0.82, { duration: 80 }, () => {
      fabScale.value = withSpring(1, { duration: 250 });
    });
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

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <View style={[styles.emptyIconOuter, { borderColor: colors.border }]}>
        <View style={[styles.emptyIconInner, { backgroundColor: colors.card }]}>
          <Ionicons name="mail-open-outline" size={44} color={colors.primary} />
        </View>
      </View>
      <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
        Hələ dəvətnamə yoxdur
      </Text>
      <Text style={[styles.emptySubtitle, { color: colors.mutedForeground }]}>
        İlk dəvətnamənizi yaradın{'\n'}və sevdiklərinizlə paylaşın
      </Text>
      <TouchableOpacity
        onPress={handleCreate}
        style={[styles.emptyBtn, { backgroundColor: colors.primary }]}
      >
        <Ionicons name="add" size={18} color={colors.primaryForeground} />
        <Text style={[styles.emptyBtnText, { color: colors.primaryForeground }]}>
          Dəvətnamə Yarat
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Gradient header tint */}
      <LinearGradient
        colors={[colors.primary + '22', colors.background]}
        style={[styles.headerGradient, { height: topPad + 140 }]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      />

      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 16 }]}>
        <View style={styles.headerText}>
          <Text style={[styles.appName, { color: colors.primary }]}>Manitation</Text>
          <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
            {invitations.length > 0
              ? `${invitations.length} dəvətnamə`
              : 'Gözəl dəvətnamələr yaradın'}
          </Text>
        </View>
        <View style={[styles.logoWrap, { backgroundColor: colors.primary + '18', borderColor: colors.primary + '35' }]}>
          <Ionicons name="mail" size={22} color={colors.primary} />
        </View>
      </View>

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
          ListEmptyComponent={renderEmpty}
          contentContainerStyle={[
            styles.listContent,
            invitations.length === 0 && styles.emptyListContent,
            { paddingBottom: bottomPad + 110 },
          ]}
          showsVerticalScrollIndicator={false}
          scrollEnabled={invitations.length > 0}
        />
      )}

      {/* FAB — only shown when there are invitations (empty state has its own button) */}
      {invitations.length > 0 && (
        <Animated.View
          style={[
            styles.fab,
            fabAnimStyle,
            { bottom: bottomPad + 30, shadowColor: colors.primary },
          ]}
        >
          <LinearGradient
            colors={[colors.primary, colors.primary + 'CC']}
            style={styles.fabGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <TouchableOpacity onPress={handleCreate} style={styles.fabTouchable}>
              <Ionicons name="add" size={30} color={colors.primaryForeground} />
            </TouchableOpacity>
          </LinearGradient>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  header: {
    paddingHorizontal: 24,
    paddingBottom: 18,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  headerText: { flex: 1 },
  appName: {
    fontSize: 38,
    fontFamily: 'Inter_700Bold',
    letterSpacing: -1.5,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    marginTop: 3,
  },
  logoWrap: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  loadingContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  listContent: { paddingHorizontal: 18, paddingTop: 6 },
  emptyListContent: { flexGrow: 1 },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    paddingHorizontal: 40,
  },
  emptyIconOuter: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  emptyIconInner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    fontSize: 22,
    fontFamily: 'Inter_700Bold',
    textAlign: 'center',
    letterSpacing: -0.4,
  },
  emptySubtitle: {
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
    lineHeight: 24,
  },
  emptyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 30,
    marginTop: 6,
  },
  emptyBtnText: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
  },
  fab: {
    position: 'absolute',
    right: 22,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 16,
    elevation: 12,
    borderRadius: 32,
  },
  fabGradient: {
    width: 62,
    height: 62,
    borderRadius: 31,
  },
  fabTouchable: {
    width: 62,
    height: 62,
    borderRadius: 31,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
