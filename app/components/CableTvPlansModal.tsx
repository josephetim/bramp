import React, { useMemo, useState } from 'react';
import { Dimensions, Image, ImageSourcePropType, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Modal from 'react-native-modal';
import { CloseIcon } from './Icons';

interface Plan {
  name: string;
  price: string;
  icon: ImageSourcePropType;
  group: string;
}

interface PlanSelectorModalProps {
  isVisible: boolean;
  onClose: () => void;
  plans: Plan[];
  onSelect: (plan: Plan) => void;
}

const groupPlans = (plans: Plan[]) => {
  return plans.reduce((acc, plan) => {
    if (!acc[plan.group]) acc[plan.group] = [];
    acc[plan.group].push(plan);
    return acc;
  }, {} as Record<string, Plan[]>);
};

const CableTvPlansModal: React.FC<PlanSelectorModalProps> = ({ isVisible, onClose, plans, onSelect }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPlans = useMemo(() => {
    if (!searchQuery.trim()) return plans;
    return plans.filter(plan =>
      plan.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
    );
  }, [plans, searchQuery]);

  const grouped = useMemo(() => groupPlans(filteredPlans), [filteredPlans]);
  const sortedGroupKeys = useMemo(() => Object.keys(grouped).sort(), [grouped]);

  return (
    <Modal isVisible={isVisible} onBackdropPress={onClose} style={styles.modal}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Select a package</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <CloseIcon />
          </TouchableOpacity>
        </View>

        <View style={styles.searchBox}>
          <TextInput
            placeholder="Search package"
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={styles.searchInput}
            placeholderTextColor="#D3D3D3"
          />
        </View>

        <ScrollView style={styles.scrollContainer}>
          {sortedGroupKeys.map((groupName) => (
            <View key={groupName} style={styles.groupSection}>
              <Text style={styles.groupTitle}>{groupName}</Text>
              {grouped[groupName].map((plan, idx) => (
                <TouchableOpacity key={idx} style={styles.planItem} onPress={() => onSelect(plan)}>
                  <View style={styles.planLeft}>
                    <Image source={plan.icon} style={styles.planIcon} />
                    <Text style={styles.planName}>{plan.name}</Text>
                  </View>
                  <Text style={styles.planPrice}>{plan.price}</Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </ScrollView>
      </View>
    </Modal>
  );
};

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  modal: { justifyContent: 'flex-end', margin: 0 },
  container: {
    width: width,
    maxHeight: '90%',
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000'
  },
  closeBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#000',
    justifyContent: 'center',
    alignItems: 'center'
  },
  searchBox: {
    borderRadius: 8,
    borderColor: '#D3D3D3',
    borderWidth: 1,
    marginBottom: 16
  },
  searchInput: {
    fontSize: 16,
    color: '#000'
  },
  scrollContainer: { flexGrow: 1 },
  groupSection: { marginBottom: 16 },
  groupTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
    color: '#000'
  },
  planItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#D3D3D3'
  },
  planLeft: { flexDirection: 'row', alignItems: 'center' },
  planIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#D3D3D3',
    marginRight: 8
  },
  planName: { fontSize: 14, color: '#000' },
  planPrice: { fontSize: 14, color: '#000' }
});

export default CableTvPlansModal;
