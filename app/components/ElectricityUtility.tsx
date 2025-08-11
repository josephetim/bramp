// Modified ElectricityForm with full flow
import React, { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import Modal from 'react-native-modal';
import { purchaseElectricity, verifyCustomerDetails } from "../api/services/userService";
import { useAlert } from "../context/AlertContext";
import { useNGNWalletBalance } from "../hooks/useNGNWalletBalance";
import ConfirmPaymentCard from "./ConfirmPaymentCard";
import ElectricityProviderList from "./ElectricityProviders";
import GoogleAuthModal from "./GoogleAuthModal";
import { GoBack } from "./Icons";
import Pin2FA from "./Pin2FA";
import ReviewOrderCard from "./ReviewOrder";
import StyledInput from "./TextInputField";
import TransactionSuccessCard from "./TransactionSuccessCard";
import UtilityBalanceCard from "./UtilityBalanceCard";

const ElectricityForm = () => {
  const [meterType, setMeterType] = useState<'prepaid' | 'postpaid'>('prepaid');
  const [amount, setAmount] = useState('');
  const [meterNumber, setMeterNumber] = useState('');
  const [providerModalVisible, setProviderModalVisible] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [isReviewVisible, setIsReviewVisible] = useState(false);
  const [isConfirmVisible, setIsConfirmVisible] = useState(false);
  const [isAuthVisible, setIsAuthVisible] = useState(false);
  const [isSuccessVisible, setIsSuccessVisible] = useState(false);
  const [twoFactorCode, setTwoFactorCode] = useState('');
  const [isPinModalVisible, setIsPinModalVisible] = useState(false)
  const [userPin, setUserPin] = useState('')
  const [meterDetailsError, setMeterDetailsError] = useState('')
  const [authLoading, setAuthLLoading] = useState(false)
  const [meterName, setMeterName] = useState();
  const [meterAddress, setMeterAddress] = useState();
  const [isMeterNameGenerated, setIsMeterNameGenerated] = useState(false)



  const { showAlert } = useAlert();

  const quickAmounts = ['500', '1000', '2000', '5000', '10000', '15000'];

  const { assetBalance, usdBalance, loading, fetchBalances } = useNGNWalletBalance();
  useEffect(() => {
    fetchBalances();
  }, []);

    const getCustomerName = async() => {
      setIsMeterNameGenerated(false);
     
      if(meterNumber.length < 10) {
      setMeterDetailsError("Input a valid meter number")

        return;
      }
       setMeterDetailsError("Fetching Meter Details...")
      const dataToSend = {
        customer_id: meterNumber,
        service_id: selectedProvider?.name.toLowerCase().replace(" ", "-"),
        variation_id: meterType
      }
      
      try {
        const response = await verifyCustomerDetails(dataToSend);
        setMeterName(response.data.customer_name);
        setMeterAddress(response.data.customer_address)
        setIsMeterNameGenerated(true)

      } catch (error) {
        console.log(error)
        setMeterDetailsError(`${error.message}`)
        console.log(selectedProvider)
        showAlert("error", `${error.message}`, "Error Fetching Account Name")
        setIsMeterNameGenerated(false)
      }
      
    }

  const allFieldsFilled = isMeterNameGenerated && selectedProvider && meterNumber && amount;

  const handleSubmit = async () => {
    setAuthLLoading(true)
    const data = {
      customer_id: meterNumber,
      service_id: selectedProvider?.name.toLowerCase().replace(" ", "-"),
      variation_id: meterType,
      amount,
      payment_currency: 'NGNB',
      twoFactorCode,
      passwordpin: userPin
    };
    try {
      const res = await purchaseElectricity(data);
      console.log('Success:', res);
      setIsAuthVisible(false);
      setIsSuccessVisible(true);
    } catch (error) {
      console.log(error);
      showAlert('error', `${error.message}`, 'Error');
      setIsAuthVisible(false)
    }
  };

  useEffect(() => {
    if(meterNumber !=="" && selectedProvider !== "" && meterType){
      getCustomerName()
    }
  }, [meterNumber, selectedProvider, meterType])

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <GoBack />
      <Text style={styles.title}>Electricity</Text>
      <UtilityBalanceCard nairaAmount={assetBalance || "0"} usdAmount={usdBalance || "0"} />

      {/* Provider Selector */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Service Provider</Text>
        <TouchableOpacity
          style={styles.inputBox}
          onPress={() => setProviderModalVisible(true)}>
          <Text>{selectedProvider?.name || 'Select a service provider'}</Text>
        </TouchableOpacity>
      </View>

      {/* Modal: Provider Selector */}
      <Modal isVisible={providerModalVisible}  >
        <ElectricityProviderList
          onSelect={(prov) => {
            setSelectedProvider(prov);
            setProviderModalVisible(false);
          }}
          onClose={() => setProviderModalVisible(false)}
        />
      </Modal>

      {/* Meter Type Toggle */}

      <View style={styles.toggleRow}>
        {['Prepaid', 'Postpaid'].map((type) => (
          <TouchableOpacity
            key={type}
            style={[styles.toggle, meterType === type.toLowerCase() && styles.toggleActive]}
            onPress={() => setMeterType(type.toLowerCase() as 'prepaid' | 'postpaid')}
          >
            <Text style={[styles.toggleText, meterType === type.toLowerCase() && styles.toggleTextActive]}>{type}</Text>
            {meterType === type.toLowerCase() && <View style={styles.toggleCircle} />}
          </TouchableOpacity>
        ))}
      </View>

      {/* Meter Number */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Meter Number</Text>
        <StyledInput onChangeText={setMeterNumber} />
      </View>
      {meterName && <Text>Name: {meterName}</Text>}
      {meterAddress && <Text>Address: {meterAddress}</Text>}
      {meterDetailsError && <Text style={{color: meterDetailsError === "Fetching Meter Details..." ? "black":"red"}}>{meterDetailsError}</Text> }

      {/* Amount */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Amount</Text>
        <View style={[styles.inputBox, {flexDirection: 'row', width: '100%', alignItems:'center', justifyContent: 'space-between', padding: 12}]}>
            <Text  style={{fontSize: 24, color: "grey"}}>₦</Text>
            <TextInput placeholderTextColor={"grey"} placeholder="Enter Amount Here" style={{color: "black", }}  keyboardType="numeric" value={amount} onChangeText={setAmount} />
        </View>
        <Text style={styles.minText}>Minimum Amount: ₦1000</Text>
      </View>

      {/* Quick Pick */}
      <Text style={styles.quickPickTitle}>Quick Pick</Text>
      <View style={styles.quickRow}>
        {quickAmounts.slice(0, 3).map((amt) => (
          <TouchableOpacity key={amt} style={styles.quickBox} onPress={() => setAmount(amt)}>
            <Text style={styles.quickText}>₦{amt}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.quickRow}>
        {quickAmounts.slice(3).map((amt) => (
          <TouchableOpacity key={amt} style={styles.quickBox} onPress={() => setAmount(amt)}>
            <Text style={styles.quickText}>₦{amt}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Continue Button */}
      <TouchableOpacity
        style={[styles.btn, !allFieldsFilled && styles.disabledBtn]}
        onPress={() => setIsReviewVisible(true)}
        disabled={!allFieldsFilled}>
        <Text style={styles.btnText}>Continue</Text>
      </TouchableOpacity>

      {/* Modal: Review Order */}
      <Modal isVisible={isReviewVisible}>
        <ReviewOrderCard
        onClose={() => setIsReviewVisible(false)}
          details={{
            meterNumber,
            name: meterName,
            address: meterAddress,
            provider: selectedProvider,
            phone: 'Not Specified',
            amount: `₦${amount}`
          }}
          onPay={() => {
            setIsReviewVisible(false);
            setIsConfirmVisible(true);
          }}
        />
      </Modal>

      {/* Modal: Confirm Payment */}
      <Modal isVisible={isConfirmVisible} >
        <ConfirmPaymentCard
        onClose={() => setIsConfirmVisible(false)}
          amount={`₦${amount}`}
          amountLabel="Electricity Token"
          transactionType="Utility"
          rate="1 NGNB = 1 NGN"
          wallet="NGNB Wallet"
          currency="NGNB"
          dataPlan={meterType}
          phone="+2349012345678"
          flagUri="https://flagcdn.com/ng.svg"
          onConfirm={() => {
            setIsConfirmVisible(false);
            setIsPinModalVisible(true);
          }}
        />
      </Modal>

      <Pin2FA
              visible={isPinModalVisible}
              onClose={() => setIsPinModalVisible(false)}
              onAuthorize={(code) => {
                setUserPin(code)
                setIsPinModalVisible(false)
                setIsAuthVisible(true)
              }}
              loading={false}
            />

      {/* Modal: Google Auth */}
      <GoogleAuthModal
        visible={isAuthVisible}
        onClose={() => setIsAuthVisible(false)}
        onAuthorize={(code) => {
          setTwoFactorCode(code);
          handleSubmit();
        }}
        loading={authLoading}
      />

      {/* Modal: Success */}
      <Modal isVisible={isSuccessVisible} >
        <TransactionSuccessCard
          message="Payment Complete"
          description={`₦${amount} Electricity Token successfully purchased.`}
             
        />
      </Modal>
    </ScrollView>
  );
};
const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#000',
  },
  title: {
    fontSize: 18,
    fontWeight: '500',
    color: '#1a1a1a',
  },
  settings: {
    width: 24,
    height: 24,
  },
  card: {
    borderRadius: 16,
    padding: 16,
    position: 'relative',
    overflow: 'hidden',
  },
  cardOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  balanceLabel: {
    color: '#fff',
    fontSize: 12,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  balanceAmount: {
    fontSize: 28,
    color: '#fff',
    marginRight: 4,
  },
  balanceUnit: {
    fontSize: 20,
    color: '#fff',
  },
  subBalance: {
    fontSize: 16,
    color: '#fff',
  },
  inputGroup: {
    gap: 4,
  },
  label: {
    fontSize: 14,
    color: '#1a1a1a',
  },
  inputBox: {
    borderWidth: 0.5,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#fff',
    color: "black"
  },
  inputText: {
    color: '#999',
  },
  minText: {
    fontSize: 12,
    color: '#666',
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 12,
  },
  toggle: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#999',
    padding: 12,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toggleActive: {
    backgroundColor: '#e6fffa',
    borderColor: '#00b894',
  },
  toggleText: {
    color: '#666',
  },
  toggleTextActive: {
    color: '#00b894',
  },
  toggleCircle: {
    width: 12,
    height: 12,
    backgroundColor: '#00b894',
    borderRadius: 6,
  },
  quickPickTitle: {
    fontSize: 14,
    color: '#999',
  },
  quickRow: {
    flexDirection: 'row',
    gap: 12,
  },
  quickBox: {
    flex: 1,
    backgroundColor: '#FAFFFC',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  quickText: {
    color: '#1a1a1a',
    fontSize: 16,
  },
  disabledBtn: {
    backgroundColor: '#ccc',
    padding: 16,
    borderRadius: 100,
    alignItems: 'center',
    marginTop: 20,
  },
  disabledBtnText: {
    color: '#fff',
    fontSize: 16,
  },
  btn: { padding: 16, borderRadius: 32, backgroundColor: '#4A90E2', alignItems: 'center', marginBottom: 50 },
  btnText: { color: '#fff' },
});

export default ElectricityForm;
