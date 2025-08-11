import CountryPicker from '@/app/components/CountryPicker';
import StyledInput from '@/app/components/TextInputField';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

const { width } = Dimensions.get('window');

const LoginScreen: React.FC = () => {
  const [countryCode, setCountryCode] = useState('+234');
  const [number, setNumber] = useState('')

  const handleCountrySelect = (country) => {
    setCountryCode(country.dial_code)
  }

  const handleLogin = async () => {
    if (!countryCode || !number.trim()) {
      alert("Please select a country and enter your phone number.");
      return;
    }
  
    const fullNumber = `${countryCode}${number.trim()}`;
    await AsyncStorage.setItem("phonenumber", fullNumber);
  
    const storedNumber = await AsyncStorage.getItem("phonenumber");
  
    if (storedNumber === fullNumber) {
      console.log("fullnumber :", fullNumber, "storedNumber:", storedNumber)
      router.push({ pathname: '/screens/PinEntry', params: { phoneNumber: fullNumber } });
    } else {
      alert("Failed to save phone number. Please try again.");
    }
  };
  return (
    <View style={styles.container}>
      <View style={styles.topSection}>
        <Text style={styles.title}>Log into your account</Text>
        <Text style={styles.subtitle}>Log in with your phone number to start trading</Text>

        <View style={styles.inputGroup}>
          {/* <View style={styles.countryCodeBox}>
            <Text style={styles.label}>Phone No</Text>
            <View style={styles.phoneInputWrapper}>
              <View style={styles.flagBar}>
                <View style={[styles.flagStripe, { backgroundColor: 'green' }]} />
                <View style={[styles.flagStripe, { backgroundColor: '#f4f4f5' }]} />
                <View style={[styles.flagStripe, { backgroundColor: 'green' }]} />
              </View>
              <Text style={styles.countryCode}>+234</Text>
            </View>
          </View> */}
          <CountryPicker onSelectCountry={(country) => handleCountrySelect(country)} />
            
          <View style={styles.flexInputBox}>
            <View style={styles.phoneInputWrapper}>
            <StyledInput 
                placeholder="Enter your number"
                keyboardType="phone-pad"
                value={number}
                onChangeText={(text) => setNumber(text.replace(/\s+/g, ''))}
            />

            </View>
          </View>
        </View>
      </View>
      <View style={styles.bottomSection}>
      <TouchableOpacity
        onPress={handleLogin}
        style={[styles.primaryButton, !(countryCode && number) && { backgroundColor: "grey" }]}
        disabled={!(countryCode && number)}
      >
        <Text style={styles.primaryButtonText}>Log In</Text>
      </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/screens/(auth)/SignUp")}>
          <Text style={styles.textButton}>Don't have an account? Sign Up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 30,
    flex: 1,
    justifyContent: 'space-between',
    backgroundColor: '#F8F8F8',
    marginTop: 30
  },

  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#121212',
    marginBottom: 8
  },
  subtitle: {
    fontSize: 16,
    color: '#121212',
    marginBottom: 40
  },
  inputGroup: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'flex-end',
  },
  countryCodeBox: {
    width: width * 0.3,
    gap: 4,
  },
  flexInputBox: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: '#121212',
  },

  flagBar: {
    flexDirection: 'row',
    gap: 2,
  },
  flagStripe: {
    width: 6,
    height: 14,
  },
  countryCode: {
    fontSize: 16,
    color: '#121212',
    fontWeight: '300',
  },
  textInput: {
    flex: 1,
    fontSize: 16,
  },
  bottomSection: {
    gap: 16,
  },
  primaryButton: {
    backgroundColor: 'green',
    paddingVertical: 12,
    borderRadius: 100,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  textButton: {
    textAlign: 'center',
    color: '#121212',
    fontSize: 16,
  },
});

export default LoginScreen;
