import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import StyledInput from './TextInputField';

const WalletTransfer = () => {
  const [walletAddress, setWalletAddress] = useState('');
  const [network, setNetwork] = useState('');
  const [amount, setAmount] = useState('');

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerRow}>
        <View style={styles.backButton}>
          <View style={styles.arrow}></View>
        </View>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.body}>
        <Text style={styles.heading}>Transfer to a wallet address</Text>

        {/* Balance Info */}
        <View style={styles.section}>
          <Text style={styles.label}>Bitcoin Balance</Text>
          <View style={styles.balanceRow}>
            <View style={styles.assetInfo}>
              <View style={styles.assetIcon} />
              <View style={styles.assetLabel}>
                <Text style={styles.assetName}>Bitcoin</Text>
                <Text style={styles.assetSymbol}>BTC</Text>
              </View>
            </View>
            <View style={styles.assetAmount}>
              <Text style={styles.assetValue}>0.0000345 BTC</Text>
              <Text style={styles.assetConverted}>3,234</Text>
            </View>
          </View>
        </View>

        {/* Wallet Address */}
        <View style={styles.section}>
          <Text style={styles.label}>Wallet Address</Text>
          <View style={styles.inputBox}>
           
            <StyledInput 
              placeholder="Paste here"
              value={walletAddress}
              onChangeText={setWalletAddress}
              placeholderTextColor="#868b90"
            />
          </View>
        </View>

        {/* Network */}
        <View style={styles.section}>
          <Text style={styles.label}>Network</Text>
          <View style={styles.inputBox}>
            <TextInput
              placeholder="Select a network"
              value={network}
              onChangeText={setNetwork}
              style={styles.input}
              placeholderTextColor="#868b90"
            />
          </View>
        </View>

        {/* Amount */}
        <View style={styles.section}>
          <Text style={styles.label}>Send</Text>
          <Text style={styles.subLabel}>Amount</Text>
          <View style={styles.inputBox}>
            <TextInput
              placeholder="Enter amount in BTC"
              value={amount}
              onChangeText={setAmount}
              style={styles.input}
              placeholderTextColor="#868b90"
            />
          </View>
        </View>

        {/* Minimum Amount */}
        <View style={styles.rowBetween}>
          <Text style={styles.subLabel}>Minimum Amount</Text>
          <Text style={styles.subLabel}>5</Text>
        </View>

        {/* Gas fee and Final receive */}
        <View style={styles.gasBox}>
          <View style={styles.rowBetween}>
            <Text style={styles.subLabel}>Gas Fee:</Text>
            <Text style={styles.subLabelBold}>-- BTC</Text>
          </View>
          <View style={styles.rowBetween}>
            <Text style={styles.subLabel}>The receiver will get:</Text>
            <Text style={styles.subLabelBold}>-- BTC</Text>
          </View>
        </View>

        {/* Continue Button */}
        <TouchableOpacity disabled style={styles.buttonDisabled}>
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp('5%'),
    paddingTop: hp('8%'),
  },
  backButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrow: {
    width: 6,
    height: 10,
    backgroundColor: '#000',
  },
  body: {
    paddingHorizontal: wp('5%'),
    gap: hp('3%'),
  },
  heading: {
    fontSize: 20,
    fontWeight: '500',
    color: '#04080b',
  },
  section: {
    gap: 10,
  },
  label: {
    fontSize: 14,
    color: '#868b90',
  },
  subLabel: {
    fontSize: 14,
    color: '#04080b',
    fontWeight: '300',
  },
  subLabelBold: {
    fontSize: 14,
    color: '#04080b',
    fontWeight: '500',
  },
  inputBox: {
    borderWidth: 0.5,
    borderColor: '#868b90',
    borderRadius: 10,
    padding: 10,
    backgroundColor: '#fff',
  },
  input: {
    fontSize: 16,
    color: '#04080b',
  },
  balanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  assetInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  assetIcon: {
    width: 40,
    height: 40,
    backgroundColor: '#f59e0b',
    borderRadius: 20,
  },
  assetLabel: {
    gap: 2,
  },
  assetName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#04080b',
  },
  assetSymbol: {
    fontSize: 14,
    fontWeight: '300',
    color: '#04080b',
  },
  assetAmount: {
    alignItems: 'flex-end',
  },
  assetValue: {
    fontSize: 16,
    fontWeight: '500',
    color: '#04080b',
  },
  assetConverted: {
    fontSize: 14,
    fontWeight: '400',
    color: '#04080b',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: hp('1%'),
  },
  gasBox: {
    padding: 16,
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    borderColor: '#0070f3',
    borderWidth: 0.3,
    gap: 10,
  },
  buttonDisabled: {
    height: 48,
    backgroundColor: '#b0b0b0',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: hp('3%'),
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default WalletTransfer;
