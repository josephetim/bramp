import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  ImageSourcePropType,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import Modal from 'react-native-modal';
import { getCableTvPlans, purchaseCableSubscription, verifyCustomerDetails } from '../api/services/userService';
import { mapCablePlansToPlans } from '../api/utils/mapCablePlans';
import { useAlert } from '../context/AlertContext';
import { useNGNWalletBalance } from '../hooks/useNGNWalletBalance';
import CableTvPlansModal from './CableTvPlansModal';
import CableTvProviderModal from './CableTvProviders';
import ConfirmPaymentCard from './ConfirmPaymentCard';
import GoogleAuthModal from './GoogleAuthModal';
import { ActivityIcon, DownArrow, GoBack } from './Icons';
import Pin2FA from './Pin2FA';
import StyledInput from './TextInputField';
import TransactionDetails from './TransactionDetails';
import TransactionSuccessCard from './TransactionSuccessCard';
import UtilityBalanceCard from './UtilityBalanceCard';
const { width } = Dimensions.get('window');

interface Plan {
  name: string;
  price: string;
  icon: ImageSourcePropType;
  group: string;
}

const CableScreen = () => {
    const [provider, setProvider] = useState('');
    const [selectedPlan, setSelectedPlan] = useState<Plan | undefined>();
    const [accountId, setAccountId] = useState('');
    const [loadingPlan, setLoadingPlan] = useState(false)
    const [userPin, setUserPin] = useState('')
    const [isAuthModalVisible, setIsAuthModalVisible] = useState(false)
    const [isPinModalVisible, setIsPinModalVisible] = useState(false)
    const [plans, setPlans] = useState<Plan[]>([]);
    const [isProviderModalVisible, setIsProviderModalVisisble] = useState(false);
    const [isPlansModalVisible, setIsPlansModalVisisble] = useState(false);
    const [authLoading, setAuthLoading] = useState(false)
    const [isConfirmModalVisible, setIsConfirmModalVisible] = useState(false);
    const [isSuccessModalVisible, setIsSuccessModalVisible] = useState(false);
    const [isDetailsModalVisible, setIsDetailsModalVisible] = useState(false);
    const [status, setStatus] = useState('')
  const [customerName, setCustomerName] = useState()
    const { assetBalance, usdBalance, loading, fetchBalances } = useNGNWalletBalance();
    const {showAlert} = useAlert();
    const [isAccoutNameVerified, setIsAccoutNameVerified] = useState(false)
    const isFormValid = isAccoutNameVerified && provider !== '' && selectedPlan !== undefined && accountId.trim() !== '';
const [twoFactorCode, setTwoFactorCode] = useState()
const [customerNameError, setCustomerNameError] = useState('')
      const fetchPlans = async () => {
        setLoadingPlan(true)
        if (provider === '') {
            return
        }
        const selectedProviderLowerCase = provider.toLowerCase()
        const dataToSend = {
            service_id: provider
        }
        try {
            const response = await getCableTvPlans(dataToSend)
            console.log(response.data.packages_by_provider[selectedProviderLowerCase])
            const rawPlans = response.data.packages_by_provider[selectedProviderLowerCase];
            const transformedPlans = mapCablePlansToPlans(rawPlans);
            setPlans(transformedPlans);
        } catch (error) {
            showAlert("error", `${error.message}`, "Failed to Get Plans")
            console.log(error)
        }
    }

      const getCustomerName = async() => {
        setIsAccoutNameVerified(false);
            if (accountId.length < 5) {
              setCustomerNameError("Enter a valid Account ID")

              return;
           }
            setCustomerNameError("Fetching Account Details...")

        const selectedProviderLowerCase = provider.toLowerCase()
        const dataToSend = {
          customer_id: accountId, 
          service_id: selectedProviderLowerCase
        }
        try {
          const response = await verifyCustomerDetails(dataToSend);

          setCustomerName(response.data.customer_name)
          setIsAccoutNameVerified(true);
        } catch (error) {
          //showAlert("error", `${error.message}`, "Error Fetching Customer Details")
          setCustomerNameError(error.message)
            setIsAccoutNameVerified(false);
        }
        
      }


    const handleCableSubscription = async () => {
        setAuthLoading(true)
        const selectedProviderLowerCase = provider.toLowerCase()
        const dataToSend = {
            customer_id: accountId,
            service_id: selectedProviderLowerCase,
            variation_id: selectedPlan?.name,
            subscription_type: "change",
            amount: selectedPlan?.price.replace("₦", "").replace(",",""),
            payment_currency: "NGNB",
            twoFactorCode: twoFactorCode,
            passwordpin: userPin
          }
          
        try {
            await purchaseCableSubscription(dataToSend)
            setIsSuccessModalVisible(true)
            setStatus("Successful")

        } catch (error) {
            showAlert("error", `${error.message}`, "Failed to Get Plans")
            console.log(error)
        }
    }

    useEffect(() => {
    fetchBalances();
    }, []);

    useEffect(() => {
        fetchPlans()
    }, [provider])

    useEffect(() => {
      if (accountId !== "" && provider !== ""){
        getCustomerName()
      }
    }, [accountId, provider])
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <GoBack />
        <Text style={styles.headerTitle}>Cable</Text>
        <View style={styles.iconBox}>
          <ActivityIcon />
        </View>
      </View>

      {/* Balance Card */}
      <UtilityBalanceCard nairaAmount={assetBalance || "0"} usdAmount={usdBalance || "0"} />


      {/* Form */}
      <View style={styles.formSection}>
        <Text style={styles.label}>Service Provider</Text>
        <TouchableOpacity onPress={() => setIsProviderModalVisisble(true)} style={styles.selectInput}>
          <Text style={styles.placeholder}>{provider || "Select a service provider"}</Text>
          <DownArrow />
        </TouchableOpacity>

        <Text style={styles.label}>Plans</Text>
        <TouchableOpacity onPress={() => setIsPlansModalVisisble(true)} style={styles.selectInput}>
          <Text style={styles.placeholder}>{selectedPlan?.name|| "Select a package"}</Text>
          <DownArrow />
        </TouchableOpacity>

        {selectedPlan?.price  && 
        <View>
        <Text style={styles.label}>Amount</Text>
        <View style={styles.selectInput}>
          <Text style={{color:"#868B90"}}>₦</Text>
          <Text style={{color: 'black'}}>{selectedPlan?.price}</Text>
        </View>
        </View>
        }

        <Text style={styles.label}>Account ID</Text>
            <StyledInput 
                        placeholder="Enter Smartcard Number"
                        placeholderTextColor="#9CA3AF"
                        value={accountId}
                        onChangeText={setAccountId}
            />
        {customerName && isAccoutNameVerified && <Text>Account Name: {customerName}</Text>}
        {!isAccoutNameVerified && customerName?.length > 5 && <Text style={{color: customerNameError ==="Fetching Account Details..." ? "black" : "red"}}>{customerNameError}</Text>}
      </View>

      {/* Continue Button */}
      <TouchableOpacity
        style={isFormValid ? styles.buttonActive : styles.buttonDisabled}
        disabled={!isFormValid}
        onPress={() => setIsConfirmModalVisible(true)}
        >
        <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>


      <CableTvProviderModal 
        isVisible={isProviderModalVisible}
        onClose={() => setIsProviderModalVisisble(false)}
        onSelect={(provider) => {
            setProvider(provider)
            setIsProviderModalVisisble(false)
        }}
      />
      <CableTvPlansModal 
        isVisible={isPlansModalVisible}
        onClose={()=> setIsPlansModalVisisble(false)}
        onSelect={(plan) => {
            setSelectedPlan(plan)
            setIsPlansModalVisisble(false)
            console.log(selectedPlan)
        }}
      plans={plans}
      />

            <Modal isVisible={isConfirmModalVisible}  >
                <ConfirmPaymentCard
                onClose={() => setIsConfirmModalVisible(false)}
                    amount={`${selectedPlan?.price}`}
                    amountLabel={`You are paying ${selectedPlan?.price}`}
                    transactionType="Cable"
                    rate="1 NGNB = ₦1"
                    wallet="NGNB Wallet"
                    currency="NGNB"
                    dataPlan={provider?.name || 'N/A'}
                    phone={accountId}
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
                    handleCableSubscription();
                }}
                loading={loading}
            />

