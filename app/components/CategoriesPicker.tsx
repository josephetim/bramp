import React, { useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CloseIcon } from './Icons';

const { width } = Dimensions.get('window');

const categories = [
  'All Categories',
  'Deposit',
  'Transfer',
  'Swap',
  'All Utilities',
  'Airtime',
  'Data',
  'Cable',
  'Electricity',
];



type CategoriesSelectorProps = {
  onClose: () => void;
  onSelect: (category: string) => void;
  type?: string
}
const CategoriesSelector:React.FC<CategoriesSelectorProps> = ({onClose, onSelect, type}) => {

  const [selected, setSelected] = useState(type === "utilities" ? "All Utilities" : "All Categories");

  const getCatogories = () => {
    if (type === "utilities") {
      return (
        [
          'All Utilities',
          'Airtime',
          'Data',
          'Cable',
          'Electricity',
        ]
      )
    } else if (type === "asset") {
      return (
        [
          'All Categories',
          'Deposit',
          'Transfer',
          'Swap',

        ]
      )
    } else if (type === 'activities') {
      return (
        [
          'All Categories',
          'Token',
          'Utility',
        ]
      )
    }
  }
  const categories = getCatogories()
  return (
    <View style={styles.container}>
      <View style={styles.headerWrapper}>
        <Text style={styles.header}>Categories</Text>
        
        <TouchableOpacity onPress={onClose}>
          <CloseIcon />
        </TouchableOpacity>
      </View>

      <View style={styles.tagsWrapper}>
        <ScrollView contentContainerStyle={styles.tagScroll} horizontal={false} showsVerticalScrollIndicator={false}>
          {categories?.map((cat) => (
            <TouchableOpacity
              key={cat}
              onPress={ () => {
                setSelected(cat)
                onSelect(cat)
              }
               
              }
              style={[styles.tag, selected === cat ? styles.activeTag : styles.inactiveTag]}
            >
              <Text style={[styles.tagText, selected === cat ? styles.activeText : styles.inactiveText]}>
                {cat}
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
    height:300,
    backgroundColor: 'white',
    borderRadius: 24,
    paddingVertical: 24,
    alignSelf: 'center',
    justifyContent: 'flex-start',
    position: 'absolute',
    bottom: 30,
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

export default CategoriesSelector;
