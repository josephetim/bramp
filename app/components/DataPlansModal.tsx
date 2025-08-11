import React, { useMemo, useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Modal from 'react-native-modal';
import { CloseIcon } from './Icons';

const { width } = Dimensions.get('window');

interface DataPlanOption {
  variation_id: string;
  service_name: string;
  service_id: string;
  data_plan: string;
  price: number;
  price_formatted: string;
  availability: string;
}

interface DataPlansModalProps {
  isVisible: boolean;
  onClose: () => void;
  onSelectPlan: (plan: DataPlanOption) => void;
  plans: DataPlanOption[];
}

const TABS = ['Daily', 'Weekly', 'Monthly', 'Others'];

// Utility to extract duration in days from a plan string
const getDurationInDays = (text: string): number | null => {
  const dayMatch = text.match(/(\d+)\s*day/i);
  if (dayMatch) return parseInt(dayMatch[1], 10);

  const weekMatch = text.match(/(\d+)\s*week/i);
  if (weekMatch) return parseInt(weekMatch[1], 10) * 7;

  const monthMatch = text.match(/(\d+)\s*month/i);
  if (monthMatch) return parseInt(monthMatch[1], 10) * 30;

  const yearMatch = text.match(/(\d+)\s*year/i);
  if (yearMatch) return parseInt(yearMatch[1], 10) * 365;

  return null; // could not parse duration
};

const DataPlansModal: React.FC<DataPlansModalProps> = ({ isVisible, plans, onClose, onSelectPlan }) => {
  const [activeTab, setActiveTab] = useState<string>('Daily');

  const filteredPlans = useMemo(() => {
    return plans.filter(plan => {
      const duration = getDurationInDays(plan.data_plan);
      if (duration === null) return activeTab === 'Others'; // unknown durations go to Others

      if (activeTab === 'Daily') return duration < 7;
      if (activeTab === 'Weekly') return duration >= 7 && duration < 28;
      if (activeTab === 'Monthly') return duration >= 28 && duration < 365;
      if (activeTab === 'Others') return duration >= 365;

      return false;
    });
  }, [plans, activeTab]);

  return (
    <Modal isVisible={isVisible} onBackdropPress={onClose}>
      <View style={styles.modalContainer}>
        <View style={styles.header}>
          <Text style={styles.headerText}>Data Plans</Text>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <CloseIcon />
          </TouchableOpacity>
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchText}>Search</Text>
        </View>

        <View style={styles.tabsContainer}>
          {TABS.map((tab, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.tab, activeTab === tab && styles.activeTab]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.plansGrid}>
            {filteredPlans.map((plan, index) => (
              <TouchableOpacity
                key={index}
                style={styles.planCard}
                onPress={() => onSelectPlan(plan)}
              >
                <Text style={styles.planSize}>{plan.data_plan}</Text>
                <Text style={styles.planPrice}>{plan.price_formatted}</Text>
                {/* <Text style={styles.planDuration}>{plan.availability}</Text> */}
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    width: width * 0.9,
    maxHeight: 505,
    backgroundColor: 'white',
    borderRadius: 24,
    paddingVertical: 24,
    alignSelf: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    alignItems: 'center',
    marginBottom: 20,
  },
  headerText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#1E1E1E',
  },
  closeButton: {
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
  searchBox: {
    marginHorizontal: 24,
    height: 48,
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  searchText: {
    color: '#9CA3AF',
    fontSize: 16,
  },
  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderBottomWidth: 0.5,
    borderColor: '#D1D5DB',
    marginBottom: 16,
    paddingBottom: 0,
  },
  tab: {
    paddingBottom: 6,
    borderBottomWidth: 2,
    borderColor: 'transparent',
  },
  activeTab: {
    borderColor: '#047857',
  },
  tabText: {
    color: '#1E1E1E',
    fontSize: 14,
  },
  activeTabText: {
    color: '#047857',
  },
  plansGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    paddingHorizontal: 24,
  },
  planCard: {
     width: (width * 0.9 - 64) / 2,
    backgroundColor: '#FAFFFC',
    borderRadius: 12,
    padding: 8,
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: '#CFD1D3',
    marginBottom: 12,
    
  },
  planSize: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'black',
    fontFamily:"Geist",

  },
  planPrice: {
    fontSize: 12,
    color: 'black',
    fontFamily:"Geist",

  },
  planDuration: {
    fontSize: 12,
    fontFamily:"Geist",
    color: 'black',
  },
});

export default DataPlansModal;