<Modal isVisible={isSuccessModalVisible}>
        <TransactionSuccessCard 
          message='Transaction Successful'
          description = {`You just funded your cable tv account with ${selectedPlan?.price} Naira`}
          onViewReceipt={() => {
            setIsSuccessModalVisible(false)
            setIsDetailsModalVisible(true)
          }}
        />
      </Modal>

          <TransactionDetails 
            isVisible={isDetailsModalVisible}
            amount={selectedPlan?.price}
            type='Betting'
            transactionId=''
            date= {new Date().toUTCString()}
            status= 'Successful'
            details={
              {
                accountId,
                provider,
                name: customerName
              }
            }
          />
    </ScrollView>
  );
};


const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  circleOutline: {
    width: 24,
    height: 24,
    borderRadius: 999,
    borderWidth: 0.5,
    borderColor: '#1A1A1A',
    justifyContent: 'center',
    alignItems: 'center'
  },
  dotBar: {
    width: 6,
    height: 10,
    backgroundColor: '#1A1A1A'
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '500',
    color: '#1A1A1A'
  },
  iconBox: {
    width: 24,
    height: 24,
    position: 'relative'
  },
  iconInnerBox: {
    width: 16,
    height: 16,
    borderWidth: 1,
    position: 'absolute',
    left: 3,
    top: 3
  },
  iconBottomBar: {
    width: 14,
    height: 6,
    borderWidth: 1,
    position: 'absolute',
    left: 1,
    top: 8
  },
  balanceCard: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'linear-gradient(to right, #2dd4bf, #a78bfa, #fdba74)',
    position: 'relative',
    overflow: 'hidden'
  },
  cardOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(9,9,11,0.3)'
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  },
  indicator: {
    width: 16,
    height: 16,
    borderRadius: 999,
    backgroundColor: '#0891B2',
    justifyContent: 'center',
    alignItems: 'center'
  },
  innerDot: {
    width: 10,
    height: 10,
    backgroundColor: '#fff'
  },
  balanceLabel: {
    color: '#fff',
    fontSize: 14
  },
  viewIcon: {
    width: 16,
    height: 10,
    backgroundColor: '#fff'
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  balanceAmount: {
    color: '#fff',
    fontSize: 26
  },
  balanceCurrency: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '300'
  },
  subAmountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  },
  subIcon: {
    width: 10,
    height: 16,
    backgroundColor: '#fff'
  },
  subAmount: {
    fontSize: 16,
    color: '#fff'
  },
  formSection: {
    gap: 12
  },
  label: {
    fontSize: 14,
    color: '#1A1A1A'
  },
  selectInput: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderColor: '#D4D4D8',
    borderWidth: 0.5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  placeholder: {
    color: '#9CA3AF',
    fontSize: 16
  },
  buttonDisabled: {
    height: 48,
    backgroundColor: '#D4D4D8',
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24
  },
  buttonText: {
    color: '#fff',
    fontSize: 16
  },
  buttonActive: {
    height: 48,
    backgroundColor: '#1A1A1A', // or any active color
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24
  },
});

export default CableScreen;
