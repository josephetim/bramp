import { LinearGradient } from 'expo-linear-gradient';
import React, { useRef, useState } from 'react';
import {
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
const { width } = Dimensions.get('window');

const ITEM_HEIGHT = 40;
const VISIBLE_ITEMS = 5;
const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];
const years = Array.from({ length: 20 }, (_, i) => 2020 + i);

type MonthYearPickerProps = {
  onConfirm: (value: string) => void;
  title?: string
};
const MonthYearPicker:React.FC<MonthYearPickerProps> = ({onConfirm, title}) => {
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(months.indexOf('June'));
  const [selectedYearIndex, setSelectedYearIndex] = useState(years.indexOf(2025));

  const monthScrollRef = useRef<ScrollView>(null);
  const yearScrollRef = useRef<ScrollView>(null);

  const handleScroll = (
    event: NativeSyntheticEvent<NativeScrollEvent>,
    data: string[],
    setSelectedIndex: (val: number) => void
  ) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    const index = Math.round(offsetY / ITEM_HEIGHT);
    setSelectedIndex(index);
  };

  const scrollToItem = (ref: any, index: number) => {
    ref.current?.scrollTo({ y: index * ITEM_HEIGHT, animated: true });
  };

  const handleConfirm = () => {
    const selectedValue = `${months[selectedMonthIndex]} ${years[selectedYearIndex]}`;
    onConfirm(selectedValue); // Pass selected value to parent
  };

  return (
    <View style={styles.container}>
            { title && <Text style={[styles.title, {fontSize: 20, fontWeight: 'bold'}]}>{title}</Text>}

      <View style={styles.selectorSection}>
        {/* Month Picker */}
        <View style={styles.scrollContainer}>
          <LinearGradient
            colors={['rgba(255,255,255,1)', 'rgba(255,255,255,0)']}
            style={styles.fadeTop}
            pointerEvents="none"
          />
          <ScrollView
            ref={monthScrollRef}
            showsVerticalScrollIndicator={false}
            snapToInterval={ITEM_HEIGHT}
            decelerationRate="fast"
            onScroll={(e) => handleScroll(e, months, setSelectedMonthIndex)}
            scrollEventThrottle={16}
            contentContainerStyle={{ paddingVertical: ITEM_HEIGHT }}
          >
            {months.map((month, index) => (
              <TouchableOpacity
                key={month}
                onPress={() => {
                  setSelectedMonthIndex(index);
                  scrollToItem(monthScrollRef, index);
                }}
              >
                <View style={[styles.item, index === selectedMonthIndex && styles.selectedItem]}>
                  <Text style={[styles.text, index === selectedMonthIndex && styles.selectedText]}>
                    {month}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
          <LinearGradient
            colors={['rgba(255,255,255,0)', 'rgba(255,255,255,1)']}
            style={styles.fadeBottom}
            pointerEvents="none"
          />
        </View>

        {/* Year Picker */}
        <View style={styles.scrollContainer}>
          <LinearGradient
            colors={['rgba(255,255,255,1)', 'rgba(255,255,255,0)']}
            style={styles.fadeTop}
            pointerEvents="none"
          />
          <ScrollView
            ref={yearScrollRef}
            showsVerticalScrollIndicator={false}
            snapToInterval={ITEM_HEIGHT}
            decelerationRate="fast"
            onScroll={(e) => handleScroll(e, years.map(String), setSelectedYearIndex)}
            scrollEventThrottle={16}
            contentContainerStyle={{ paddingVertical: ITEM_HEIGHT }}
          >
            {years.map((year, index) => (
              <TouchableOpacity
                key={year}
                onPress={() => {
                  setSelectedYearIndex(index);
                  scrollToItem(yearScrollRef, index);
                }}
              >
                <View style={[styles.item, index === selectedYearIndex && styles.selectedItem]}>
                  <Text style={[styles.text, index === selectedYearIndex && styles.selectedText]}>
                    {year}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
          <LinearGradient
            colors={['rgba(255,255,255,0)', 'rgba(255,255,255,1)']}
            style={styles.fadeBottom}
            pointerEvents="none"
          />
        </View>
      </View>

      <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
        <Text style={styles.confirmText}>
          Confirm {months[selectedMonthIndex]} {years[selectedYearIndex]}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: width * 0.9,
    alignSelf: 'center',
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',

    color: '#1E1E1E',
  },
  selectorSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 20,
  },
  scrollContainer: {
    height: ITEM_HEIGHT * VISIBLE_ITEMS,
    overflow: 'hidden',
    flex: 1,
    position: 'relative',
  },
  item: {
    height: ITEM_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedItem: {
    borderRadius: 12,
    backgroundColor: '#D1FAE5',
  },
  text: {
    fontSize: 16,
    color: '#374151',
  },
  selectedText: {
    color: '#047857',
    fontWeight: 'bold',
  },
  confirmButton: {
    marginTop: 30,
    backgroundColor: '#047857',
    paddingVertical: 14,
    borderRadius: 100,
    alignItems: 'center',
  },
  confirmText: {
    color: '#fff',
    fontSize: 16,
  },
  fadeTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: ITEM_HEIGHT,
    zIndex: 1,
  },
  fadeBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: ITEM_HEIGHT,
    zIndex: 1,
  },
});

export default MonthYearPicker;
