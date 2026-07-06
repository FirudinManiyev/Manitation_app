import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Platform,
  StyleSheet,
} from 'react-native';
import DateTimePicker, { type DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';

type Mode = 'date' | 'time';

interface Props {
  value: string;
  onChange: (value: string) => void;
  mode: Mode;
  placeholder: string;
}

const AZ_MONTHS = [
  'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'İyun',
  'İyul', 'Avqust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr',
];

function formatDate(d: Date): string {
  return `${d.getDate()} ${AZ_MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

function formatTime(d: Date): string {
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

export default function DateTimeInput({ value, onChange, mode, placeholder }: Props) {
  const colors = useColors();
  const [show, setShow] = useState(false);
  const [tempDate, setTempDate] = useState(new Date());

  // Android — native dialog closes automatically
  const handleAndroid = (_evt: DateTimePickerEvent, date?: Date) => {
    setShow(false);
    if (date) onChange(mode === 'date' ? formatDate(date) : formatTime(date));
  };

  // iOS spinner — updates tempDate without closing
  const handleIOS = (_evt: DateTimePickerEvent, date?: Date) => {
    if (date) setTempDate(date);
  };

  const handleOpen = () => {
    setTempDate(new Date());
    setShow(true);
  };

  return (
    <>
      <TouchableOpacity
        onPress={handleOpen}
        activeOpacity={0.75}
        style={[
          styles.touchable,
          {
            backgroundColor: colors.card,
            borderColor: value ? colors.primary + '70' : colors.border,
          },
        ]}
      >
        <Text style={[styles.valueText, { color: value ? colors.foreground : colors.mutedForeground }]}>
          {value || placeholder}
        </Text>
        <Ionicons
          name={mode === 'date' ? 'calendar-outline' : 'time-outline'}
          size={17}
          color={value ? colors.primary : colors.mutedForeground}
        />
      </TouchableOpacity>

      {/* Android: inline dialog */}
      {show && Platform.OS === 'android' && (
        <DateTimePicker
          value={tempDate}
          mode={mode}
          display="default"
          onChange={handleAndroid}
        />
      )}

      {/* iOS: bottom sheet modal */}
      {show && Platform.OS === 'ios' && (
        <Modal transparent animationType="slide" statusBarTranslucent>
          <View style={styles.modalBg}>
            <View style={[styles.sheet, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.sheetHandle} />
              <View style={styles.sheetHeader}>
                <TouchableOpacity onPress={() => setShow(false)} style={styles.sheetBtn}>
                  <Text style={[styles.btnText, { color: colors.mutedForeground }]}>Ləğv et</Text>
                </TouchableOpacity>
                <Text style={[styles.sheetTitle, { color: colors.foreground }]}>
                  {mode === 'date' ? 'Tarix seçin' : 'Saat seçin'}
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    onChange(mode === 'date' ? formatDate(tempDate) : formatTime(tempDate));
                    setShow(false);
                  }}
                  style={styles.sheetBtn}
                >
                  <Text style={[styles.btnText, { color: colors.primary, fontFamily: 'Inter_700Bold' }]}>
                    Hazır
                  </Text>
                </TouchableOpacity>
              </View>
              <DateTimePicker
                value={tempDate}
                mode={mode}
                display="spinner"
                onChange={handleIOS}
                style={styles.picker}
                locale="az-AZ"
              />
            </View>
          </View>
        </Modal>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  touchable: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1.5,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  valueText: {
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    flex: 1,
  },
  modalBg: {
    flex: 1,
    backgroundColor: '#00000088',
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderBottomWidth: 0,
    paddingBottom: 40,
    alignItems: 'center',
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#FFFFFF30',
    marginTop: 12,
    marginBottom: 4,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  sheetBtn: {
    minWidth: 70,
    paddingVertical: 4,
  },
  btnText: {
    fontSize: 16,
    fontFamily: 'Inter_500Medium',
  },
  sheetTitle: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
  },
  picker: {
    width: '100%',
    height: 200,
  },
});
