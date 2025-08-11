import React, { useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CloseIcon } from './Icons';

const { width } = Dimensions.get('window');

const status = [
  'All Status',
  'Successful',
  'Pending',
  'Failed',
  'Approved'
];

type StatusPickerProps = {
  onClose: () => void;
  onSelect: (category: string) => void
}
const StatusPicker:React.FC<StatusPickerProps> = ({onClose, onSelect}) => {
  const [selected, setSelected] = useState('All Status');

  return (
    <View style={styles.container}>
      <View style={styles.headerWrapper}>
        <Text style={styles.header}>Status</Text>
        
        <TouchableOpacity onPress={onClose}>
          <CloseIcon />
        </TouchableOpacity>
      </View>

      <View style={styles.tagsWrapper}>
        <ScrollView contentContainerStyle={styles.tagScroll} horizontal={false} showsVerticalScrollIndicator={false}>
          {status.map((status) => (
            <TouchableOpacity
              key={status}
              onPress={ () => {
                setSelected(status)
                onSelect(status)
              }
               
              }
              style={[styles.tag, selected === status ? styles.activeTag : styles.inactiveTag]}
            >
              <Text style={[styles.tagText, selected === status ? styles.activeText : styles.inactiveText]}>
                {status}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: width * 0.9,
    height: 250,
    backgroundColor: 'white',
    borderRadius: 24,
    paddingVertical: 24,
    alignSelf: 'center',
    justifyContent: 'flex-start',
    position: 'absolute',
    bottom: 20
  },
  headerWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginBottom: 24,
    alignItems: 'center',
  },
  header: {
    fontSize: 18,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  iconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#1A1A1A',
  },
  tagsWrapper: {
    flex: 1,
    paddingHorizontal: 24,
  },
  tagScroll: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  tag: {
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 10,
    marginRight: 10,
    marginBottom: 12,
    borderWidth: 0.5,
  },
  activeTag: {
    backgroundColor: '#ECFDF5',
    borderColor: '#22C55E',
  },
  inactiveTag: {
    backgroundColor: 'white',
    borderColor: '#E5E7EB',
  },
  tagText: {
    fontSize: 14,
  },
  activeText: {
    color: '#22C55E',
  },
  inactiveText: {
    color: '#6B7280',
  },
});

export default StatusPicker;
