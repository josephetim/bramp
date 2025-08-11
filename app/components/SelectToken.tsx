import images from '@/assets/images/images';
import React, { useState } from 'react';
import {
  Dimensions,
  Image,
  KeyboardAvoidingView, Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import Modal from 'react-native-modal';
import StyledInput from './TextInputField';


const cryptoTokens = [
  { code: 'BTC', name: 'Bitcoin', color: '#f7931a', icon: images.bitcoin },
  { code: 'ETH', name: 'Ethereum', color: '#627eea', icon: images.ethereum, },
  { code: 'SOL', name: 'Solana', color: '#232323', icon: images.solana },
  { code: 'USDT', name: 'USD Tether', color: '#26a17b', icon: images.usdt },
  { code: 'USDC', name: 'USD Coin', color: '#2775ca', icon: images.usdc},
  { code: 'TRC', name: 'Tron', color: '#ffffff', icon: images.tron},
  { code: 'AVAX', name: 'Avalanche', color: '#2775ca', icon: images.avalanche},
  { code: 'MATIC', name: 'Polygon', color: '#ffffff', icon: images.polygon},
  { code: 'BNB', name: 'BNB', color: '#2775ca', icon: images.bnb},

];

const fiatTokens = [
  { code: 'NGNB', name: 'Naira', color: '#008751', icon: images.naira }

];

interface selectTokenProps {
  isVisible: boolean;
  toggleModalOff: () => void;
  onPress: (tokenName: object, type: string, selected: string) => void;
  type: string

}

const SelectToken: React.FC<selectTokenProps> = ({ isVisible, toggleModalOff, onPress, type }) => {
  const [selectedTab, setSelectedTab] = useState<'crypto' | 'fiat'>('crypto');
  const [searchQuery, setSearchQuery] = useState('');



  const displayedTokens = (selectedTab === 'crypto' ? cryptoTokens : fiatTokens).filter(token =>
    token.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    token.code.toLowerCase().includes(searchQuery.toLowerCase())
  );
  return (
    <Modal isVisible={isVisible} onBackdropPress={toggleModalOff} avoidKeyboard={true}>
       <KeyboardAvoidingView
    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    style={{ flex: 1, justifyContent: 'flex-end' }}
  >
    <View style={styles.container}>
    <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps='never'>
          <View style={styles.header}>
            <Text style={styles.title}>Select Token</Text>
            <TouchableOpacity onPress={toggleModalOff} style={styles.circleOutline}>
              <Image style={{ width: 24, height: 24 }} source={images.closeIcon} />
            </TouchableOpacity>
          </View>

          <View style={styles.switchContainer}>
            <TouchableOpacity
              style={selectedTab === 'crypto' ? styles.switchSelected : styles.switchUnselected}
              onPress={() => setSelectedTab('crypto')}
            >
              <Text style={selectedTab === 'crypto' ? styles.switchSelectedText : styles.switchUnselectedText}>
                Crypto
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={selectedTab === 'fiat' ? styles.switchSelected : styles.switchUnselected}
              onPress={() => setSelectedTab('fiat')}
            >
              <Text style={selectedTab === 'fiat' ? styles.switchSelectedText : styles.switchUnselectedText}>
                Fiat
              </Text>
            </TouchableOpacity>
          </View>

          <View >
          <StyledInput 
            placeholder='Search by asset name'
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          </View>

          <View style={styles.tokenList}>
            {displayedTokens.map((token) => (
              <TouchableOpacity onPress={() => onPress(token, type, selectedTab)} key={token.code} style={styles.tokenItem}>
                <View style={[styles.tokenIcon, { backgroundColor: token.color }]} >
                  {token.icon && <Image style={{width: 40, height: 40}} source={token.icon } />}
                  </View>
                <View style={styles.tokenTextContainer}>
                  <Text style={styles.tokenCode}>{token.code}</Text>
                  <Text style={styles.tokenName}>{token.name}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
    </View>
  </KeyboardAvoidingView>

    </Modal>
  );
};

const screenWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
  container: {
    width: screenWidth * 0.9,
    height: 570,
    backgroundColor: 'white',
    padding: 24,
    borderRadius: 30,
    alignSelf: 'center',
    position: 'absolute',
    bottom: 10
  },
  scroll: {
    gap: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: '#04080b',
    fontSize: 18,
    fontWeight: '500',
  },
  circleOutline: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#04080b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  switchContainer: {
    flexDirection: 'row',
    borderRadius: 200,
    height: 41,
    padding: 4,
    borderWidth: 0.5,
    borderColor: '#868b90',
    overflow: 'hidden',
  },
  switchSelected: {
    flex: 1,
    borderRadius: 100,
    
    backgroundColor: '#007337',
   
    justifyContent: 'center',
    alignItems: 'center',
  },
  switchSelectedText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  switchUnselected: {
    flex: 1,
    borderRadius: 100,
    paddingVertical: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  switchUnselectedText: {
    color: '#868b90',
    fontSize: 14,
    fontWeight: '400',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: '#868b90',
  },
  searchText: {
    color: '#868b90',
    fontSize: 16,
  },
  tokenList: {
    gap: 24,
  },
  tokenItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  tokenIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  tokenTextContainer: {
    justifyContent: 'center',
    gap: 2,
  },
  tokenCode: {
    fontSize: 16,
    fontWeight: '500',
    color: '#04080b',
  },
  tokenName: {
    fontSize: 14,
    fontWeight: '300',
    color: '#04080b',
  },
});

export default SelectToken;
