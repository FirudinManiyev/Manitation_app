import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';
import { THEMES, THEME_ORDER, type ThemeKey } from '@/constants/themes';

interface Props {
  selected: ThemeKey;
  onSelect: (key: ThemeKey) => void;
}

function ThemeOption({ themeKey, selected, onSelect }: {
  themeKey: ThemeKey;
  selected: boolean;
  onSelect: (key: ThemeKey) => void;
}) {
  const theme = THEMES[themeKey];
  return (
    <TouchableOpacity
      onPress={() => onSelect(themeKey)}
      activeOpacity={0.8}
      style={[
        styles.option,
        { backgroundColor: theme.cardBg, borderColor: selected ? theme.accent : 'transparent' },
      ]}
    >
      <View style={[styles.iconWrap, { backgroundColor: theme.accent + '22' }]}>
        <Ionicons name={theme.icon} size={20} color={theme.accent} />
      </View>
      <Text style={[styles.name, { color: theme.text }]}>{theme.name}</Text>
      {selected && (
        <View style={[styles.checkBadge, { backgroundColor: theme.accent }]}>
          <Ionicons name="checkmark" size={10} color={theme.bg} />
        </View>
      )}
    </TouchableOpacity>
  );
}

export default function ThemeSelector({ selected, onSelect }: Props) {
  const colors = useColors();
  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.mutedForeground }]}>THEME</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {THEME_ORDER.map(key => (
          <ThemeOption
            key={key}
            themeKey={key}
            selected={selected === key}
            onSelect={onSelect}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 8 },
  label: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 1,
    paddingHorizontal: 20,
  },
  scroll: {
    paddingHorizontal: 16,
    gap: 10,
  },
  option: {
    width: 90,
    paddingVertical: 14,
    paddingHorizontal: 10,
    borderRadius: 14,
    alignItems: 'center',
    gap: 8,
    borderWidth: 2,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    textAlign: 'center',
  },
  checkBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
