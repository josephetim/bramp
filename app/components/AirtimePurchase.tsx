import images from '@/assets/images/images';
import React, { useEffect, useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Modal from 'react-native-modal';
import { purchaseAirtime } from '../api/services/userService';
import { useAlert } from '../context/AlertContext';
import { useNGNWalletBalance } from '../hooks/useNGNWalletBalance';
import ConfirmPaymentCard from './ConfirmPaymentCard';
import GoogleAuthModal from './GoogleAuthModal';
import { ActivityIcon, GoBack } from './Icons';
import Pin2FA from './Pin2FA';
import TransactionDetails from './TransactionDetails';
import TransactionSuccessCard from './TransactionSuccessCard';
import UtilityBalanceCard from './UtilityBalanceCard';



const screenWidth = Dimensions.get('window').width;

const AirtimePurchase = () => {
  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState('');
  const [isGoogleAuthModalVisible, setIsGoogleAuthModalVisible] = useState(false);
  const [isPinModalVisible, setIsPinModalVisible] = useState(false);
  const [userPin, setUserPin] = useState('')
  const [authLoading, setAuthLoading] = useState(false);
  const [serviceId, setServiceId] = useState('');
  const { showAlert } = useAlert();
  const [selectedIcon, setSelectedIcon] = useState();
  const [isConfirmModalVisible, setIsConfirmModalVisible] = useState(false);
  const [isSuccessModalVisible, setIsSuccessModalVisible] = useState(false);
  const [isDetailsModalVisible,setIsDetailsModalVisible] = useState(false);
  const [transactionId, setTransctionId] = useState('');
  const [transactionStatus, setTransactionStatus] = useState('');
  const [status, setStatus] = useState('')

  const quickPickValues = ['500', '1000', '2000', '5000', '10000', '15000'];

  const NetworkArray = [
    { name: 'mtn', icon: images?.mtn },
    { name: 'airtel', icon: images?.airtel },
    { name: 'glo', icon: images?.glo },
    { name: '9mobile', icon: images?.nineMobile }
  ];
  const { assetBalance, usdBalance, loading, fetchBalances } = useNGNWalletBalance();
  useEffect(() => {
    fetchBalances();
  }, []);
  
  const handleAuthorize = async (code: string) => {
    setAuthLoading(true);
    try {
      const dataToSend = {
        phone: phone,
        service_id: serviceId,
        amount: amount,
        payment_currency: 'NGNB',
        twoFactorCode: code,
        passwordpin: userPin
      };
      console.log('Purchasing airtime:', dataToSend);

      // Call purchase API here
      const response = await purchaseAirtime(dataToSend);
      showAlert('success', response.message, "Airtime Purchased Successfully")
      setStatus(response.data.status);
      setTransctionId(response.data.order_id)
      setIsGoogleAuthModalVisible(false);
      setIsSuccessModalVisible(true);
    } catch (error: any) {
      showAlert('error', `${error.message}`, 'Error');
    } finally {
      setAuthLoading(false);
    }
  };

  const isBuyEnabled = serviceId && phone.length === 11 && Number(amount) >= 100;


  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <GoBack />
        <Text style={styles.title}>Airtime</Text>
        <ActivityIcon />
      </View>

      <UtilityBalanceCard nairaAmount={assetBalance || "0"} usdAmount={usdBalance || "0"} />

      <Text style={styles.sectionLabel}>Select Network Provider</Text>
      <View style={styles.networkRow}>
        {NetworkArray?.map((item, idx) => (
          <TouchableOpacity
            key={idx}
            style={[styles.networkIcon, serviceId === item.name && { borderColor: '#00AA55', borderWidth: 2 }]}
            onPress={() => {
              setServiceId(item.name)
              setSelectedIcon(item.icon)           
              }}>
            <Image source={item.icon} style={styles.networkImage} />
            {serviceId === item.name && (
              <View style={styles.checkmark} >
                <Image style={{width: 16, height:16}} source={images.greenCheckMark}/>
                </View>
            )}
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.inputLabel}>Phone Number</Text>
      <View style={[styles.inputField, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }]}>
        <TextInput
          placeholder="Enter phone number"
          placeholderTextColor="#A0A0A0"
          value={phone}
          maxLength={11}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          style={{ flex: 1 }}
        />

        
        <Image style={{ width: 24, height: 24 }} source={images.contactBook} />
      </View>

      <Text style={styles.inputLabel}>Amount</Text>
      <View style={[styles.inputField, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }]}>
        <Text style={{ fontSize: 20 }}>₦</Text>
        <TextInput
          placeholder="Enter Amount"
          placeholderTextColor="#A0A0A0"
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
          style={{ flex: 1, textAlign: 'right' }}
        />
      </View>

      <Text style={styles.hintText}>Minimum Amount: ₦100</Text>

      <Text style={styles.sectionLabel}>Quick Pick</Text>
      <View style={styles.quickPickGrid}>
        {quickPickValues?.map((val) => (
          <TouchableOpacity key={val} style={styles.quickPickButton} onPress={() => setAmount(val)}>
            <Text style={styles.quickPickText}>₦ {Number(val).toLocaleString('en-NG', {

      })}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={[styles.confirmButton, { backgroundColor: isBuyEnabled ? '#00AA55' : '#ccc' }]}
        disabled={!isBuyEnabled}
        onPress={() => setIsConfirmModalVisible(true)}>
        <Text style={styles.confirmText}>Buy Airtime</Text>
      </TouchableOpacity>

      <Pin2FA
        visible={isPinModalVisible}
        onClose={() => setIsPinModalVisible(false)}
        onAuthorize={(code) => {
          setUserPin(code)
          setIsPinModalVisible(false)
          setIsGoogleAuthModalVisible(true)
        }}
        loading={false}
      />

      <GoogleAuthModal
        visible={isGoogleAuthModalVisible}
        onClose={() => setIsGoogleAuthModalVisible(false)}
        onAuthorize={handleAuthorize}
        loading={authLoading}
      />
      <Modal isVisible={isSuccessModalVisible}>
        <TransactionSuccessCard 
          message='Transaction Successful'
          description = {`You just bought ${amount} Naira worth of Airtime.`}
          onViewReceipt={() => {
            setIsSuccessModalVisible(false)
            setIsDetailsModalVisible(true)
          }}
        />
      </Modal>



          <TransactionDetails 
            isVisible={isDetailsModalVisible}
            amount={amount}
            type='Airtime'
            transactionId=''
            date= {new Date().toUTCString()}
            status= 'Successful'
            details={
              {
                networkProvider: serviceId,
                phoneNumber: phone
              }
            }
          />



  <Modal isVisible={isConfirmModalVisible}>
    <ConfirmPaymentCard 
      amount= {amount}
      amountLabel='NGN'
      transactionType='Airtime'
      rate='1 NGN = 1 NGNB'
      wallet='NGNB Wallet'
      currency= {`${amount} NGNB`}
      icon={selectedIcon}
      phone={phone}
      dataPlan='Airtime'
      onClose={() => setIsConfirmModalVisible(false)}
      onConfirm={() => {
        setIsConfirmModalVisible(false);
        setIsPinModalVisible(true)
      }}
    />
  </Modal>


  

    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
    gap: 20,
    paddingTop: 20
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  cardLabel: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 4,
  },
  cardAmount: {
    color: '#fff',
    fontSize: 26,
    fontWeight: 'bold',
  },
  cardAmountSmall: {
    color: '#fff',
    fontSize: 18,
  },
  sectionLabel: {
    fontSize: 14,
    color: '#666',
    marginVertical: 8,
  },
  networkRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  networkIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative'
  },
  networkImage: {
    width: 35,
    height: 35,
  },
  checkmark: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#00AA55',
    borderRadius: 10,
    padding: 2,
  },
  inputLabel: {
    fontSize: 14,
    color: '#333',
    marginTop: 12,
  },
  inputField: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 8,
    fontSize: 16,
    marginBottom: 8,
  },
  hintText: {
    fontSize: 12,
    color: '#666',
    marginBottom: 12,
  },
  quickPickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 24,
    justifyContent: "space-evenly"
  },
  quickPickButton: {
    backgroundColor: '#FAFFFC',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderColor: "#CFD1D3",
    borderWidth: 0.5,
    marginBottom: 12,
  },
  quickPickText: {
    fontSize: 16,
    color: '#000',
  },
  confirmButton: {
    padding: 16,
    borderRadius: 32,
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 50
  },
  confirmText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default AirtimePurchase;
