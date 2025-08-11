import { executeCryptoSwap, fetchSwapQuote, getBalance } from '@/app/api/services/walletService';
import { DownArrow, GoBack } from '@/app/components/Icons';
import ModalFlowController from '@/app/components/ModalFlowController';
import { useAlert } from '@/app/context/AlertContext';
import images from '@/assets/images/images';
import { useFocusEffect } from '@react-navigation/native';
import { useNavigation } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Dimensions, Image, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
const { width } = Dimensions.get('window');

const Timerstyles = StyleSheet.create({
  container: {
    alignSelf: 'stretch',
    flexDirection: 'column',
    gap: 16,
  },
  label: {
    fontSize: 14,
    color: '#04080b',
    fontFamily: 'Geist',
    lineHeight: 16.8,
  },
  innerContainer: {
    alignSelf: 'stretch',
    alignItems: 'center',
    flexDirection: 'column',
    gap: 16,
  },
  rateBox: {
    alignSelf: 'stretch',
    paddingHorizontal: 12,
    paddingVertical: 16,
    borderRadius: 12,
    borderColor: '#cfd1d3',
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rateText: {
    fontSize: 16,
    color: '#04080b',
    fontFamily: 'Geist',
    lineHeight: 22,
  },
  quoteText: {
    fontSize: 16,
    color: '#04080b',
    fontFamily: 'Geist',
    lineHeight: 22,
  },
  timerText: {
    fontWeight: 'normal',
  },
});

const Swap = () => {
  const navigation = useNavigation();
  const [modalActionType, setModalActionType] = useState<string | null>(null);
  const [selectedSellToken, setSelectedSellToken] = useState<object>();
  const [selectedBuyToken, setSelectedBuyToken] = useState<object>({ code: 'NGNB', icon: images.naira });
  const [value, setValue] = useState();
  const [activeField, setActiveField] = useState<'crypto' | 'fiat' | null>(null);
  const [showInvalidSwapModal, setShowInvalidSwapModal] = useState(false);
  const [modalText, setModalText] = useState("You can only swap between NGNB and cryptocurrency. Please ensure NGNB is selected in either the Buy or Sell position.")
  const [showFullAmount, setShowFullAmount] = useState(false);
  const [cardType, setCardType] = useState('')
  const [cryptoValue, setCryptoValue] = useState("0.00");
  const [assetBalance, setAssetBalance] = useState();
  const [nairaBalance, setNairaBalance] = useState();
  const [fiatValue, setFiatValue] = useState("0.00");
  
  const [secondsLeft, setSecondsLeft] = useState(10);
  const [nairaEquivalent, setNairaEquivalent] = useState(0);
  const [dollarValueOfNaira, setDollarValueOfNaira] = useState(0);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const {showAlert} = useAlert();

  // Helper function to format large numbers
  const formatLargeNumber = (num: number): string => {
    if (num >= 1000000000) {
      return (num / 1000000000).toFixed(1) + 'B';
    } else if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toFixed(2);
  };

  // Check if current swap configuration is valid (must include NGNB)
  const isValidSwap = () => {
    if (!selectedSellToken || !selectedBuyToken) return false;
    
    const sellToken = selectedSellToken?.code;
    const buyToken = selectedBuyToken?.code;
    
    if (sellToken === buyToken) return false;
     
    // Valid swaps: must have NGNB in either sell or buy position
    return sellToken === 'NGNB' || buyToken === 'NGNB';
    
  };

  // Determine swap type and currencies
  const getSwapDetails = () => {
    const fromCurrency = selectedSellToken?.code || 'BTC';
    const toCurrency = selectedBuyToken?.code || 'NGNB';
    
    if (fromCurrency === 'NGNB') {
      return {
        fromCurrency: 'NGNB',
        toCurrency: toCurrency,
        swapType: 'onramp'
      };
    } else {
      return {
        fromCurrency,
        toCurrency,
        swapType: 'offramp'
      };
    }
  };

  const performSwap = async () => {
    if (!isValidSwap()) {
      setShowInvalidSwapModal(true);
      return;
    }

    const { fromCurrency, toCurrency, swapType } = getSwapDetails();
    
    const dataToSend = {
      fromCurrency,
      toCurrency,
      amount: fromCurrency === 'NGNB' ? fiatValue : cryptoValue,
      swapType,
    };

    try {
      const response = await executeCryptoSwap(dataToSend);
      console.log("Swap Initiated", response);
      showAlert("success", response.message, "Swap Successful");
    } catch (error) {
      showAlert("error", `${error.message}`, "Couldn't Perform Swap");
    }
  };

  const fetchQuote = async (amountValue: string | number, field: 'crypto' | 'fiat') => {
    if(selectedBuyToken.code === selectedSellToken?.code) return;
    if (!amountValue || parseFloat(amountValue as string) <= 0) return;

    const { fromCurrency, toCurrency, swapType } = getSwapDetails();

    const dataToSend = {
      fromCurrency,
      toCurrency,
      amount: amountValue,
      swapType,
    };

    try {
      const response = await fetchSwapQuote(dataToSend);
      const data = response.data;

      if (field === 'crypto') {
        setFiatValue(data.cryptoInvolved.usdValue.toFixed(2));
      } else {
        setCryptoValue(data.cryptoInvolved.cryptoValue.toFixed(8));
        
      } 
      console.log("crypto", cryptoValue)
      cryptoValue !=="" ? setNairaEquivalent(data.toAmount) : setNairaEquivalent(0);
      setDollarValueOfNaira(data.nairaInvolved.usdValue.toFixed(2));
      startCountdown();
    } catch (error) {
      console.log('Quote error', error);
      showAlert('error', `${error.message}`, 'Amount too large');
    }
  };

  const startCountdown = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setSecondsLeft(10);

    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1 && intervalRef.current) {
          clearInterval(intervalRef.current);
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleFetchBalance = async () => {
          setAssetBalance("Fetching...")

    const dataToSend = {
      types: ['all'],
    };

    try {
      const response = await getBalance(dataToSend);
      if (response) {
        console.log(response);
        const selectedSellCode = selectedSellToken?.code?.toLowerCase() || 'btc';
        const selectedBuyCode = selectedBuyToken?.code?.toLowerCase() || 'ngnb';
        
        // Get sell token balance
        const sellBalanceKey = `${selectedSellCode.toLowerCase()}Balance`;
        const sellUsdKey = `${selectedSellCode.toLowerCase()}BalanceUSD`;
        const sellTokenBalance = response[sellBalanceKey] || 0;
        const sellTokenFiatValue = response[sellUsdKey] || 0;

        
        // Get buy token balance
        const buyBalanceKey = `${selectedBuyCode.toLowerCase()}Balance`;
        const buyUsdKey = `${selectedBuyCode.toLowerCase()}BalanceUSD`;
        const buyTokenBalance = response[buyBalanceKey] || 0;
        const buyTokenFiatValue = response[buyUsdKey] || 0;

        setCryptoValue(sellTokenBalance);
        setAssetBalance(sellTokenBalance.toFixed(4));
        setFiatValue(sellTokenFiatValue);

        const ngnBalance = response['ngnbBalance'] || 0;
        setNairaBalance(ngnBalance);
        console.log('NGNB Balance:', ngnBalance);
        console.log('Sell Token:', selectedSellToken);
        console.log('Buy Token:', selectedBuyToken);
        console.log(sellTokenBalance)
      }
    } catch (error) {
      console.error('Error fetching balances:', error);
      showAlert("error", error.message, "Error Fetching Balance")
    }
  };

  const openModalFlow = (actionType: string) => {
    setModalActionType(actionType);
  };

  const closeModalFlow = () => {
    setModalActionType(null);
    console.log("Closed");
  };

  const handleDropdown = (cardType: 'sell' | 'buy') => {
     setModalActionType(`${cardType}_swap`);
    
    //setModalActionType("swap")
  };

  const handleSelectedCrypto = (token: object, cardType?: string) => {
    if (!token) return;
    console.log("sell token", selectedSellToken)
    if (cardType === 'sell_swap') {
      setSelectedSellToken(token);
      console.log(token)
    } else if (cardType === 'buy_swap') {
      setSelectedBuyToken(token);
      console.log(token)

    } 
    
    else {
      // Default to sell if no card type specified
      setSelectedSellToken(token);
    }
    
    closeModalFlow();
    // Fetch balance for the newly selected token
    handleFetchBalance();
    // Restart countdown when token changes
    startCountdown();
  };

  const handleRefreshQuote = () => {
    if (activeField === 'crypto') {
      fetchQuote(cryptoValue, 'crypto');
    } else {
      fetchQuote(fiatValue, 'fiat');
    }
    startCountdown();
  };

  const handleSwapButtonPress = () => {
    if (secondsLeft < 6) {
      handleRefreshQuote();
    } else {
      performSwap();
    }
  };

  // Effect for fetching quotes when values change
  useEffect(() => {
    if (activeField === 'crypto' && cryptoValue && parseFloat(cryptoValue) > 0) {
      fetchQuote(cryptoValue, 'crypto');
    } else if (activeField === 'fiat' && fiatValue && parseFloat(fiatValue) > 0) {
      fetchQuote(fiatValue, 'fiat');
    }
  }, [cryptoValue, fiatValue, activeField]);

  // Effect for fetching balances on component mount
  useEffect(() => {
    handleFetchBalance();
    startCountdown(); // Start countdown on page load
  }, []);

  // Effect to restart countdown when selected tokens change
  useEffect(() => {
    if (selectedSellToken || selectedBuyToken) {
      startCountdown();
    }
    handleFetchBalance()
  }, [selectedSellToken, selectedBuyToken]);

  useFocusEffect(
    React.useCallback(() => {
      closeModalFlow();
      return () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
      };
    }, [])
  );

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}`;
  };

  const countdownColor = secondsLeft < 6 ? '#ff0000' : '#00aa55';
  const isSwapDisabled = !isValidSwap();

  return (
    <View style={styles.container}>
      {modalActionType && (
        <ModalFlowController
          actionType={modalActionType}
          closeModalFlow={closeModalFlow}
          visible={true}
          onClose={closeModalFlow}
          handleTokenSelect={(token) => {
            handleSelectedCrypto(token, modalActionType)
          }}
        />
      )}

      {/* Invalid Swap Modal */}
      <Modal
        visible={showInvalidSwapModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowInvalidSwapModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Invalid Swap</Text>
            <Text style={styles.modalText}>
              
              {selectedBuyToken.code === selectedSellToken?.code ? "You cannot swap the same token" : modalText}
            </Text>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => setShowInvalidSwapModal(false)}
            >
              <Text style={styles.modalButtonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={{marginBottom: 30}}>
          <GoBack />
        </View>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoWrapper}>
            <Image style={{width: 125, height: 28}} source={images.logoGText} />
          </View>
          <Text style={styles.headerText}>Swap assets easily with bramp.</Text>
        </View>

        <View style={{ borderColor: "white", borderWidth: 2}}>
          {/* Sell Card */}
          <View style={styles.card}>
            <TouchableOpacity style={styles.flexRowDropdown}>
              <Text style={styles.cardTitle}>Sell</Text>
            </TouchableOpacity>
            
            <View style={styles.cardRow}>
              <View style={styles.cardColumnLeft}>
                <TouchableOpacity 
                  onPress={() => handleDropdown('sell')} 
                  style={styles.tokenRow}
                >
                  <Image 
                    style={{width: 24, height: 24}} 
                    source={selectedSellToken?.icon || images.bitcoin} 
                  />
                  <Text style={styles.tokenLabel}>
                    {selectedSellToken?.code || 'BTC'}
                  </Text>
                   <DownArrow />
                </TouchableOpacity>
                <View style={styles.flexRow}>
                  <Image style={styles.walletIcon} source={images.walletIcon}/>
                  <Text style={styles.smallText}>
                    {selectedSellToken?.code === 'NGNB' 
                      ? `${nairaBalance} NGNB`
                      : `${assetBalance} ${selectedSellToken?.code || 'BTC'}`
                    }
                  </Text>
                </View>
              </View>
              <View style={styles.cardColumnRight}>
                <TextInput
                  style={styles.amountText}
                  placeholder='0.00'
                  value={selectedSellToken?.code === 'NGNB' ? String(fiatValue) : cryptoValue}
                  onChangeText={(text) => {
                    selectedSellToken?.code === 'NGNB'
                      ? (setFiatValue(text), setActiveField('fiat'))
                        : (setCryptoValue(text), setActiveField('crypto'))}}
                  keyboardType="numeric"
                  
                />
                <Text style={styles.smallText}>
                  {dollarValueOfNaira ? "$" + dollarValueOfNaira : "$0.00"}
                </Text>
              </View>
            </View>
          </View>

          {/* Buy Card */}
          <View style={styles.card}>
            <TouchableOpacity style={styles.flexRowDropdown}>
              <Text style={styles.cardTitle}>Buy</Text>
            </TouchableOpacity>
            
            <View style={styles.cardRow}>
              <View style={styles.cardColumnLeft}>
                <TouchableOpacity 
                  onPress={() => handleDropdown('buy')} 
                  style={styles.tokenRow}
                >
                  <Image 
                    style={{width: 24, height: 24}} 
                    source={selectedBuyToken?.icon || images.naira} 
                  />
                  <Text style={styles.tokenLabel}>
                    {selectedBuyToken?.code || 'NGNB'}
                  </Text>
                   <DownArrow />
                </TouchableOpacity>
                <View style={styles.flexRow}>
                  <Image style={styles.walletIcon} source={images.walletIcon}/>
                  <Text style={styles.smallText}>
                    {selectedBuyToken?.code === 'NGNB' 
                      ? `${nairaBalance} NGNB`
                      : `${assetBalance} ${selectedBuyToken?.code || 'NGNB'}`
                    }
                  </Text>
                </View>
              </View>
              <View style={styles.cardColumnRight}>
                <TouchableOpacity onPress={() => setShowFullAmount(!showFullAmount)}>
                  <Text style={styles.amountText}>
                    
                    {cryptoValue !== '' ? showFullAmount ? nairaEquivalent.toFixed(2) : formatLargeNumber(nairaEquivalent) : "0.00"}
                  </Text>
                </TouchableOpacity>
                <Text style={styles.smallText}>
                  {dollarValueOfNaira ? "$" + dollarValueOfNaira : "$0.00"}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Swap Icon */}
        <View style={styles.swapIconWrapper}>
          <Image style={{ width: 64, height: 64 }} source={images.swapIcon} />
        </View>

        <View style={styles.card}>
          <View style={Timerstyles.innerContainer}>
            <Text style={Timerstyles.quoteText}>
              Quote will expire in{' '}
              <Text style={{ color: countdownColor }}>{formatTime(secondsLeft)}</Text>
            </Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={handleSwapButtonPress}
          style={[styles.swapButton, ]}
        >
          <Text style={styles.swapButtonText}>
            {secondsLeft < 6 ? 'Refresh Quote' : 'Swap'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    paddingHorizontal: 24,
    paddingTop: 30,
    paddingBottom: 24,
  },
  header: {
    marginBottom: 40,
  },
  logoWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoBox: {
    width: 28,
    height: 28,
    backgroundColor: '#00aa55',
    borderRadius: 4,
  },
  logoText: {
    color: '#00aa55',
    fontSize: 28,
    fontWeight: '600',
    fontFamily:'Geist',
  },
  headerText: {
    marginTop: 12,
    fontSize: 16,
    color: '#04080b',
    fontFamily:'Geist',
  },
  card: {
    backgroundColor: '#fafffc',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    borderWidth: 0.5,
    borderColor: '#cfd1d3',
  },
  cardTitle: {
    fontSize: 16,
    color: '#353f46',
    fontFamily:'Geist',
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardColumnLeft: {
    gap: 12,
    justifyContent: "space-between"
  },
  cardColumnRight: {
    alignItems: 'flex-end',
    justifyContent:"space-between",
  },
  tokenRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tokenIcon: {
    width: 24,
    height: 24,
  },
  tokenLabel: {
    fontSize: 18,
    color: '#04080b',
    fontFamily:'Geist',
  },
  smallText: {
    fontSize: 14,
    color: '#04080b',
    fontFamily:'Geist',
  },
  amountText: {
    fontSize: 32,
    margin: 0,
    alignSelf: 'flex-start',
    color: '#868b90',
    fontWeight: '500',
    fontFamily:'Geist',
    height: 50,
  },
  flexRow: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: "center",
    justifyContent: "center",
    gap: 4
  },
  flexRowDropdown: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: "center",
    marginBottom: 16,
    gap: 4
  },
  walletIcon: {
    width: 16,
    height: 16
  },
  swapIconWrapper: {
    position: 'absolute',
    top: 300,
    left: width / 2 - 32,
    width: 64,
    height: 64,
    backgroundColor: '#007337',
    borderRadius: 32,
    borderWidth: 8,
    borderColor: '#007337',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  swapIconInner: {
    width: 24,
    height: 24,
    backgroundColor: '#fafffc',
    borderWidth: 1.5,
    borderColor: '#fafffc',
  },
  swapButton: {
    marginTop: 48,
    height: 48,
    backgroundColor: 'green',
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  swapButtonDisabled: {
    backgroundColor: '#cfd1d3',
  },
  swapButtonText: {
    fontSize: 16,
    color: '#fff',
    fontFamily:'Geist',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    margin: 24,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#04080b',
    marginBottom: 12,
    fontFamily: 'Geist',
  },
  modalText: {
    fontSize: 16,
    color: '#04080b',
    textAlign: 'center',
    marginBottom: 24,
    fontFamily: 'Geist',
  },
  modalButton: {
    backgroundColor: '#00aa55',
    borderRadius: 8,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  modalButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Geist',
  },
});

export default Swap;