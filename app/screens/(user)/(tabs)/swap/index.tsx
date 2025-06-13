import { DownArrow } from '@/app/components/Icons';
import ModalFlowController from '@/app/components/ModalFlowController';
import images from '@/assets/images/images';
import { useFocusEffect } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
const { width } = Dimensions.get('window');


const CountdownTimer = () => {
    const [secondsLeft, setSecondsLeft] = useState(10);
  
    useEffect(() => {
      if (secondsLeft <= 0) return;
  
      const timer = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
  
      return () => clearInterval(timer);
    }, [secondsLeft]);
  
    const formatTime = (seconds: number) => {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins.toString().padStart(2, '0')}:${secs
        .toString()
        .padStart(2, '0')}`;
    };
  
    const countdownColor = secondsLeft < 6 ? '#ff0000' : '#00aa55';
  
    return (
      <View style={Timerstyles.container}>
        <Text style={Timerstyles.label}>Rate</Text>
  
        <View style={Timerstyles.innerContainer}>
          <View style={Timerstyles.rateBox}>
            <Text style={Timerstyles.rateText}>1 BTC = 165,568,481.49</Text>
          </View>
  
          <Text style={Timerstyles.quoteText}>
            Quote will expire in{' '}
            <Text style={[Timerstyles.timerText, { color: countdownColor }]}>
              {formatTime(secondsLeft)}
            </Text>
          </Text>
        </View>
      </View>
    );
  };
  
  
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

    const [modalActionType, setModalActionType] = useState<string | null>(null);
    const [selectedToken, setSelectedToken] = useState<object>()
    const [value, setValue] = useState()
    const [cryptoValue, setCryptoValue] = useState(0.0045)
    const [fiatValue, setFiatValue] = useState(10)
    // State to track which value is on top (true = BTC on top, false = USD on top)
    const [CryptoOnTop, setCryptoOnTop] = useState(true);
    
    const openModalFlow = (actionType: string) => {
        setModalActionType(actionType);
    };
      
    const closeModalFlow = () => {
        setModalActionType(null);
        console.log("Closed")
    };

    const handleDropdown = () => {
        openModalFlow("swap")
    }
    const handleSelectedCrypto = (token: object) => {
        setSelectedToken(token)
    }

    // Function to handle value swapping
    const handleValueSwap = () => {
        setCryptoOnTop(!CryptoOnTop);
    }
    

    useFocusEffect(
        React.useCallback(() => {
          // Reset or reinitialize modal states here
         closeModalFlow()
          return () => {
            // Optional: clean up here
          };
        }, [])
      );

      
    
  return (
    <View style={styles.container}>
              {modalActionType && (
      <ModalFlowController
        actionType={modalActionType}
        visible={true}
        onClose={closeModalFlow}
        handleTokenSelect={handleSelectedCrypto}
        
        
      />
    )}
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoWrapper}>
            <Image style={{width: 125, height: 28}} source={images.logoGText} />
            
          </View>
          <Text style={styles.headerText}>Swap assets easily with bramp.</Text>
        </View>

       
        {/* Sell Card */}
        <View style={styles.card}>
            <TouchableOpacity onPress={handleDropdown} style={styles.flexRowDropdown}>
                <Text style={styles.cardTitle}>Sell</Text>
                <DownArrow />
            </TouchableOpacity>
          
          <View style={styles.cardRow}>
            <View style={styles.cardColumnLeft}>
              <View style={styles.tokenRow}>
                <Image style={{width: 24, height: 24}} source={selectedToken ? selectedToken.icon: images.bitcoin} />
                <Text style={styles.tokenLabel}>{selectedToken? selectedToken.code : 'BTC'}</Text>
              </View>
              <View style={styles.flexRow}>
                <Image style={styles.walletIcon} source={images.walletIcon}/>
              <Text style={styles.smallText}>0.00045 {selectedToken? selectedToken.code : 'BTC'}</Text>
              </View>
            </View>
            <View style={styles.cardColumnRight}>
              {CryptoOnTop ? (
                <>
                  <TouchableOpacity onPress={handleValueSwap}>
                    <TextInput style={styles.amountText} value={cryptoValue} placeholder={`${cryptoValue}`} onChangeText={setCryptoValue}/>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={handleValueSwap}>
                    <Text style={styles.smallText}>{"$" + fiatValue}</Text>
                  </TouchableOpacity>
                </>
              ) : (
                <>
                <TouchableOpacity onPress={handleValueSwap}>
                    <TextInput style={styles.amountText} placeholder={`${fiatValue}`} value={fiatValue}  onChangeText={setFiatValue}/>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={handleValueSwap}>
                    <Text style={styles.smallText}>{cryptoValue} {selectedToken? selectedToken.code : 'BTC'}</Text>
                  </TouchableOpacity>
                  
                </>
              )}
            </View>
          </View>
        </View>

        {/* Buy Card */}
        <View style={styles.card}>
        <TouchableOpacity style={styles.flexRowDropdown}>
                <Text style={styles.cardTitle}>Buy</Text>
                <DownArrow />
            </TouchableOpacity>
          <View style={styles.cardRow}>
            <View style={styles.cardColumnLeft}>
              <View style={styles.tokenRow}>
              <Image style={{width: 24, height: 24}} source={images.naira} />
              <Text style={styles.tokenLabel}>NGNB</Text>
              </View>
              <View style={styles.flexRow}>
              <Image style={styles.walletIcon} source={images.walletIcon}/>
              <Text style={styles.smallText}>845,333 NGNB</Text>
              </View>
              
            </View>
            <View style={styles.cardColumnRight}>
              <Text style={styles.amountText}>{value ? (value * 1560.04).toFixed(2): 0.00}</Text>
              <Text style={styles.smallText}>{value ? "$" + value : "$0.00"}</Text>
            </View>
          </View>
        </View>

        {/* Swap Icon */}
        <View style={styles.swapIconWrapper}>
        <Image style={{width: 64, height: 64}} source={images.swapIcon} />

        </View>
       
            <CountdownTimer   />
      
        {/* Swap Button */}
        <TouchableOpacity  disabled= {cryptoValue!== 0 && fiatValue !== 0} style={styles.swapButton}>
          <Text style={styles.swapButtonText}>Swap</Text>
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
    paddingTop: 66,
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
  },
  headerText: {
    marginTop: 12,
    fontSize: 16,
    color: '#04080b',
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
  },
  smallText: {
    fontSize: 14,
    color: '#04080b',
  },
  amountText: {
    fontSize: 28,
    margin: 0,
    alignSelf: 'flex-start',
    color: '#868b90',
    fontWeight: '500',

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
    top: 290,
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
    backgroundColor: '#868b90',
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  swapButtonText: {
    fontSize: 16,
    color: '#fff',
  },
});

export default Swap;