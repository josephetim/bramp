import { BankSelectionModal } from '@/app/components/BankSelectionModal';
import images from '@/assets/images/images';
import React, { useState } from 'react';
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');

interface Bank {
  id: string;
  name: string;
  logo?: string;
  color?: string;
}

interface BankSelectionModalProps {
  visible: boolean;
  onClose: () => void;
  onSelectBank: (bank: Bank) => void;
}
const LinkBank: React.FC = () => {

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedBank, setSelectedBank] = useState<Bank | null>(null);

  const handleSelectBank = (bank: Bank) => {
    setSelectedBank(bank);
    console.log('Selected bank:', bank);
  };


  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.innerContainer}>
        {/* Top Icons */}
        <View style={styles.topIcons}>
          <View style={styles.leftIcon}>
            <Image style={{width: 16, height: 16}} source={images.caretLeft} />
          </View>
          <View style={styles.rightIcon}>
          <Image style={{width: 24, height: 24}} source={images.notificationIcon} />

          </View>
        </View>

        {/* Header Text */}
        <View style={styles.textGroup}>
          <Text style={styles.title}>Link your Bank Account</Text>
          <Text style={styles.subtitle}>
            Securely connect your account to withdraw funds instantly. Make
            sure it’s a personal account you can access.
          </Text>
        </View>

        {/* Account Number Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Account Number</Text>
          <TextInput
            placeholder="Enter your account number"
            placeholderTextColor="#868b90"
            style={styles.input}
            keyboardType="numeric"
          />
        </View>

        {/* Bank Dropdown Placeholder */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Choose bank</Text>
          <TouchableOpacity onPress={() => setModalVisible(true)}  style={styles.dropdown}>
            <Text style={styles.dropdownText}>{selectedBank ? selectedBank.name : "Select a bank" }</Text>
            <Image style={{width: 16, height: 16}} source={images.caretDown} />

          </TouchableOpacity>
        </View>

        {/* Submit Button */}
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Link Bank Account</Text>
        </TouchableOpacity>
      </View>

      <BankSelectionModal
              visible={modalVisible}
              onClose={() => setModalVisible(false)}
              onSelectBank={handleSelectBank}
            />
    </ScrollView>
  );
};

export default LinkBank;


const styles = StyleSheet.create({
    container: {
      flexGrow: 1,
      backgroundColor: '#fff',
      paddingHorizontal: 24,
      paddingTop: 36,
      fontFamily: 'Geist',
    },
    innerContainer: {
      flex: 1,
     
    },
    topIcons: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 40,
    },
    leftIcon: {
      width: 24,
      height: 24,
      borderRadius: 50,
      borderWidth: 0.5,
      borderColor: '#04080b',
      alignItems: 'center',
      justifyContent: 'center',
    },
    leftBar: {
      width: 6,
      height: 11,
      backgroundColor: '#04080b',
    },
    rightIcon: {
      width: 24,
      height: 24,
      position: 'relative',
    },
    rightSquare: {
      width: 19,
      height: 17,
      position: 'absolute',
      top: 2,
      left: 2.5,
      borderWidth: 1,
      borderColor: '#0a0712',
    },
    rightLine: {
      width: 8,
      height: 3,
      position: 'absolute',
      top: 19,
      left: 8,
      borderWidth: 1,
      borderColor: '#0a0712',
    },
    textGroup: {
      gap: 8,
      marginBottom: 32,
    },
    title: {
      fontSize: 18,
      fontWeight: '600',
      color: '#04080b',
    },
    subtitle: {
      fontSize: 16,
      color: '#04080b',
      lineHeight: 22,
    },
    inputGroup: {
      marginBottom: 24,
    },
    inputLabel: {
      fontSize: 14,
      color: '#04080b',
      marginBottom: 4,
    },
    input: {
      paddingHorizontal: 12,
      paddingVertical: 16,
      borderWidth: 0.5,
      borderColor: '#868b90',
      borderRadius: 8,
      fontSize: 16,
      color: '#04080b',
    },
    dropdown: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 12,
      paddingVertical: 16,
      borderWidth: 0.5,
      borderColor: '#868b90',
      borderRadius: 8,
      alignItems: 'center',
    },
    dropdownText: {
      fontSize: 16,
      color: '#868b90',
    },
    dropdownArrow: {
      width: 12,
      height: 6,
      backgroundColor: '#04080b',
      transform: [{ rotate: '180deg' }],
    },
    button: {
      height: 48,
      backgroundColor: '#868b90',
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 32,
    },
    buttonText: {
      color: '#fff',
      fontSize: 16,
    },
  });
  