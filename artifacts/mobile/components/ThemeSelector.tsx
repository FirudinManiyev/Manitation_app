import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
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
      activeOpacity={0.75}
      style={[
        styles.option,
        selected && { borderColor: theme.accent, borderWidth: 2.5 },
        !selected && { borderColor: theme.accent + '25', borderWidth: 1.5 },
      ]}
    >
      <LinearGradient
        colors={[theme.cardBg, theme.bg]}
        style={styles.optionGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        <View style={[styles.iconWrap, { backgroundColor: theme.accent + '30' }]}>
          <Ionicons name={theme.icon} size={22} color={theme.accent} />
        </View>
        <Text style={[styles.name, { color: theme.text }]} numberOfLines={2}>
          {theme.name}
        </Text>
        {selected && (
          <View style={[styles.checkBadge, { backgroundColor: theme.accent }]}>
            <Ionicons name="checkmark" size={10} color={theme.bg} />
          </View>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
}

export default function ThemeSelector({ selected, onSelect }: Props) {
  const colors = useColors();
  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.mutedForeground }]}>MÖVZU</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
        decelerationRate="fast"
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
  container: { gap: 10 },
  label: {
    fontSize: 10,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 1.5,
    paddingHorizontal: 20,
  },
  scroll: {
    paddingHorizontal: 16,
    gap: 10,
    paddingVertical: 4,
  },
  option: {
    width: 88,
    borderRadius: 18,
    overflow: 'hidden',
  },
  optionGradient: {
    paddingVertical: 16,
    paddingHorizontal: 8,
    alignItems: 'center',
    gap: 8,
    minHeight: 106,
    justifyContent: 'center',
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    textAlign: 'center',
    lineHeight: 15,
  },
  checkBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
