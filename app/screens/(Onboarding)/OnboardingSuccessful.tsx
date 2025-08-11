import { useAuthStore } from '@/app/store/useAuthStore';
import images from '@/assets/images/images';
import { router } from 'expo-router';
import React from 'react';
import {
  Dimensions,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import ConfettiCannon from 'react-native-confetti-cannon';

const { width: screenWidth } = Dimensions.get('window');

const OnboardingSuccessful = () => {
  const setIsUserOnboarded = useAuthStore((state) => state.setIsUserOnboarded);

  return (
    <SafeAreaView style={styles.safeArea}>
        <ConfettiCannon
          count={350}
          origin={{ x: screenWidth / 2, y: 0 }}
          autoStart
          fadeOut
          fallSpeed={2000}
        />
      <ScrollView contentContainerStyle={styles.wrapper}>
        {/* Header Logo */}
        <View style={styles.logoWrapper}>
          <Image 
            style={styles.brandLogo}
            source={images.logoGText}
            resizeMode="contain"

          />
        </View>

        {/* Shapes Container */}
        <View style={styles.shapesContainer}>
            <Image 
            style={styles.shape}
                source={images.successful}
                resizeMode='contain'
            />
        </View>

        {/* Message Section */}
        <View style={styles.textSection}>
          <View style={styles.textGroup}>
            <Text style={styles.header}>You’re all set</Text>
            <Text style={styles.subText}>
              Your Bramp account is ready. You can now buy crypto, trade gift cards, and manage your wallet securely.
            </Text>
          </View>

          {/* Button */}
          <TouchableOpacity style={styles.button}
          onPress={() => {
            setIsUserOnboarded(true)
            router.push("/screens/(user)/(tabs)/wallet");

          }}
          >
            <Text style={styles.buttonText}>Start Trading</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  wrapper: {
    paddingTop: 44,
    width: 345,
    height: 599,
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    overflow: 'hidden',
    alignSelf: 'center',
  },
  logoWrapper: {
    width: '100%',
    alignItems :'center',
  },
  brandLogo: {
   width: 125
  },
  logoBox: {
    width: 28.21,
    height: 28.21,
    padding: 3.32,
    backgroundColor: '#007337',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  logoInner: {
    width: 22.04,
    height: 17.74,
    backgroundColor: '#fff',
    borderWidth: 0.44,
    borderColor: '#fff',
  },
  logoText: {
    color: '#00aa55',
    fontSize: 28.21,
    fontWeight: '600',
    letterSpacing: 1,
    fontFamily: 'System', // Replace with 'Geist' if using custom fonts
  },
  shapesContainer: {
    
    alignItems: "center"
  },
  shape: {
    width: 444.62,
    height: 223.81,
  },
  textSection: {
    width: '100%',
    alignItems: 'center',
    gap: 48,
  },
  textGroup: {
    width: '100%',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
  },
  header: {
    color: '#04080b',
    fontSize: 24,
    fontWeight: '600',
    fontFamily: 'System',
    lineHeight: 33.6,
    textAlign: 'center',
  },
  subText: {
    color: '#04080b',
    fontSize: 16,
    fontWeight: '400',
    fontFamily: 'System',
    lineHeight: 20,
    textAlign: 'center',
  },
  button: {
    width: '90%',
    height: 48,
    padding: 12,
    backgroundColor: '#007337',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '400',
    fontFamily: 'System',
  },
});

export default OnboardingSuccessful;
