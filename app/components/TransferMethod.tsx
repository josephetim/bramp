import { CloseIcon } from '@/app/components/Icons';
import images from '@/assets/images/images';
import { router } from 'expo-router';
import React from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Modal from 'react-native-modal';


const { width } = Dimensions.get('window');

interface TransferMethodProps {
    isModalVisible: boolean;
    handleModalClose: () => void;
    token?: any
}

const TransferMethodCard: React.FC<TransferMethodProps> = ({isModalVisible, token, handleModalClose}) => {

    const handleUsernameTransfer = () => {
        handleModalClose();
       
        router.push({pathname: "/components/TransferFiat", params: {token: JSON.stringify(token)}})
      } 

    const handleExternalWalletTransfer = () => {
      router.push({pathname: "/components/TransferToExternalWallet", params: {token: JSON.stringify(token)}})
    }
  return (
    <Modal style={styles.modal}  isVisible={isModalVisible}>
        <View style={styles.container}>
      <View style={styles.contentWrapper}>
        <View style={styles.headerRow}>
          <Text style={styles.headerText}>Choose Transfer Method</Text>
          <TouchableOpacity onPress={handleModalClose} style={styles.iconOutline}>
           <CloseIcon />
          </TouchableOpacity>
        </View>

        <View style={styles.cardList}>
          <TouchableOpacity onPress={handleUsernameTransfer} style={styles.card}>
            <View style={styles.iconCircle}>
              <Image style={{width: 20, height: 20}} source={images.user} />
            </View>
            <View style={styles.textBlock}>
              <Text style={styles.cardTitle}>Send to a Bramp username</Text>
              <Text style={styles.cardSub}>Fast and easy with no hidden fees.</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleExternalWalletTransfer} style={styles.card}>
            <View style={styles.iconCircle}>
            <Image style={{width: 20, height: 20}} source={images.qrCodeSmall} />
            </View>
            <View style={styles.textBlock}>
              <Text style={styles.cardTitle}>Transfer to an external wallet</Text>
              <Text style={styles.cardSub}>Securely transfer to an external wallet.</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
    </Modal>
    
  );
};

const styles = StyleSheet.create({
    modal: {
        position: 'absolute',
        bottom: 50
    },
    container: {
      width: width * 0.9,
      backgroundColor: 'white',
      padding: 24,
      borderRadius: 24,
      alignSelf: 'center',
      marginVertical: 12,
    },
    contentWrapper: {
      gap: 24,
    },
    headerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    headerText: {
      fontSize: 18,
      fontWeight: '500',
      color: '#04080b',
    },
    iconOutline: {
      width: 24,
      height: 24,
      borderRadius: 999,
      borderColor: '#04080b',
      borderWidth: 0.5,
      justifyContent: 'center',
      alignItems: 'center',
    },
    innerIconOutline: {
      width: 7,
      height: 7,
      borderColor: '#0a0712',
      borderWidth: 1,
    },
    cardList: {
      gap: 16,
    },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 16,
      paddingHorizontal: 12,
      backgroundColor: '#fafffc',
      borderRadius: 16,
      borderColor: '#cfd1d3',
      borderWidth: 0.5,
      gap: 12,
    },
    iconCircle: {
      width: 40,
      height: 40,
      padding: 8,
      backgroundColor: '#007337',
      borderRadius: 999,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 0.2,
      borderColor: '#cfd1d3',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
    },
    userIcon: {
      width: 15,
      height: 16,
      borderWidth: 1,
      borderColor: 'white',
    },
    walletIcon: {
      width: 20,
      height: 20,
      backgroundColor: 'white',
    },
    textBlock: {
      flex: 1,
      gap: 4,
    },
    cardTitle: {
      fontSize: 16,
      color: '#04080b',
    },
    cardSub: {
      fontSize: 12,
      color: '#04080b',
    },
  });
  

export default TransferMethodCard;
