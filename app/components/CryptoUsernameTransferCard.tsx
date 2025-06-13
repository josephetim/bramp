import { CloseIcon, ShareIcon } from '@/app/components/Icons';
import images from '@/assets/images/images';
import React from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Modal from 'react-native-modal';
const { width } = Dimensions.get('window');
interface TransferCardProps {
    isModalVisible: boolean;
    handleCloseModal: () => void;
}

const CryptoUsenameTransferCard: React.FC<TransferCardProps> = ({isModalVisible, handleCloseModal}) => {
  return (
    <Modal isVisible={isModalVisible}>

<View style={styles.container}>
      <View style={styles.innerContainer}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerText}>Transfer to username</Text>
          <TouchableOpacity onPress={handleCloseModal} style={styles.circleOutline}>
            <CloseIcon />
          </TouchableOpacity>
        </View>

        {/* Coin Info */}
        <View style={styles.coinInfoContainer}>
          <View style={styles.coinDetails}>
            <Image source={images.bitcoin} style={{width: 40, height: 40}} />
            <View>
              <Text style={styles.coinName}>Bitcoin</Text>
              <Text style={styles.coinAbbr}>BTC</Text>
            </View>
          </View>
          <View style={styles.balanceContainer}>
            <Text style={styles.balanceText}>0 BTC</Text>
            <View style={styles.balanceSubContainer}>
              
              <Text style={styles.balanceNumber}>$0</Text>
            </View>
          </View>
        </View>

        {/* Account Number Input */}
        <View style={styles.inputWrapper}>
          <Text style={styles.inputLabel}>Account Number</Text>
          <View style={styles.inputContainer}>
            <Text style={styles.placeholderText}>Enter your account number</Text>
          </View>
        </View>

        {/* User Info */}
        <View style={styles.userInfoContainer}>
          <Image source={images.avatar} style={styles.avatar} />
          <View>
            <Text style={styles.username}>Hanna Admid</Text>
            <Text style={styles.userHandle}>@hunad</Text>
          </View>
        </View>

        {/* Share Button */}
        <TouchableOpacity style={styles.button}>
          <ShareIcon />
          <Text style={styles.buttonText}>Share Details</Text>
        </TouchableOpacity>
      </View>
    </View>
    </Modal>
    
  );
};

const styles = StyleSheet.create({
  container: {
    width: width * 0.9,
    padding: 24,
    backgroundColor: 'white',
    borderRadius: 24,
    alignSelf: 'center',
  },
  innerContainer: {
    gap: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 18,
    color: '#04080b',
    fontWeight: '500',
  },
  circleOutline: {
    width: 24,
    height: 24,
    borderRadius: 50,
    borderWidth: 0.5,
    borderColor: '#04080b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  smallDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    borderWidth: 1,
    borderColor: '#0a0712',
  },
  coinInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  coinDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  coinIcon: {
    width: 40,
    height: 40,
    backgroundColor: '#f7931a',
  },
  coinLogo: {
    width: 19,
    height: 25,
    backgroundColor: 'white',
  },
  coinName: {
    fontSize: 16,
    color: '#04080b',
    fontWeight: '500',
  },
  coinAbbr: {
    fontSize: 14,
    color: '#04080b',
    fontWeight: '300',
  },
  balanceContainer: {
    alignItems: 'flex-end',
  },
  balanceText: {
    fontSize: 16,
    color: '#04080b',
    fontWeight: '500',
  },
  balanceSubContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  smallArrow: {
    width: 7,
    height: 12,
    backgroundColor: '#04080b',
    marginRight: 4,
  },
  balanceNumber: {
    fontSize: 14,
    color: '#04080b',
  },
  inputWrapper: {
    gap: 4,
  },
  inputLabel: {
    fontSize: 14,
    color: '#04080b',
  },
  inputContainer: {
    backgroundColor: 'white',
    borderWidth: 0.5,
    borderColor: '#868b90',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 16,
  },
  placeholderText: {
    color: '#868b90',
    fontSize: 16,
  },
  userInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  username: {
    fontSize: 16,
    color: '#04080b',
  },
  userHandle: {
    fontSize: 14,
    color: '#04080b',
    fontWeight: '300',
  },
  button: {
    flexDirection: 'row',
    backgroundColor: '#007337',
    borderRadius: 8,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  buttonIcon: {
    width: 15,
    height: 14,
    borderWidth: 1,
    borderColor: 'white',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
  },
});

export default CryptoUsenameTransferCard;
