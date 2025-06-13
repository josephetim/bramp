import images from '@/assets/images/images';
import React, { useState } from 'react';
import {
    Dimensions,
    Image,
    Modal,
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface Bank {
  id: string;
  name: string;
  logo?: any;
  color?: string;
}

interface BankSelectionModalProps {
  visible: boolean;
  onClose: () => void;
  onSelectBank: (bank: Bank) => void;
}

const popularBanks: Bank[] = [
  { id: 'opay', name: 'OPay', logo: images.opay },
  { id: 'access', name: 'Access Bank', logo: images.accessBank },
  { id: 'polaris', name: 'Polaris Bank', logo: images.polaris, color: '#8934ad' },
  { id: 'first', name: 'First Bank', logo: images.firstBank, color: '#162d4c' },
  { id: 'jaiz', name: 'Jaiz Bank', logo: images.jaiz },
  { id: 'zenith', name: 'Zenith Bank', logo: images.zenith },
];

const allBanks: Bank[] = [
  { id: '3line', name: '3Line Card Management Limited' },
  { id: '78finance', name: '78 Finance Company' },
  { id: '9payment', name: '9 Payment Service Bank' },
  { id: 'aaa', name: 'AAA Finance and Investment Company Limited' },
  { id: 'ab', name: 'AB Microfinance Bank' },
  { id: 'abbey', name: 'Abbey Mortgage Bank' },
  { id: 'above', name: 'Above only Microfinance Bank' },
  { id: 'access_list', name: 'Access Bank' },
  { id: 'opay_list', name: 'OPay' },
];

export const BankSelectionModal: React.FC<BankSelectionModalProps> = ({
  visible,
  onClose,
  onSelectBank,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBanks = allBanks.filter(bank =>
    bank.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleBankSelect = (bank: Bank) => {
    onSelectBank(bank);
    onClose();
  };

  const renderPopularBank = (bank: Bank, index: number) => (
    <TouchableOpacity
      key={bank.id}
      style={styles.popularBankItem}
      onPress={() => handleBankSelect(bank)}
      activeOpacity={0.7}
    >
      <View style={[
        styles.popularBankLogo,
        bank.color ? { backgroundColor: bank.color } : styles.defaultLogoBg
      ]}>
        {bank.logo ? (
          <Image source={bank.logo} style={styles.logoImage} />
        ) : (
          <View style={styles.defaultLogo} />
        )}
      </View>
      <Text style={styles.popularBankText}>{bank.name}</Text>
    </TouchableOpacity>
  );

  const renderBankItem = (bank: Bank) => (
    <TouchableOpacity
      key={bank.id}
      style={styles.bankItem}
      onPress={() => handleBankSelect(bank)}
      activeOpacity={0.7}
    >
      <View style={styles.bankIcon}>
        <Image  
        style={{width: 20, height: 20}}
            source={images.bankIcon}
        />
      </View>
      <Text style={styles.bankItemText}>{bank.name}</Text>
    </TouchableOpacity>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <View style={styles.modalContainer}>
          <Pressable style={styles.modalContent} onPress={(e) => e.stopPropagation()}>
            <SafeAreaView style={styles.safeArea}>
              {/* Header */}
              <View style={styles.header}>
                <Text style={styles.headerTitle}>Select a bank</Text>
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={onClose}
                  activeOpacity={0.7}
                >
                  <View  />
                  <Image
                  style={styles.closeIcon}
                    source={images.closeIcon}
                  />
                </TouchableOpacity>
              </View>

              {/* Search Input */}
              <View style={styles.searchContainer}>
                <View style={styles.searchInput}>
                  <View style={styles.searchIconContainer}>
                    <View style={styles.searchIcon} />
                    <Text style={styles.searchPlaceholder}>Search bank name</Text>
                  </View>
                </View>
              </View>

              <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                {/* Popular Banks */}
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Popular Banks</Text>
                  <View style={styles.popularBanksContainer}>
                    <View style={styles.popularBanksGrid}>
                      {popularBanks.slice(0, 3).map(renderPopularBank)}
                    </View>
                    <View style={styles.popularBanksGrid}>
                      {popularBanks.slice(3, 6).map(renderPopularBank)}
                    </View>
                  </View>
                </View>

                {/* All Banks List */}
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>A</Text>
                  <View style={styles.banksList}>
                    {filteredBanks.map(renderBankItem)}
                  </View>
                </View>
              </ScrollView>
            </SafeAreaView>
          </Pressable>
        </View>
      </Pressable>
    </Modal>
  );
};

// Parent Component Example
const ParentComponent: React.FC = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedBank, setSelectedBank] = useState<Bank | null>(null);

  const handleSelectBank = (bank: Bank) => {
    setSelectedBank(bank);
    console.log('Selected bank:', bank);
  };

  return (
    <View style={styles.parentContainer}>
      <TouchableOpacity
        style={styles.openModalButton}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.openModalButtonText}>
          {selectedBank ? selectedBank.name : 'Select Bank'}
        </Text>
      </TouchableOpacity>

      <BankSelectionModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSelectBank={handleSelectBank}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  // Parent Component Styles
  parentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  openModalButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  openModalButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },

  // Modal Styles
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: screenHeight * 0.9,
    minHeight: screenHeight * 0.6,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#04080b',
  },
  closeButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#04080b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeIcon: {
    width: 24,
    height: 24,

  },

  // Search
  searchContainer: {
    marginBottom: 24,
  },
  searchInput: {
    padding: 12,
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: '#868b90',
  },
  searchIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchIcon: {
    width: 16,
    height: 16,
    marginRight: 8,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#868b90',
  },
  searchPlaceholder: {
    color: '#868b90',
    fontSize: 16,
  },

  // Scroll View
  scrollView: {
    flex: 1,
  },

  // Sections
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#04080b',
    marginBottom: 16,
  },

  // Popular Banks
  popularBanksContainer: {
    backgroundColor: '#fafffc',
    borderRadius: 16,
    borderWidth: 0.2,
    borderColor: '#cfd1d3',
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  popularBanksGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  popularBankItem: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 8,
  },
  popularBankLogo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  defaultLogoBg: {
    backgroundColor: 'white',
  },
  logoImage: {
    width: 28,
    height: 28,
    borderRadius: 14,
  },
  defaultLogo: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#f0f0f0',
  },
  popularBankText: {
    fontSize: 14,
    color: '#04080b',
    textAlign: 'center',
    lineHeight: 16.8,
  },

  // Banks List
  banksList: {
    gap: 16,
  },
  bankItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  bankIcon: {
    width: 32,
    height: 32,
    backgroundColor: '#fafffc',
    borderRadius: 16,
    borderWidth: 0.2,
    borderColor: '#cfd1d3',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  bankIconInner: {
    width: 20,
    height: 20,
    backgroundColor: '#007337',
    borderRadius: 2,
  },
  bankItemText: {
    fontSize: 14,
    color: '#04080b',
    lineHeight: 16.8,
    flex: 1,
  },
});

export default ParentComponent;