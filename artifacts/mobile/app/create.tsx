import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { KeyboardAwareScrollViewCompat } from '@/components/KeyboardAwareScrollViewCompat';
import { useColors } from '@/hooks/useColors';
import { useInvitations } from '@/context/InvitationsContext';
import ThemeSelector from '@/components/ThemeSelector';
import DateTimeInput from '@/components/DateTimeInput';
import type { ThemeKey } from '@/constants/themes';

interface SectionProps {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  title: string;
  children: React.ReactNode;
  cardColor: string;
  borderColor: string;
}

function Section({ icon, title, children, cardColor, borderColor }: SectionProps) {
  const colors = useColors();
  return (
    <View style={[styles.section, { backgroundColor: cardColor, borderColor }]}>
      <View style={styles.sectionHeader}>
        <Ionicons name={icon} size={16} color={colors.primary} />
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

export default function CreateScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { createInvitation, updateInvitation, getInvitation } = useInvitations();

  const existing = id ? getInvitation(id) : undefined;
  const isEditing = !!existing;

  const [title, setTitle] = useState(existing?.title ?? '');
  const [hostName, setHostName] = useState(existing?.hostName ?? '');
  const [date, setDate] = useState(existing?.date ?? '');
  const [time, setTime] = useState(existing?.time ?? '');
  const [location, setLocation] = useState(existing?.location ?? '');
  const [description, setDescription] = useState(existing?.description ?? '');
  const [theme, setTheme] = useState<ThemeKey>(existing?.theme ?? 'celebration');
  const [saving, setSaving] = useState(false);

  const topPad = insets.top + (Platform.OS === 'web' ? 67 : 0);
  const bottomPad = insets.bottom + (Platform.OS === 'web' ? 34 : 0);
  const isValid = title.trim().length > 0 && hostName.trim().length > 0;

  const handleSave = async () => {
    if (!isValid) {
      Alert.alert('Tələb olunan sahələr', 'Zəhmət olmasa tədbir adı və ev sahibinin adını daxil edin.');
      return;
    }
    setSaving(true);
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    try {
      const data = {
        title: title.trim(),
        hostName: hostName.trim(),
        date: date.trim(),
        time: time.trim(),
        location: location.trim(),
        description: description.trim(),
        theme,
      };
      if (isEditing && id) {
        await updateInvitation(id, data);
        router.back();
      } else {
        const inv = await createInvitation(data);
        router.replace(`/preview/${inv.id}`);
      }
    } finally {
      setSaving(false);
    }
  };

  const inputStyle = [
    styles.input,
    {
      backgroundColor: colors.background,
      borderColor: colors.border,
      color: colors.foreground,
      fontFamily: 'Inter_400Regular' as const,
    },
  ];

  const sectionCardColor = colors.card;
  const sectionBorderColor = colors.border;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Gradient header area */}
      <LinearGradient
        colors={[colors.primary + '18', colors.background]}
        style={[styles.headerGradient, { height: topPad + 90 }]}
        pointerEvents="none"
      />

      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 14 }]}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={[styles.backBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
          hitSlop={12}
        >
          <Ionicons name="chevron-back" size={22} color={colors.foreground} />
        </TouchableOpacity>

        <Text style={[styles.headerTitle, { color: colors.foreground }]}>
          {isEditing ? 'Dəvətnaməni Düzəlt' : 'Yeni Dəvətnamə'}
        </Text>

        <TouchableOpacity
          onPress={handleSave}
          disabled={!isValid || saving}
          style={[
            styles.saveBtn,
            { backgroundColor: isValid ? colors.primary : colors.muted },
          ]}
        >
          <Text style={[styles.saveBtnText, { color: isValid ? colors.primaryForeground : colors.mutedForeground }]}>
            {saving ? 'Saxlanılır…' : 'Saxla'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Form */}
      <KeyboardAwareScrollViewCompat
        bottomOffset={32}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.form, { paddingBottom: bottomPad + 50 }]}
      >
        {/* Event details */}
        <Section icon="calendar" title="Tədbir Məlumatları" cardColor={sectionCardColor} borderColor={sectionBorderColor}>
          <View style={styles.fieldGroup}>
            <Text style={[styles.label, { color: colors.mutedForeground }]}>TƏDBİR ADI *</Text>
            <TextInput
              style={inputStyle}
              placeholder="məs. Yay Bağ Şənliyi"
              placeholderTextColor={colors.mutedForeground}
              value={title}
              onChangeText={setTitle}
              returnKeyType="next"
            />
          </View>
          <View style={styles.fieldGroup}>
            <Text style={[styles.label, { color: colors.mutedForeground }]}>EV SAHİBİ *</Text>
            <TextInput
              style={inputStyle}
              placeholder="məs. Aytən və Əli Həsənov"
              placeholderTextColor={colors.mutedForeground}
              value={hostName}
              onChangeText={setHostName}
              returnKeyType="next"
            />
          </View>
        </Section>

        {/* Date & Time */}
        <Section icon="time-outline" title="Zaman və Yer" cardColor={sectionCardColor} borderColor={sectionBorderColor}>
          <View style={styles.rowFields}>
            <View style={styles.halfField}>
              <Text style={[styles.label, { color: colors.mutedForeground }]}>TARİX</Text>
              <DateTimeInput
                value={date}
                onChange={setDate}
                mode="date"
                placeholder="Tarix seçin"
              />
            </View>
            <View style={styles.halfField}>
              <Text style={[styles.label, { color: colors.mutedForeground }]}>SAAT</Text>
              <DateTimeInput
                value={time}
                onChange={setTime}
                mode="time"
                placeholder="Saat seçin"
              />
            </View>
          </View>
          <View style={styles.fieldGroup}>
            <Text style={[styles.label, { color: colors.mutedForeground }]}>YER</Text>
            <TextInput
              style={inputStyle}
              placeholder="məs. Şəhriyar Restoran, Bakı"
              placeholderTextColor={colors.mutedForeground}
              value={location}
              onChangeText={setLocation}
              returnKeyType="next"
            />
          </View>
        </Section>

        {/* Description */}
        <Section icon="chatbubble-outline" title="Mesaj" cardColor={sectionCardColor} borderColor={sectionBorderColor}>
          <View style={styles.fieldGroup}>
            <Text style={[styles.label, { color: colors.mutedForeground }]}>AÇIQLAMA</Text>
            <TextInput
              style={[inputStyle, styles.textArea]}
              placeholder="Şəxsi mesaj və ya tədbir haqqında ətraflı məlumat yazın…"
              placeholderTextColor={colors.mutedForeground}
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>
        </Section>

        {/* Theme */}
        <View style={[styles.themeSection, { backgroundColor: sectionCardColor, borderColor: sectionBorderColor }]}>
          <View style={[styles.sectionHeader, { paddingHorizontal: 16 }]}>
            <Ionicons name="color-palette-outline" size={16} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Mövzu</Text>
          </View>
          <ThemeSelector selected={theme} onSelect={setTheme} />
          <View style={{ height: 4 }} />
        </View>
      </KeyboardAwareScrollViewCompat>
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingBottom: 16,
    gap: 12,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
    letterSpacing: -0.4,
  },
  saveBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 22,
  },
  saveBtnText: {
    fontSize: 15,
    fontFamily: 'Inter_600SemiBold',
  },
  form: {
    paddingHorizontal: 16,
    paddingTop: 4,
    gap: 12,
  },
  section: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    gap: 12,
  },
  themeSection: {
    borderRadius: 20,
    borderWidth: 1,
    paddingTop: 16,
    paddingBottom: 8,
    gap: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
    letterSpacing: -0.2,
  },
  fieldGroup: {
    gap: 6,
  },
  label: {
    fontSize: 10,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 1.2,
  },
  input: {
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 15,
  },
  textArea: {
    height: 110,
    paddingTop: 13,
  },
  rowFields: {
    flexDirection: 'row',
    gap: 10,
  },
  halfField: {
    flex: 1,
    gap: 6,
  },
});
