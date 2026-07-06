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
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { KeyboardAwareScrollViewCompat } from '@/components/KeyboardAwareScrollViewCompat';
import { useColors } from '@/hooks/useColors';
import { useInvitations } from '@/context/InvitationsContext';
import ThemeSelector from '@/components/ThemeSelector';
import type { ThemeKey } from '@/constants/themes';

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
        const invitation = await createInvitation(data);
        router.replace(`/preview/${invitation.id}`);
      }
    } finally {
      setSaving(false);
    }
  };

  const inputStyle = [
    styles.input,
    {
      backgroundColor: colors.card,
      borderColor: colors.border,
      color: colors.foreground,
      fontFamily: 'Inter_400Regular' as const,
    },
  ];

  const labelStyle = [styles.label, { color: colors.mutedForeground }];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Custom header */}
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn} hitSlop={12}>
          <Ionicons name="chevron-back" size={24} color={colors.foreground} />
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
        contentContainerStyle={[styles.form, { paddingBottom: bottomPad + 40 }]}
      >
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Tədbir Məlumatları</Text>

        <Text style={labelStyle}>TƏDBİR ADI *</Text>
        <TextInput
          style={inputStyle}
          placeholder="məs. Yay Bağ Şənliyi"
          placeholderTextColor={colors.mutedForeground}
          value={title}
          onChangeText={setTitle}
          returnKeyType="next"
        />

        <Text style={labelStyle}>EV SAHİBİ *</Text>
        <TextInput
          style={inputStyle}
          placeholder="məs. Aytən və Əli Həsənov"
          placeholderTextColor={colors.mutedForeground}
          value={hostName}
          onChangeText={setHostName}
          returnKeyType="next"
        />

        <Text style={[styles.sectionTitle, { color: colors.foreground, marginTop: 8 }]}>Zaman və Yer</Text>

        <View style={styles.row}>
          <View style={styles.halfField}>
            <Text style={labelStyle}>TARİX</Text>
            <TextInput
              style={inputStyle}
              placeholder="məs. 31 dek 2025"
              placeholderTextColor={colors.mutedForeground}
              value={date}
              onChangeText={setDate}
              returnKeyType="next"
            />
          </View>
          <View style={styles.halfField}>
            <Text style={labelStyle}>SAAT</Text>
            <TextInput
              style={inputStyle}
              placeholder="məs. 19:00"
              placeholderTextColor={colors.mutedForeground}
              value={time}
              onChangeText={setTime}
              returnKeyType="next"
            />
          </View>
        </View>

        <Text style={labelStyle}>YER</Text>
        <TextInput
          style={inputStyle}
          placeholder="məs. Şəhriyar Restoran, Bakı"
          placeholderTextColor={colors.mutedForeground}
          value={location}
          onChangeText={setLocation}
          returnKeyType="next"
        />

        <Text style={[styles.sectionTitle, { color: colors.foreground, marginTop: 8 }]}>Mesaj</Text>

        <Text style={labelStyle}>AÇIQLAMA</Text>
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

        <Text style={[styles.sectionTitle, { color: colors.foreground, marginTop: 8 }]}>Mövzu</Text>
        <View style={styles.themeWrapper}>
          <ThemeSelector selected={theme} onSelect={setTheme} />
        </View>
      </KeyboardAwareScrollViewCompat>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 14,
    gap: 12,
  },
  headerBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: -0.3,
  },
  saveBtn: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
  },
  saveBtnText: {
    fontSize: 15,
    fontFamily: 'Inter_600SemiBold',
  },
  form: {
    paddingHorizontal: 20,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
    letterSpacing: -0.3,
    marginTop: 4,
    marginBottom: 4,
  },
  label: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 1,
    marginBottom: 4,
    marginTop: 8,
  },
  input: {
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
  },
  textArea: {
    height: 110,
    paddingTop: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfField: {
    flex: 1,
  },
  themeWrapper: {
    marginHorizontal: -20,
  },
});
