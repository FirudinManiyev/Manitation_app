import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { useColors } from '@/hooks/useColors';

type Mode = 'date' | 'time';

interface Props {
  value: string;
  onChange: (value: string) => void;
  mode: Mode;
  placeholder: string;
}

// Web fallback: plain text input (DateTimePicker is native-only)
export default function DateTimeInput({ value, onChange, mode, placeholder }: Props) {
  const colors = useColors();
  return (
    <TextInput
      style={[
        styles.input,
        {
          backgroundColor: colors.card,
          borderColor: value ? colors.primary + '70' : colors.border,
          color: value ? colors.foreground : colors.mutedForeground,
          fontFamily: 'Inter_400Regular',
        },
      ]}
      value={value}
      onChangeText={onChange}
      placeholder={placeholder}
      placeholderTextColor={colors.mutedForeground}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1.5,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 15,
  },
});
