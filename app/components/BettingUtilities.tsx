import images from '@/assets/images/images';
import React, { useEffect, useState } from 'react';
import {
  Image,

  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import Modal from 'react-native-modal';
import { fundBettingAccount, verifyCustomerDetails } from '../api/services/userService';
import { useAlert } from '../context/AlertContext';
import { useNGNWalletBalance } from '../hooks/useNGNWalletBalance';
import ProviderSelector from './BettingProviderSelector';
import ConfirmPaymentCard from './ConfirmPaymentCard';
import GoogleAuthModal from './GoogleAuthModal';
import { GoBack } from './Icons';
import Pin2FA from './Pin2FA';
import TransactionDetails from './TransactionDetails';
import TransactionSuccessCard from './TransactionSuccessCard';
import UtilityBalanceCard from './UtilityBalanceCard';

const BettingInputForm = () => {

    const [providerModalVisible, setProviderModalVisible] = useState(false);
    const [selectedProvider, setSelectedProvider] = useState(null);
    const [userId, setUserId] = useState('');
    const [amount, setAmount] = useState('');
    const [isConfirmModalVisible, setIsConfirmModalVisible] = useState(false);
    const [isAuthModalVisible, setIsAuthModalVisible] = useState(false);
    const [isSuccessModalVisible, setIsSuccessModalVisible] = useState(false);
    const [twoFactorCode, setTwoFactorCode] = useState('');
    const [userPin, setUserPin] = useState('');
    const [isPinModalVisible, setIsPinModalVisible] = useState(false);
    const [isDetailsModalVisible, setIsDetailsModalVisible] = useState(false);
    const [transactionStatus, setTransactionStatus] = useState('');
    const [customerName, setCustomerName] = useState('')
    const [isCustomerNameVerified, setIsCustomerNameVerified] = useState(false);



    

    const { showAlert } = useAlert();

  const getCustomerName = async() => {
    setIsCustomerNameVerified(false)
    if (userId.length < 5) {
      return;
    }
    setCustomerName("Fetching Customer Details...")

    const dataToSend = {
      customer_id: userId, 
      service_id: selectedProvider?.id
    }
    try {
      const response = await verifyCustomerDetails(dataToSend);
      setCustomerName(response.data.customer_name);
        setIsCustomerNameVerified(true)

    } catch (error) {
      // showAlert('error', `${error.message}`, "Error");
      setCustomerName(error.message)
          setIsCustomerNameVerified(false)

    }
  }

    const fundAccount = async () => {
        const dataToSend = {
            customer_id: userId,
            service_id: selectedProvider?.id,
            amount: amount,
            payment_currency: 'NGNB',
            twoFactorCode,
            passwordpin: userPin
        };
        try {
            const response = await fundBettingAccount(dataToSend);
            console.log(response);
            setTransactionStatus('Successful')
            setIsAuthModalVisible(false);
            setIsSuccessModalVisible(true);
        } catch (error) {
            console.log(error);
            showAlert('error', 'Transaction failed.', 'Error');
        }
    };

    useEffect(() => {
      if (userId !== "" && selectedProvider !== "") {
        getCustomerName();
      }
    }, [userId, selectedProvider])

    const quickAmounts = ['500', '1,000', '2,000', '5,000', '10,000', '15,000'];

  const { assetBalance, usdBalance, loading, fetchBalances } = useNGNWalletBalance();
  useEffect(() => {
    fetchBalances();
  }, []);
    const isContinueEnabled = isCustomerNameVerified && selectedProvider && userId && amount;

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Modal  isVisible={providerModalVisible} >
                <ProviderSelector
                    onSelect={(provider: any) => {
                        setSelectedProvider(provider);
                        setProviderModalVisible(false);
                    }}
                    onClose={() => setProviderModalVisible(false)}
                />
            </Modal>

            <Modal isVisible={isConfirmModalVisible}  >
                <ConfirmPaymentCard
                onClose={() => setIsConfirmModalVisible(false)}
                    amount={`₦${amount}`}
                    amountLabel={`You are paying ₦${amount}`}
                    transactionType="Betting Fund"
                    rate="1 NGNB = ₦1"
                    wallet="NGNB Wallet"
                    currency="NGNB"
                    dataPlan={selectedProvider?.name || 'N/A'}
                    phone={userId}
                    flagUri="https://flagcdn.com/w320/ng.png"
                    onConfirm={() => {
                        setIsConfirmModalVisible(false);
                        setIsAuthModalVisible(true);
                    }}
                />
            </Modal>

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

            <GoogleAuthModal
                visible={isAuthModalVisible}
                onClose={() => setIsAuthModalVisible(false)}
                onAuthorize={(code) => {
                    setTwoFactorCode(code);
                    fundAccount();
                }}
                loading={loading}
            />

<Modal isVisible={isSuccessModalVisible}>
        <TransactionSuccessCard 
          message='Transaction Successful'
          description = {`You just funded your betting account with ${amount} Naira`}
          onViewReceipt={() => {
            setIsSuccessModalVisible(false)
            setIsDetailsModalVisible(true)
          }}
        />
      </Modal>

          <TransactionDetails 
            isVisible={isDetailsModalVisible}
            amount={amount}
            type='Betting'
            transactionId=''
            date= {new Date().toUTCString()}
            status= {transactionStatus}
            details={
              {
                userId,
                provider: selectedProvider
              }
            }
          />


            <GoBack />
       <UtilityBalanceCard nairaAmount={assetBalance || "0"} usdAmount={usdBalance || "0"} />

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Betting Provider</Text>
                <TouchableOpacity
                    style={styles.inputField}
                    onPress={() => setProviderModalVisible(true)}>
                    <Text style={styles.inputPlaceholder}>
                        {selectedProvider?.name || 'Select a betting provider'}
                    </Text>
                    <Image source={images.caretDown} style={styles.chevronDownIcon} />
                </TouchableOpacity>
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>User ID</Text>
                <View style={styles.inputField}>
                    <TextInput
                        style={[styles.inputPlaceholder, { padding: 0 }]}
                        placeholder='Enter User ID'
                        value={userId}
                        onChangeText={setUserId}
                    />
                </View>
                {customerName === "Fetching Customer Details..."  ?  <Text style={{fontFamily:"Geist", }}>{customerName}</Text> : (isCustomerNameVerified ? <Text>Account Name: {customerName}</Text> :  userId && <Text style={{color:"red"}}>{customerName}</Text>) }
                {!isCustomerNameVerified && userId && customerName  !== "Fetching Customer Details..." && <Text style={{color:"red"}}>{"Couldn't fetch Details of User ID"+ " " + userId}</Text>}
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Amount</Text>
                <View style={styles.amountField}>
                    <Text style={{ fontSize: 24 }}>₦</Text>
                    <TextInput
                        placeholder='Enter Amount'
                        value={amount}
                        onChangeText={setAmount}
                        keyboardType='numeric'
                    />
                </View>
                <View style={styles.hintRow}>
                    <Text style={styles.hintLabel}>Minimum Amount:</Text>
                    <Text style={styles.hintValue}>1000</Text>
                </View>
            </View>

            <View style={styles.quickPickSection}>
                <Text style={styles.quickPickLabel}>Quick Pick</Text>
                <View style={styles.quickRow}>
                    {quickAmounts.slice(0, 3).map((amt, i) => (
                        <TouchableOpacity style={styles.quickBox} key={i} onPress={() => setAmount(amt.replace(',', ''))}>
                            <Text style={styles.quickText}>{amt}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
                <View style={styles.quickRow}>
                    {quickAmounts.slice(3).map((amt, i) => (
                        <TouchableOpacity style={styles.quickBox} key={i} onPress={() => setAmount(amt.replace(',', ''))}>
                            <Text style={styles.quickText}>{amt}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            <TouchableOpacity
                style={[styles.confirmButton, {
                    backgroundColor: isContinueEnabled ? '#4B7BE5' : '#A0AEC0'
                }]}
                onPress={() => isContinueEnabled && setIsConfirmModalVisible(true)}
                disabled={!isContinueEnabled}>
                <Text style={styles.confirmText}>Continue</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 24,
  
  },
  balanceCardWrapper: {
    position: 'relative',
    backgroundColor: '#6366f1', // indigo
    borderRadius: 16,
    padding: 16,
    overflow: 'hidden',
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(9,9,11,0.3)',
  },
  balanceInfo: {
    gap: 8,
    
  },
  walletRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  },
  walletIcon: {
    width: 16,
    height: 16,
    backgroundColor: '#4B7BE5',
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
  },
  walletInnerIcon: {
    width: 10,
    height: 10,
    borderRadius: 999,
  },
  labelWhite: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  eyeIcon: {
    width: 16,
    height: 10,
    tintColor: 'white'
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  amountText: {
    color: '#FFFFFF',
    fontSize: 28,
  },
  nairaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6
  },
  nairaIcon: {
    width: 10,
    height: 20,
    backgroundColor: '#FFFFFF',
  },
  nairaAmount: {
    color: '#FFFFFF',
    fontSize: 18,
  },
  inputGroup: {
    gap: 4,
  },
  label: {
    color: '#1A1A1A',
    fontSize: 14,
    marginLeft: 4,
  },
  inputField: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 14,
    borderWidth: 0.5,
    borderColor: '#C4C4C4',
  },
  inputPlaceholder: {
    color: '#A0AEC0',
    fontSize: 16,
  },
  chevronDownIcon: {
    width: 10,
    height: 6,
  },
  amountField: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 48,
    borderWidth: 0.5,
    borderColor: '#C4C4C4',
    justifyContent: 'space-between'
  },
  nairaIconOutline: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#C4C4C4'
  },
  hintRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginLeft: 4
  },
  hintLabel: {
    color: '#1A1A1A',
    fontSize: 12
  },
  hintValue: {
    color: '#1A1A1A',
    fontSize: 12,
    fontWeight: 'bold'
  },
  quickPickSection: {
    gap: 12
  },
  quickPickLabel: {
    fontSize: 14,
    color: '#A0AEC0'
  },
  quickRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12
  },
  quickBox: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 0.5,
    borderColor: '#E2E8F0',
    backgroundColor: '#F7FAFC',
    alignItems: 'center'
  },
  quickText: {
    fontSize: 16,
    color: '#1A1A1A'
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

export default BettingInputForm;
