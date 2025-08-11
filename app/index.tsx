import images from '@/assets/images/images';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ImageBackground, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import PinEntry from './screens/(auth)/PinEntry';

const App = () => {
  const [isUserOnboarded, setIsUserOnboarded] = useState(false)
  const [isNumberSaved, setIsNumberSaved] = useState(false)
  const [phoneNumber, setPhoneNumber] = useState<string | null>(null);

  useEffect(() => {
    const fetchPhone = async () => {
      const number = await AsyncStorage.getItem("phoneNumber");
      const onboardedStatus = await AsyncStorage.getItem("isUserOnboarded");

      setIsUserOnboarded(onboardedStatus === 'true');

      if (number && number.length > 11) {
        setPhoneNumber(number);
        setIsNumberSaved(true);
      } else {
        setPhoneNumber(null);
        setIsNumberSaved(false);
      }

      console.log("Phone Number:", number);
      console.log("Onboarded Status:", onboardedStatus);
      console.log("Number Saved?:", isNumberSaved);
    };

    fetchPhone();
  }, []);

  if (phoneNumber && phoneNumber.length > 5) {
    return <PinEntry />;
  }

  return (
    <ImageBackground
      source={images.splashIcon}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push('/screens/OnboardingI')}
        >
          <Text style={styles.primaryText}>Get Started</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.push('/screens/(auth)/NewLogin')}
        >
          <Text style={styles.secondaryText}>Already have an account?</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};



const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor:"white",
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 40
  },
  container: {
    width: '90%',
    marginTop: '95%',
    gap: 24,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  primaryButton: {
    width: '100%',
    height: 48, // h-12
    padding: 12,
    backgroundColor: '#007337',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  primaryText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 20,
    fontFamily: 'Geist', // only works if custom font is loaded
  },
  secondaryButton: {
    width: '100%',
    height: 48,
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  secondaryText: {
    color: '#04080b',
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 20,
    fontFamily: 'Geist',
  },
});

export default App;
