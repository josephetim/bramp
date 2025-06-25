// MODIFIED COMPONENT - SWAP SCREEN LOGIC

import { executeCryptoSwap, fetchSwapQuote, getIndividualBalances } from '@/app/api/services/walletService';
import images from '@/assets/images/images';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useEffect, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

const Swap = () => {
  const [modalActionType, setModalActionType] = useState(null);
  const [selectedToken, setSelectedToken] = useState({ code: 'BTC', icon: images.bitcoin });
  const [cryptoValue, setCryptoValue] = useState('0.0045');
  const [fiatValue, setFiatValue] = useState('10');
  const [cryptoOnTop, setCryptoOnTop] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(10);
  const [balances, setBalances] = useState(null);
  const [quote, setQuote] = useState(null);
  const [isQuoteExpired, setIsQuoteExpired] = useState(false);

  useFocusEffect(
    useCallback(() => {
      closeModalFlow();
      fetchBalances();
      startCountdown();
    }, [])
  );

  const fetchBalances = async () => {
    try {
      const response = await getIndividualBalances({ types: ['all'] });
      setBalances(response);
      await AsyncStorage.setItem('userBalances', JSON.stringify(response));
    } catch (error) {
      console.error('Failed to fetch balances:', error);
    }
  };

  const startCountdown = () => {
    setSecondsLeft(10);
    setIsQuoteExpired(false);
  };

  useEffect(() => {
    if (secondsLeft <= 0) {
      setIsQuoteExpired(true);
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const handleDropdown = () => setModalActionType('swap');
  const closeModalFlow = () => setModalActionType(null);
  const handleSelectedCrypto = (token) => setSelectedToken(token);
  const handleValueSwap = () => setCryptoOnTop((prev) => !prev);

  const handleQuote = async () => {
    try {
      const response = await fetchSwapQuote({
        fromCurrency: selectedToken.code,
        toCurrency: 'NGNB',
        amount: parseFloat(cryptoValue),
        swapType: 'offramp',
      });
      setQuote(response.data);
      startCountdown();
    } catch (error) {
      console.error('Failed to fetch quote:', error);
    }
  };

  const handleSwap = async () => {
    try {
      const twoFactorCode = await AsyncStorage.getItem('2faCode');
      const response = await executeCryptoSwap({
        fromCurrency: selectedToken.code,
        toCurrency: 'NGNB',
        amount: parseFloat(cryptoValue),
        swapType: 'offramp',
        twoFactorCode,
      });
      alert('Swap successful');
      fetchBalances();
    } catch (error) {
      console.error('Swap failed:', error);
    }
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      {/* Token Dropdown */}
      <TouchableOpacity onPress={handleDropdown}><Text>Select Token</Text></TouchableOpacity>

      {/* Balances */}
      <Text>Your BTC Balance: {balances?.btcBalance || '0.00000'} BTC</Text>
      <Text>Your NGNB Balance: {balances?.ngnbBalance || '0.00'} NGNB</Text>

      {/* Value Inputs */}
      {cryptoOnTop ? (
        <TextInput
          value={cryptoValue}
          onChangeText={setCryptoValue}
          keyboardType="numeric"
        />
      ) : (
        <TextInput
          value={fiatValue}
          onChangeText={setFiatValue}
          keyboardType="numeric"
        />
      )}

      {/* Quote Info */}
      {quote && (
        <Text>Exchange Rate: {quote.exchangeRate}</Text>
      )}
      <Text>
        Quote expires in: {secondsLeft}s
      </Text>

      {/* Button */}
      <TouchableOpacity onPress={isQuoteExpired ? handleQuote : handleSwap}>
        <Text>{isQuoteExpired ? 'Refresh Quote' : 'Swap'}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Swap;
