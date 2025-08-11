import images from '@/assets/images/images';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import Modal from 'react-native-modal';
import { getBalance, getDollarValue, tranferCryptoToExternalWallet } from '../api/services/walletService';
import { useAlert } from '../context/AlertContext';
import GoogleAuthModal from './GoogleAuthModal';
import { GoBack } from './Icons';
import Pin2FA from './Pin2FA';

const { width } = Dimensions.get('window');

interface SelectNetworkProps {
  handleSelectNetwork: (network: string) => void;
  token?: { code: keyof typeof networkOptions };
  onClose: () => void;
  isVisible: boolean
}

interface TwoFactorModalProps {
  isVisible: boolean;
  onClose: () => void;
  onSubmit: (code: string) => void;
}

const networkOptions = {
  BTC: [{ name: 'Bitcoin', network: 'BTC' }],
  ETH: [{ name: 'Ethereum ERC20', network: 'ETH' }],
  USDT: [
    { name: 'Ethereum ERC20', network: 'ETH' },
    { name: 'Tron TRC20', network: 'TRX' },
    { name: 'BSC (BEP20)', network: 'BSC' },
  ],
  USDC: [
    { name: 'Ethereum ERC20', network: 'ETH' },
    { name: 'BSC (BEP20)', network: 'BSC' },
  ],
  SOL: [{ name: 'Solana (SOL)', network: 'SOL' }],
};

