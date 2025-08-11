/**
 * This component allows the user to pick a date either by selecting a specific month and year,
 * or by choosing a predefined time frame (3 months, 6 months, or custom with date range).
 */

import dayjs from 'dayjs';
import React, { useEffect, useState } from 'react';
import { Dimensions, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CloseIcon } from './Icons';
import MonthYearPicker from './MonthYearPicker';
const { width } = Dimensions.get('window');

type DateRangeSelectorProps = {
  onConfirm: (value: { mode: 'month' | 'range'; data: string | { start: string; end: string; duration: string } }) => void;

  onClose: () => void;
};

const DateRangeSelector: React.FC<DateRangeSelectorProps> = ({onConfirm, onClose}) => {
  const [activeTab, setActiveTab] = useState<'month' | 'timeframe'>('month');
  const [duration, setDuration] = useState<'3m' | '6m' | 'custom'>();
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [monthYear, setMonthYear] = useState('');
  const [isConfirmDisabled, setIsConfirmDisabled] = useState(true)

  const handleDateSelect = (date: string, type: 'start' | 'end' | 'month') => {
    if (type === 'start') {
      setStartDate(date);
      setShowStartPicker(false);
    } else if (type === 'end') {
      setEndDate(date);
      setShowEndPicker(false);
    } else {
      setMonthYear(date);
      setShowMonthPicker(false);
    }
    setIsConfirmDisabled(false)

  };

  const handleConfirmClick = () => {

    if (activeTab === 'month') {
      onConfirm({ mode: 'month', data: monthYear });
    } else {
      onConfirm({
        mode: 'range',
        data: { start: startDate, end: endDate, duration },
       
      });
    }
  };


  useEffect(() => {
    if (duration === '3m' || duration === '6m') {
      const now = dayjs();
      const futureDate = duration === '3m' ? now.subtract(3, 'month') : now.subtract(6, 'month');
  
      setStartDate(now.format('MMMM YYYY'));
      setEndDate(futureDate.format('MMMM YYYY'));
      setIsConfirmDisabled(false)
    }
  }, [duration]);

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.title}>Date</Text>
        <TouchableOpacity onPress={onClose}>
        <CloseIcon />
        </TouchableOpacity>
       
      </View>

      <View style={styles.tabRow}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'month' && styles.activeTab]}
          onPress={() => setActiveTab('month')}
        >
          <Text style={[styles.tabText, activeTab === 'month' && styles.activeTabText]}>Month</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'timeframe' && styles.activeTab]}
          onPress={() => setActiveTab('timeframe')}
        >
          <Text style={[styles.tabText, activeTab === 'timeframe' && styles.activeTabText]}>Time Frame</Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'month' ? (
        <>
          <TouchableOpacity style={styles.dateFieldBox} onPress={() => setShowMonthPicker(true)}>
            <Text style={styles.label}>Pick Month</Text>
            <View style={styles.dateField}><Text style={styles.dateText}>{monthYear || 'Pick a date'}</Text></View>
          </TouchableOpacity>
        </>
      ) : (
        <View style={styles.rangeSelectorBox}>
          <Text style={styles.label}>Duration</Text>
          <View style={styles.durationRow}>
            {['3m', '6m', 'custom'].map(opt => (
              <TouchableOpacity
                key={opt}
                style={[styles.durationButton, duration === opt && styles.durationActive]}
                onPress={() => setDuration(opt as '3m' | '6m' | 'custom')}
              >
                <Text style={duration === opt ? styles.durationActiveText : styles.durationText}>
                  {opt === '3m' ? '3 months' : opt === '6m' ? '6 months' : 'Custom'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {duration === 'custom' && (
            <>
              <TouchableOpacity style={styles.dateFieldBox} onPress={() => setShowStartPicker(true)}>
                <Text style={styles.label}>Start Date</Text>
                <View style={styles.dateField}><Text style={styles.dateText}>{startDate || 'Pick a date'}</Text></View>
              </TouchableOpacity>
              <TouchableOpacity style={styles.dateFieldBox} onPress={() => setShowEndPicker(true)}>
                <Text style={styles.label}>End Date</Text>
                <View style={styles.dateField}><Text style={styles.dateText}>{endDate || 'Pick a date'}</Text></View>
              </TouchableOpacity>
            </>
          )}
        </View>
      )}

<TouchableOpacity style={[styles.confirmButton, isConfirmDisabled ? {backgroundColor: "grey"} : '']} disabled={isConfirmDisabled} onPress={handleConfirmClick}>
        <Text style={styles.confirmText}>Confirm</Text>
      </TouchableOpacity>
      <Modal visible={showMonthPicker} transparent animationType="slide">
        <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.3)' }}>
          <MonthYearPicker onConfirm={(date) => handleDateSelect(date, 'month')} />
        </View>
      </Modal>

      <Modal visible={showStartPicker} transparent animationType="slide">
        <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.3)' }}>
        
          <MonthYearPicker title='Start Date' onConfirm={(date) => handleDateSelect(date, 'start')} />
        </View>
      </Modal>

      <Modal visible={showEndPicker} transparent animationType="slide">
        <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.3)' }}>
          <MonthYearPicker title='End Date' onConfirm={(date) => handleDateSelect(date, 'end')} />
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: width * 0.9, 
    backgroundColor: '#fff',
    paddingVertical: 20,
    paddingHorizontal: 24,
    borderRadius: 16,
    margin: 16,
    alignSelf: 'center'
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    color: '#1E1E1E',
  },
  indicatorCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#1E1E1E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1E1E1E',
  },
  tabRow: {
    flexDirection: 'row',
    marginBottom: 12,
    borderBottomWidth: 0.5,
    borderColor: '#ccc',
  },
  tabButton: {
    paddingBottom: 10,
    marginRight: 20,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderColor: '#047857',
  },
  tabText: {
    fontSize: 14,
    color: '#374151',
  },
  activeTabText: {
    color: '#047857',
    fontWeight: '600',
  },
  rangeSelectorBox: {
    marginTop: 12,
  },
  label: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  durationRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  durationButton: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#D1D5DB',
    alignItems: 'center',
  },
  durationActive: {
    backgroundColor: '#ECFDF5',
    borderColor: '#047857',
  },
  durationText: {
    color: '#4B5563',
    fontSize: 14,
  },
  durationActiveText: {
    color: '#047857',
    fontWeight: '600',
    fontSize: 14,
  },
  dateFieldBox: {
    marginBottom: 16,
  },
  dateField: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#D1D5DB',
  },
  dateText: {
    color: '#1E1E1E',
    fontSize: 16,
  },

  confirmButton: {
    marginTop: 20,
    backgroundColor: '#047857',
    paddingVertical: 14,
    borderRadius: 100,
    alignItems: 'center',
  },
  confirmText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default DateRangeSelector;
