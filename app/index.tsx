import React from 'react';
import { ImageBackground, StyleSheet, View, Text, TouchableOpacity, StatusBar } from 'react-native';
import { router } from 'expo-router';
import images from '@/assets/images/images';

const App = () => {
  return (

    <ImageBackground
      source={images.splashIcon} // Make sure the image is in your project
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content" 
      />
      <View style={styles.container}>
      <TouchableOpacity 
        style={styles.primaryButton}
        onPress={() => router.push('/screens/OnboardingI')}
      
      >
        <Text style={styles.primaryText}>Get Started</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.secondaryButton}
        onPress={() => router.push('/(auth)/SignUp')}
        
        >
        <Text style={styles.secondaryText}>Login</Text>
      </TouchableOpacity>
    </View>
    </ImageBackground>
    
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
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
    borderRadius: 8,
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
    borderRadius: 8,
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
