import { CloseIcon } from '@/app/components/Icons';
import images from '@/assets/images/images';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import {
  Alert,
  Clipboard,
  Dimensions,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

const { width } = Dimensions.get('window');



const DepositScreen: React.FC = () => {

  const params = useLocalSearchParams();
  // const walletAddress = '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa';

  const handleCopy = () => {
    Clipboard.setString(params.walletAddress);
    Alert.alert('Copied', 'Wallet address copied to clipboard');
  };

  return (
   
    <ImageBackground source={images.depositBackground} style={styles.container}>
        
            <View style={styles.topSection}>
                <Image 
               style={{width: 250, height: 250}}
                    source={{uri: params.qrCode}}
               /> 
               {/* <QRCode value={params.walletAddress || "bramp"} size={250} /> */}

            </View>
       
  

      <View style={styles.bottomSheet}>
        <View style={styles.sectionHeader}>
          <Text style={styles.title}>Deposit {params.name}</Text>
          <TouchableOpacity onPress={() => router.back()} style={styles.dotOutline}>
            <CloseIcon />
          </TouchableOpacity>
        </View>

        <View style={styles.detailsSection}>
          <View style={styles.row}>
            <Text style={styles.label}>Minimum Deposit</Text>
            <Text style={styles.value}>0.00001BTC</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Network</Text>
            <Text style={styles.value}>{params.network}</Text>
          </View>

          <View style={styles.walletSection}>
            <Text style={styles.label}>Wallet Address</Text>
            <View style={styles.walletBox}>
              <Text style={styles.walletText}>{params.walletAddress}</Text>
              <TouchableOpacity style={styles.copyBtn} onPress={handleCopy}>
                <View style={styles.copyIcon}>
                  <Image source={images.copy}  style={{width: 16, height: 16}}/>
                </View>
                <Text style={styles.copyText}>Copy</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.buttonGroup}>
          <TouchableOpacity style={styles.outlineBtn}>
            <Text style={styles.outlineText}>Save as Image</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filledBtn} >
            <Text style={styles.filledText}>Share Address</Text>
          </TouchableOpacity>
        </View>
      </View>
  
    </ImageBackground>
    
  );
};

export default DepositScreen;
const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundImage: images.splashIcon
    },
    topSection: {
      alignItems: 'center',
      marginTop: 82,
    },
    imageBox: {
      width: 250,
      height: 250,
      backgroundColor: '#04130a',
      borderRadius: 24,

    },
    bottomSheet: {
      position: 'absolute',
      bottom: 0,
     
      width: '100%',
      padding: 24,
      backgroundColor: '#fff',
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 24,
    },
    title: {
      fontSize: 20,
      fontWeight: '500',
      color: '#04080b',
    },
    dotOutline: {
      width: 24,
      height: 24,
      borderRadius: 12,
      borderWidth: 0.5,
      borderColor: '#04080b',
      justifyContent: 'center',
      alignItems: 'center',
    },
    dotInner: {
      width: 7,
      height: 7,
      borderRadius: 4,
      backgroundColor: '#0a0712',
    },
    detailsSection: {
      gap: 16,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    label: {
      fontSize: 14,
      color: '#04080b',
    },
    value: {
      fontSize: 14,
      fontWeight: '500',
      color: '#04080b',
    },
    walletSection: {
      marginTop: 12,
    },
    walletBox: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 12,
      borderWidth: 0.5,
      borderColor: '#868b90',
      borderRadius: 8,
      marginTop: 8,
    },
    walletText: {
      flex: 1,
      fontSize: 16,
      color: '#04080b',
    },
    copyBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 8,
      borderWidth: 0.5,
      borderColor: '#007337',
      backgroundColor: '#fafffc',
      borderRadius: 8,
    },
    copyIcon: {
      width: 16,
      height: 16,
      marginRight: 4,
    },
    copySquare1: {
      position: 'absolute',
      left: 6,
      top: 6,
      width: 8.67,
      height: 8.67,
      borderWidth: 1,
      borderColor: '#007337',
    },
    copySquare2: {
      position: 'absolute',
      left: 1.33,
      top: 1.33,
      width: 10,
      height: 10,
      borderWidth: 1,
      borderColor: '#007337',
    },
    copyText: {
      fontSize: 14,
      color: '#007337',
    },
    buttonGroup: {
      flexDirection: 'row',
      gap: 12,
      marginTop: 24,
    },
    outlineBtn: {
      flex: 1,
      height: 48,
      borderRadius: 8,
      borderColor: '#007337',
      borderWidth: 0.5,
      justifyContent: 'center',
      alignItems: 'center',
    },
    filledBtn: {
      flex: 1,
      height: 48,
      borderRadius: 8,
      backgroundColor: '#007337',
      justifyContent: 'center',
      alignItems: 'center',
    },
    outlineText: {
      color: '#007337',
      fontSize: 16,
    },
    filledText: {
      color: '#fff',
      fontSize: 16,
    },
  });
  