const TwoFactorModal: React.FC<TwoFactorModalProps> = ({ isVisible, onClose, onSubmit }) => {
  const [code, setCode] = useState('');

  const handleSubmit = () => {
    if (code.length === 6) {
      onSubmit(code);
      setCode(''); // Clear the code after submission
    }
  };

  const handleClose = () => {
    setCode(''); // Clear the code when closing
    onClose();
  };

  const twoFactorStyles = StyleSheet.create({
    container: {
      padding: 24,
      borderRadius: 24,
      backgroundColor: '#ffffff',
      width: width * 0.9,
      alignSelf: 'center',
    },
    headerSection: {
      gap: 24,
    },
    headerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    title: {
      fontSize: 18,
      fontWeight: '500',
      color: '#111827',
    },
    closeBtn: {
      width: 24,
      height: 24,
      borderRadius: 12,
      borderColor: '#111827',
      borderWidth: 0.5,
      justifyContent: 'center',
      alignItems: 'center',
    },
    description: {
      fontSize: 14,
      color: '#6B7280',
      textAlign: 'center',
      marginBottom: 24,
    },
    inputSection: {
      gap: 16,
    },
    inputLabel: {
      fontSize: 16,
      fontWeight: '500',
      color: '#111827',
    },
    codeInput: {
      height: 48,
      backgroundColor: '#F3F4F6',
      borderColor: '#E5E7EB',
      borderWidth: 1,
      borderRadius: 12,
      paddingHorizontal: 16,
      fontSize: 16,
      textAlign: 'center',
      letterSpacing: 2,
    },
    submitBtn: {
      backgroundColor: '#22C55E',
      paddingVertical: 12,
      borderRadius: 12,
      alignItems: 'center',
      marginTop: 16,
    },
    submitBtnDisabled: {
      backgroundColor: '#D1D5DB',
    },
    submitText: {
      color: '#ffffff',
      fontSize: 16,
      fontWeight: '500',
    },
  });

  return (
    <Modal isVisible={isVisible} onBackButtonPress={handleClose} onBackdropPress={handleClose}>
      <View style={twoFactorStyles.container}>
        <View style={twoFactorStyles.headerSection}>
          <View style={twoFactorStyles.headerRow}>
            <Text style={twoFactorStyles.title}>Two-Factor Authentication</Text>
            <TouchableOpacity onPress={handleClose} style={twoFactorStyles.closeBtn}>
              <Image source={images.closeIcon} style={twoFactorStyles.closeBtn} />
            </TouchableOpacity>
          </View>

          <Text style={twoFactorStyles.description}>
            Please enter the 6-digit code from your Google Authenticator app to complete the transfer.
          </Text>

          <View style={twoFactorStyles.inputSection}>
            <Text style={twoFactorStyles.inputLabel}>Authentication Code</Text>
            <TextInput
              style={twoFactorStyles.codeInput}
              placeholder="000000"
              placeholderTextColor="#9CA3AF"
              value={code}
              onChangeText={setCode}
              keyboardType="numeric"
              maxLength={6}
              autoFocus
            />
            
            <TouchableOpacity
              style={[
                twoFactorStyles.submitBtn,
                code.length !== 6 && twoFactorStyles.submitBtnDisabled
              ]}
              onPress={handleSubmit}
              disabled={code.length !== 6}
            >
              <Text style={twoFactorStyles.submitText}>Verify & Continue</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const SelectNetwork: React.FC<SelectNetworkProps> = ({ isVisible, onClose, handleSelectNetwork, token }) => {
  const availableNetworks = useMemo(() => {
    return token?.code ? networkOptions[token.code] || [] : [];
  }, [token]);

  const styles = StyleSheet.create({
    container: {
      padding: 24,
      borderRadius: 24,
      backgroundColor: '#ffffff',
      width: width * 0.9,
      alignSelf: 'center',
    },
    headerSection: {
      gap: 24,
    },
    headerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    title: {
      fontSize: 18,
      fontWeight: '500',
      color: '#111827',
    },
    closeBtn: {
      width: 24,
      height: 24,
      borderRadius: 12,
      borderColor: '#111827',
      borderWidth: 0.5,
      justifyContent: 'center',
      alignItems: 'center',
    },
    networkSection: {
      gap: 16,
    },
    networkLabel: {
      fontSize: 16,
      fontWeight: '500',
      color: '#111827',
    },
    networkCard: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: '#F3F4F6',
      borderColor: '#E5E7EB',
      borderWidth: 0.5,
      borderRadius: 16,
      paddingVertical: 16,
      paddingHorizontal: 12,
      marginTop: 6,
    },
    networkText: {
      fontSize: 16,
      color: '#111827',
    },
    selectorIcon: {
      width: 6,
      height: 10,
    },
  });

  return (
    <Modal isVisible={isVisible} onBackButtonPress={onClose} onBackdropPress={onClose}>
      <View style={styles.container}>
        <View style={styles.headerSection}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>Select Network</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Image source={images.closeIcon} style={styles.closeBtn} />
            </TouchableOpacity>
          </View>

          <View style={styles.networkSection}>
            <Text style={styles.networkLabel}>Networks</Text>
            {availableNetworks.map((item) => (
              <TouchableOpacity onPress={() => handleSelectNetwork(item.network)} key={item.network} style={styles.networkCard}>
                <Text style={styles.networkText}>{item.name}</Text>
                <Image source={images.caretRightRegular} style={styles.selectorIcon} />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const TransferToExternalWallet = () => {
  const params = useLocalSearchParams();
  const token = JSON.parse(params.token);
  console.log(token);
  
  const [isVisible, setIsVisible] = useState(false);
  const [isTwoFactorVisible, setIsTwoFactorVisible] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [amount, setAmount] = useState('');
  const [assetBalance, setAssetBalance] = useState(0);
  const [assetBalanceUSD, setAssetBalanceUSD] = useState(0);
  const [dollarEquivalent, setDollarEquivalent] = useState(0);
  const [selectedNetwork, setSelectedNetwork] = useState();
  const [twoFactorCode, setTwoFactorCode] = useState('');
  const { showAlert } = useAlert();
  const [loading, setLoading] = useState(false);
  const [isPinModalVisible, setIsPinModalVisible] = useState(false);
  const [userPin, setUserPin] = useState('');


  const handleModalClose = () => setIsVisible(false);
  const handleTwoFactorClose = () => setIsTwoFactorVisible(false);
  
  const handleNetworkSelection = (network) => {
    setSelectedNetwork(network);
    handleModalClose();
  };

  const handleGetWalletBalance = async () => {
    const dataToSend = {
      types: [`${token.code.toLowerCase()}Balance`, `${token.code.toLowerCase()}BalanceUSD`]
    };
    try {
      const response = await getBalance(dataToSend);
      setAssetBalance(Object.values(response)[0].toLocaleString('en-NG', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }));
      setAssetBalanceUSD(Object.values(response)[1].toLocaleString('en-NG', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }));
    } catch (error) {
      showAlert("error", `${error.message}`, 'Error');
    }
  };

  const getDollarEquivalent = async () => {
    const dataToSend = {
      token: token.code,
      amount: amount
    };
    try {
      const response = await getDollarValue(dataToSend);
      console.log(response);
      setDollarEquivalent(response.data.totalValueUSD);
    } catch (error) {
      console.log(error);
    }
  };

  const handleContinuePress = () => {
    // Open the 2FA modal instead of directly calling the transfer API
    setIsTwoFactorVisible(true);
  };

  const handleTwoFactorSubmit = (code: string) => {
    setTwoFactorCode(code);
    setIsTwoFactorVisible(false);
    // Now proceed with the actual transfer
    handleTransferAction(code);
  };

  const handleTransferAction = async (code: string) => {
    setLoading(true)
    const dataToSend = {
      destination: {
        address: walletAddress,
        network: selectedNetwork,
        memo: ""
      },
      amount: amount,
      currency: token.code,
      twoFactorCode: code, // Use the code from the 2FA modal
      passwordpin: userPin,
      narration: "Withdraw to Binance"
    };

    try {
      const response = await tranferCryptoToExternalWallet(dataToSend);
      console.log(response);
      showAlert("success", "Withdrawal Successful", "Success");
    } catch (error) {
      showAlert("error", `${error.message}`, "Failed");
      console.log(error)
    }
  };

  useEffect(() => {
    getDollarEquivalent();
    handleGetWalletBalance();
  }, [amount, walletAddress]);

  const isDisabled = !walletAddress.trim() || !amount.trim() || !selectedNetwork;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <SelectNetwork token={token} handleSelectNetwork={handleNetworkSelection} isVisible={isVisible} onClose={handleModalClose} />
      <TwoFactorModal 
        isVisible={isTwoFactorVisible} 
        onClose={handleTwoFactorClose} 
        onSubmit={handleTwoFactorSubmit} 
      />

<Pin2FA
        visible={isPinModalVisible}
        onClose={() => setIsPinModalVisible(false)}
        onAuthorize={(code) => {
          setUserPin(code)
          setIsPinModalVisible(false)
          setIsTwoFactorVisible(true)
        }}
        loading={false}
      />

      <GoogleAuthModal
        visible={isTwoFactorVisible}
        onClose={() => setIsTwoFactorVisible(false)}
        onAuthorize={handleTwoFactorSubmit}
        loading={loading}
      />


      <GoBack />
      <Text style={styles.heading}>Transfer to a wallet address</Text>

      {/* Token Balance */}
      <View style={styles.balanceCard}>
        <Text style={styles.label}>{`${token.name} Balance`}</Text>
        <View style={styles.balanceRow}>
          <View style={styles.assetInfo}>
            <Image source={token.icon} style={styles.assetIcon} />
            <View style={styles.assetTextContainer}>
              <Text style={styles.assetName}>{token.name}</Text>
              <Text style={styles.assetCode}>{token.code}</Text>
            </View>
          </View>
          <View style={styles.balanceTextContainer}>
            <Text style={styles.balance}>{assetBalance} {token.code}</Text>
            <Text style={styles.balanceValue}>${assetBalanceUSD}</Text>
          </View>
        </View>
      </View>

      {/* Wallet Address */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Wallet Address</Text>
        <View style={styles.inputBox}>
          <TextInput 
            placeholder='Paste here'
            placeholderTextColor={"#9CA3AF"}
            onChangeText={(text) => setWalletAddress(text)}
            style={{width: '90%'}}
          />
          <TouchableOpacity>
            <Image style={{width: 24, height: 24, tintColor: "black"}} source={images.qrCodeSmall} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Network */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Network</Text>
        <TouchableOpacity onPress={() => setIsVisible(true)} style={styles.inputBox}>
          <Text style={styles.placeholder}>{selectedNetwork ? selectedNetwork : "Select a network"}</Text>
        </TouchableOpacity>
      </View>

      {/* Amount */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Send</Text>
        <Text style={styles.label}>Amount</Text>
        <View style={styles.amountInputBox}>
          <TextInput 
            placeholder={`Enter Amount in ${token.code}`}
            placeholderTextColor={"#9CA3AF"}
            keyboardType='numeric'
            onChangeText={(text) => setAmount(text)}
          />
          <View style={styles.tokenBadge}>
            <Image source={token.icon} style={styles.assetIconSmall} />
            <Text style={styles.assetCode}>{token.code}</Text>
          </View>
        </View>
        <Text>Amount in USD: ~ $ {dollarEquivalent.toLocaleString()} USD</Text>
        <View style={styles.minAmountRow}>
          <Text style={styles.minLabel}>Minimum Amount</Text>
          <Text style={styles.minValue}>$5</Text>
        </View>
      </View>

      {/* Gas Fee */}
      <View style={styles.gasFeeBox}>
        <View style={styles.gasFeeRow}>
          <Text style={styles.label}>Gas Fee:</Text>
          <Text style={styles.value}>-- BTC</Text>
        </View>
        <View style={styles.gasFeeRow}>
          <Text style={styles.label}>The receiver will get:</Text>
          <Text style={styles.value}>-- BTC</Text>
        </View>
      </View>

      {/* Continue Button */}
      <TouchableOpacity
        style={[
          styles.continueBtn,
          isDisabled ? { backgroundColor: '#D1D5DB' } : { backgroundColor: 'green' }
        ]}
        disabled={isDisabled}
        onPress={handleContinuePress}
      >
        <Text style={styles.continueText}>Continue</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#fff',
    minHeight: 885,
  },
  heading: {
    fontSize: 20,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  balanceCard: {
    marginBottom: 24,
  },
  balanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  assetInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  assetIcon: {
    width: 40,
    height: 40,
    backgroundColor: '#f59e0b',
    borderRadius: 20,
    marginRight: 8,
  },
  assetTextContainer: {},
  assetName: {
    fontSize: 16,
    color: '#111827',
  },
  assetCode: {
    fontSize: 14,
    color: '#111827',
  },
  balanceTextContainer: {
    alignItems: 'flex-end',
  },
  balance: {
    fontSize: 16,
    color: '#111827',
  },
  balanceValue: {
    fontSize: 14,
    color: '#111827',
  },
  inputGroup: {
    marginBottom: 24,
  },
  inputBox: {
    height: 48,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderColor: '#D1D5DB',
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
  },
  placeholder: {
    color: '#9CA3AF',
    fontSize: 16,
  },
  amountInputBox: {
    flexDirection: 'row',
    height: 48,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderColor: '#D1D5DB',
    borderWidth: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  tokenBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  assetIconSmall: {
    width: 16,
    height: 16,
    backgroundColor: '#f59e0b',
    borderRadius: 8,
    marginRight: 4,
  },
  minAmountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  minLabel: {
    fontSize: 14,
    color: '#111827',
  },
  minValue: {
    fontSize: 14,
    color: '#111827',
  },
  gasFeeBox: {
    backgroundColor: '#F3F4F6',
    padding: 16,
    borderRadius: 12,
    borderColor: '#3B82F6',
    borderWidth: 0.5,
    marginBottom: 24,
  },
  gasFeeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  value: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  continueBtn: {
    paddingVertical: 12,
    borderRadius: 100,
    alignItems: 'center',
  },
  continueText: {
    color: '#ffffff',
    fontSize: 16,
  },
});

export default TransferToExternalWallet;