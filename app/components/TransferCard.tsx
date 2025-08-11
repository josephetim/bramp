import images from '@/assets/images/images';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Modal from 'react-native-modal';
import { getBalance, getDollarValue, tranferCryptoToBrampUser } from '../api/services/walletService';
import { useAlert } from '../context/AlertContext';
import GoogleAuthModal from './GoogleAuthModal';
import { CloseIcon } from './Icons';
import Pin2FA from './Pin2FA';

const { width } = Dimensions.get('window');

interface TransferCardProps {
  asset: string;
  symbol: string;
  isVisible: boolean;
  onClose: () => void;
  user: {
    username: string;
    brampUsername: string;
    userImage: any;
  };
}

interface TwoFactorModalProps {
  isVisible: boolean;
  onClose: () => void;
  onSubmit: (code: string) => void;
  loading: boolean;
}

interface TokenObject {
  name: string;
  code: string;
  icon: any;
}

const TwoFactorModal: React.FC<TwoFactorModalProps> = ({ 
  isVisible, 
  onClose, 
  loading, 
  onSubmit 
}) => {
  const [code, setCode] = useState('');

  const handleSubmit = () => {
    if (code.length === 6) {
      onSubmit(code);
    }
  };

  const handleClose = () => {
    setCode('');
    onClose();
  };

  return (
    <Modal 
      isVisible={isVisible} 
      onBackButtonPress={handleClose} 
      onBackdropPress={handleClose}
    >
      <View style={twoFactorStyles.container}>
        <View style={twoFactorStyles.headerSection}>
          <View style={twoFactorStyles.headerRow}>
            <Text style={twoFactorStyles.title}>Two-Factor Authentication</Text>
            <TouchableOpacity onPress={handleClose} style={twoFactorStyles.closeBtn}>
              <Image source={images.closeIcon} style={twoFactorStyles.closeIcon} />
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
                (code.length !== 6 || loading) && twoFactorStyles.submitBtnDisabled
              ]}
              onPress={handleSubmit}
              disabled={code.length !== 6 || loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={twoFactorStyles.submitText}>Verify & Continue</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const TransferCard: React.FC<TransferCardProps> = ({ 
  asset, 
  user, 
  isVisible, 
  onClose 
}) => {
  const [tokenObject, setTokenObject] = useState<TokenObject | null>(null);
  const [loading, setLoading] = useState(false);
  const [assetBalance, setAssetBalance] = useState(0);
  const [assetBalanceUSD, setAssetBalanceUSD] = useState(0);
  const [amount, setAmount] = useState('');
  const [dollarEquivalent, setDollarEquivalent] = useState(0);
  const [isTwoFactorVisible, setIsTwoFactorVisible] = useState(false);
  const [userPin, setUserPin] = useState('')
  const [isPinModalVisible, setIsPinModalVisible] = useState(false)
  
  const { showAlert } = useAlert();

  // Parse asset on mount
  useEffect(() => {
    try {
      const parsed = JSON.parse(asset);
      setTokenObject(parsed);
    } catch (error) {
      showAlert("error", "Invalid asset data", "Error");
      onClose();
    }
  }, [asset]);

  const handleGetWalletBalance = async () => {
    if (!tokenObject) return;

    const dataToSend = {
      types: [
        `${tokenObject.code.toLowerCase()}Balance`, 
        `${tokenObject.code.toLowerCase()}BalanceUSD`
      ]
    };

    try {
      const response = await getBalance(dataToSend);
      const balanceValues = Object.values(response);
      setAssetBalance(balanceValues[0] as number);
      setAssetBalanceUSD(balanceValues[1] as number);
    } catch (error) {
      showAlert("error", `${error.message}`, 'Balance Error');
    }
  };

  const getDollarEquivalent = async () => {
    if (!tokenObject || !amount) {
      setDollarEquivalent(0);
      return;
    }

    const dataToSend = {
      token: tokenObject.code,
      amount: amount
    };

    try {
      const response = await getDollarValue(dataToSend);
      setDollarEquivalent(response.data.totalValueUSD || 0);
    } catch (error) {
      console.log('Dollar equivalent error:', error);
      setDollarEquivalent(0);
    }
  };

  const handleSendPress = () => {
    if (!amount || parseFloat(amount) <= 0) {
      showAlert("error", "Please enter a valid amount", "Invalid Amount");
      return;
    }
    setIsPinModalVisible(true);
  };

  const handleTwoFactorSubmit = (code: string) => {
    setIsTwoFactorVisible(false);
    handleTransferAction(code);
  };

  const handleTransferAction = async (code: string) => {
    if (!tokenObject) return;

    const dataToSend = {
      recipientUsername: (user.brampUsername).replace("@", ""),
      amount: amount,
      currency: tokenObject.code,
      twoFactorCode: code,
      passwordpin: userPin,
      memo: "Payment for services"
    };
    console.log(dataToSend)

    setLoading(true);

    try {
      const response = await tranferCryptoToBrampUser(dataToSend);
      console.log(response);
      showAlert("success", "Transfer Successful", "Success");
      onClose();
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || 
                          error.message || 
                          'Something went wrong';
      showAlert("error", errorMessage, "Transfer Failed");
    } finally {
      setLoading(false);
    }
  };

  const handleTwoFactorClose = () => {
    setIsTwoFactorVisible(false);
  };

  // Effects
  useEffect(() => {
    if (tokenObject) {
      handleGetWalletBalance();
    }
  }, [tokenObject]);

  useEffect(() => {
    getDollarEquivalent();
  }, [amount, tokenObject]);

  // Don't render if tokenObject is not loaded
  if (!tokenObject) {
    return null;
  }

  const isAmountValid = amount && parseFloat(amount) > 0;

  return (
    <Modal isVisible={isVisible} onBackdropPress={onClose}>
      <TwoFactorModal 
        isVisible={isTwoFactorVisible} 
        onClose={handleTwoFactorClose} 
        onSubmit={handleTwoFactorSubmit} 
        loading={loading}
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

      
      <View style={styles.card}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Transfer to username</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
           <CloseIcon />
          </TouchableOpacity>
        </View>

        {/* Asset Info */}
        <View style={styles.assetSection}>
          <View style={styles.assetLeft}>
            <Image style={styles.assetIcon} source={tokenObject.icon} />
            <View style={styles.assetLabel}>
              <Text style={styles.assetName}>{tokenObject.name}</Text>
              <Text style={styles.assetCode}>{tokenObject.code}</Text>
            </View>
          </View>
          <View style={styles.assetRight}>
            <Text style={styles.assetBalance}>
              {assetBalance.toLocaleString()} {tokenObject.code}
            </Text>
            <Text style={styles.assetValue}>
              ${assetBalanceUSD.toLocaleString()}
            </Text>
          </View>
        </View>

        {/* Amount Input */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Send</Text>
          <View>
            <Text style={styles.inputLabel}>Amount</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                placeholder={`Enter amount in ${tokenObject.code}`}
                placeholderTextColor="#9CA3AF"
                style={styles.input}
                keyboardType="numeric"
                value={amount}
                onChangeText={setAmount}
              />
              <View style={styles.currencyIndicator}>
                <Image source={tokenObject.icon} style={styles.currencyIcon} />
                <Text style={styles.currencyCode}>{tokenObject.code}</Text>
              </View>
            </View>

            <Text style={styles.dollarEquivalent}>
              Amount in USD: ~${dollarEquivalent.toLocaleString()}
            </Text>
            
            <View style={styles.minAmountRow}>
              <Text style={styles.minAmountLabel}>Minimum Amount</Text>
              <Text style={styles.minAmountValue}>$5</Text>
            </View>
          </View>
        </View>

        {/* Recipient Info */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>To</Text>
          <View style={styles.recipientRow}>
            <Image source={user.userImage} style={styles.avatar} />
            <View>
              <Text style={styles.recipientName}>{user.username}</Text>
              <Text style={styles.recipientTag}>{user.brampUsername}</Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[
              styles.sendButton,
              !isAmountValid && styles.sendButtonDisabled
            ]} 
            onPress={handleSendPress}
            disabled={!isAmountValid}
          >
            <Text style={styles.sendText}>Send</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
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
  closeIcon: {
    width: 12,
    height: 12,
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

const styles = StyleSheet.create({
  card: {
    width: width * 0.85,
    padding: 24,
    backgroundColor: 'white',
    borderRadius: 24,
    alignSelf: 'center',
    gap: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '500',
    color: '#1E1E1E',
  },
  closeButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#1E1E1E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeIcon: {
    width: 12,
    height: 12,
  },
  assetSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  assetLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  assetIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  assetLabel: {
    justifyContent: 'center',
  },
  assetName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1E1E1E',
  },
  assetCode: {
    fontSize: 14,
    fontWeight: '300',
    color: '#1E1E1E',
  },
  assetRight: {
    alignItems: 'flex-end',
  },
  assetBalance: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1E1E1E',
  },
  assetValue: {
    fontSize: 14,
    color: '#1E1E1E',
  },
  section: {
    gap: 10,
  },
  sectionLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  inputLabel: {
    fontSize: 14,
    color: '#1E1E1E',
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 48,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#1E1E1E',
  },
  currencyIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  currencyIcon: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  currencyCode: {
    fontSize: 14,
    fontWeight: '300',
    color: '#1E1E1E',
  },
  dollarEquivalent: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  minAmountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  minAmountLabel: {
    fontSize: 14,
    fontWeight: '300',
    color: '#1E1E1E',
  },
  minAmountValue: {
    fontSize: 14,
    color: '#1E1E1E',
  },
  recipientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  recipientName: {
    fontSize: 16,
    color: '#1E1E1E',
  },
  recipientTag: {
    fontSize: 14,
    fontWeight: '300',
    color: '#1E1E1E',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    height: 48,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: '#6B7280',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  cancelText: {
    fontSize: 16,
    color: '#6B7280',
  },
  sendButton: {
    flex: 1,
    height: 48,
    borderRadius: 100,
    backgroundColor: '#047857',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: '#D1D5DB',
  },
  sendText: {
    fontSize: 16,
    color: 'white',
  },
});

export default TransferCard;