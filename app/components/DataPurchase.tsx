import images from '@/assets/images/images';
import React, { useEffect, useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Modal from 'react-native-modal';
import { buyData, getDataPlans } from '../api/services/userService';
import { useAlert } from '../context/AlertContext';
import { useNGNWalletBalance } from '../hooks/useNGNWalletBalance';
import ConfirmPaymentCard from './ConfirmPaymentCard';
import DataPlansModal from './DataPlansModal';
import GoogleAuthModal from './GoogleAuthModal';
import { GoBack } from './Icons';
import Pin2FA from './Pin2FA';
import TransactionDetails from './TransactionDetails';
import TransactionSuccessCard from './TransactionSuccessCard';
import UtilityBalanceCard from './UtilityBalanceCard';

const screenWidth = Dimensions.get('window').width;

const DataPurchase = () => {
  const [phone, setPhone] = useState('');
  const [plan, setPlan] = useState('');
  const [variationId, setVariationId] = useState('');
  const [price, setPrice] = useState<number | null>(null);
  const [isAuthModalVisible, setIsAuthModalVisible] = useState(false);
  const [isPinModalVisible, setIsPinModalVisible] = useState(false);
  const [userPin, setUserPin] = useState('');

  const [authLoading, setAuthLoading] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [plansModalVisible, setPlansModalVisible] = useState(false);
  const [transactionSuccessVisible, setTransactionSuccessVisible] = useState(false);
    const [isDetailsModalVisible, setIsDetailsModalVisible] = useState(false);


  const [serviceId, setServiceId] = useState('');
  const [plansData, setPlansData] = useState<any[]>([]);
  const { showAlert } = useAlert();

  const NetworkArray = [
    { name: 'mtn', icon: images.mtn },
    { name: 'airtel', icon: images.airtel },
    { name: 'glo', icon: images.glo },
    { name: '9mobile', icon: images.nineMobile }
  ];


  const fetchDataPlans = async () => {
    if (!serviceId) return;
    try {
        console.log(serviceId)
      const response = await getDataPlans({ service_id: serviceId });
      setPlansData(response.data.plans_by_provider[serviceId] || []);
    } catch (error) {
        console.log(error)
      showAlert('error', 'Failed to load plans', 'Error');
    }
  };

  const handleSelectPlan = (selectedPlan: any) => {
    setPlan(`${selectedPlan.data_plan}`);
    setVariationId(selectedPlan.variation_id);
    setPrice(selectedPlan.price);
    setPlansModalVisible(false);
  };

  const handleConfirm = () => {
    setConfirmVisible(false);
    setIsPinModalVisible(true);
  };

  const handleAuthorize = async (code: string) => {
    if (!variationId || !price) return;
    setAuthLoading(true);
    try {
      const dataToSend = {
        phone_number: phone,
        service_id: serviceId,
        service_type: 'data',
        variation_id: variationId,
        amount: price,
        payment_currency: 'NGNB',
        twoFactorCode: code,
        passwordpin: userPin
      };
      const response = await buyData(dataToSend);
      showAlert('success', response.message, 'Data Purchased Successfully');
      setIsAuthModalVisible(false);
      setTransactionSuccessVisible(true);
    } catch (error: any) {
      showAlert('error', `${error.message}`, 'Purchase Failed');
    } finally {
      setAuthLoading(false);
    }
  };

  const isBuyEnabled = serviceId && phone.length === 11 && plan;

  const { assetBalance, usdBalance, loading, fetchBalances } = useNGNWalletBalance();
  useEffect(() => {
    fetchBalances();
  }, []);

  useEffect(() => {
    fetchDataPlans();
  }, [serviceId]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <GoBack />
        <Text style={styles.title}>Buy Data</Text>
        <Image source={images.activityIcon} style={{ width: 20, height: 20 }} />
      </View>

           <UtilityBalanceCard nairaAmount={assetBalance || "0"} usdAmount={usdBalance || "0"} />
     

      <Text style={styles.sectionLabel}>Select Network Provider</Text>
      <View style={styles.networkRow}>
        {NetworkArray.map((item, idx) => (
          <TouchableOpacity
            key={idx}
            style={[styles.networkIcon, serviceId === item.name && { borderColor: '#00AA55', borderWidth: 2 }]}
            onPress={() => setServiceId(item.name)}>
            <Image source={item.icon} style={styles.networkImage} />
            {serviceId === item.name && (
              <View style={styles.checkmark}>
                <Image style={{ width: 16, height: 16 }} source={images.greenCheckMark} />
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

      <Text>Data Plans</Text>
      <TouchableOpacity onPress={() => setPlansModalVisible(true)} style={[styles.inputField, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12 }]}>
        <Text>{plan || 'Select A Data Plan'}</Text>
        <Image source={images.caretDown} style={{ width: 16, height: 16 }} />
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.confirmButton, { backgroundColor: isBuyEnabled ? '#00AA55' : '#ccc' }]}
        disabled={!isBuyEnabled}
        onPress={() => setConfirmVisible(true)}>
        <Text style={styles.confirmText}>{price ? `Pay: NGNB ${price}` : 'Buy Data'}</Text>
      </TouchableOpacity>


     <Modal isVisible={confirmVisible}>
             <ConfirmPaymentCard
             onClose={() => setConfirmVisible(false)}
            amount={`NGNB ${price}`}
            amountLabel="You are about to pay"
            transactionType="Data Purchase"
            rate="1 NGNB = 1 NGNB"
            wallet="Main Wallet"
            currency="NGNB"
            dataPlan={plan}
            phone={phone}
            flagUri="https://flagcdn.com/w320/ng.png"
            onConfirm={handleConfirm}
        
      />
     </Modal>


      <GoogleAuthModal
        visible={isAuthModalVisible}
        onClose={() => setIsAuthModalVisible(false)}
        onAuthorize={handleAuthorize}
        loading={authLoading}
      />

            <Pin2FA
              visible={isPinModalVisible}
              onClose={() => setIsPinModalVisible(false)}
              onAuthorize={(code) => {
                setUserPin(code)
                setIsPinModalVisible(false)
                setIsAuthModalVisible(true)
              }}
              loading={false}
            />

      <DataPlansModal
        isVisible={plansModalVisible}
        onClose={() => setPlansModalVisible(false)}
        onSelectPlan={handleSelectPlan}
        plans={plansData}
      />

      <Modal isVisible={transactionSuccessVisible}>
      <TransactionSuccessCard
          message="Transaction Successful"
          description={`You just bought ${plan} worth ₦${price}.`}
          onViewReceipt={() => {
            
          }}
        />
      </Modal>

          <TransactionDetails 
            isVisible={isDetailsModalVisible}
            amount={price}
            type='Data'
            transactionId=''
            date= {new Date().toUTCString()}
            status= 'Successful'
            details={
              {
                networkProvider: serviceId,
                dataPlan: plan
              }
            }
          />

    </ScrollView>
  );
};



const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 20,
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
    marginTop: -12,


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
    gap: 12,
    justifyContent: 'space-between',
  },
  quickPickButton: {
    backgroundColor: '#f7f7f7',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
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
  },
  confirmText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default DataPurchase;
