import images from '@/assets/images/images';
import React from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Modal from 'react-native-modal';
import { useUtilityStore } from '../store/useUtiltyStore';
const { width, height } = Dimensions.get('window');


const HelpModal: React.FC= () => {
    const setVisibility = useUtilityStore((state) => state.setVisibility)
    const isModalVisible = useUtilityStore((state) => state.visibility)
  return (
    <Modal isVisible={isModalVisible} onBackdropPress={() => setVisibility(false)}>
          <View style={styles.container}>
      <View style={styles.innerContainer}>
        <View style={styles.logoRow}>
          <Image source={images.greenLogo} style={{width: 142, height: 32}} />
         
        </View>

        <View style={styles.section}>
          <View style={styles.welcomeRow}>
            <Text style={styles.welcomeText}>Welcome</Text>
            <View style={styles.iconContainer}>
              <Image  source={images.greenLoveIcon} style={{width: 16, height: 16}}/>
            </View>
          </View>
          <Text style={styles.description}>
            Creating your account involves a few simple steps to ensure security and compliance.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Sign Up & Verification</Text>
          <Text style={styles.description}>
            This confirms your identity and helps protect your account from unauthorized access.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Username</Text>
          <Text style={styles.description}>
            Your unique username allows other Bramp users to easily find and transact with you.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>KYC</Text>
          <Text style={styles.description}>
            This is a standard regulatory requirement that helps us ensure a safe and secure platform for everyone and unlocks all Bramp features.
          </Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={() => setVisibility(false)}>
          <Text style={styles.buttonText}>Got It</Text>
        </TouchableOpacity>
      </View>
    </View>
    </Modal>

  );
};

const styles = StyleSheet.create({
  container: {
    width: width * 0.9,
    backgroundColor: '#F8F8F8', // Light-Background
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderRadius: 24,
    marginTop: height * 0.2
    
    
  },
  innerContainer: {
    flexDirection: 'column',
    gap: 16,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoBox: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#4F46E5', // Primary-Button
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoInner: {
    width: 20,
    height: 16,
    backgroundColor: '#FFFFFF',
  },
  logoText: {
    fontSize: 24,
    color: '#4F46E5',
    fontWeight: '500',
  },
  section: {
    marginBottom: 16,
  },
  welcomeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  welcomeText: {
    fontSize: 20,
    color: '#111827',
    fontWeight: '500',
  },
  iconContainer: {
    width: 20,
    height: 20,
    position: 'relative',
  },
  redCircle: {
    position: 'absolute',
    left: 1,
    top: 3,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#EF4444',
  },
  roseCircle: {
    position: 'absolute',
    left: 1,
    top: 3,
    width: 14,
    height: 16,
    backgroundColor: '#BE123C',
  },
  dot: {
    position: 'absolute',
    left: 14,
    top: 4,
    width: 4,
    height: 6,
    backgroundColor: '#F87171',
    transform: [{ rotate: '30deg' }],
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  description: {
    fontSize: 16,
    fontWeight: '400',
    color: '#111827',
  },
  button: {
    backgroundColor: 'black', // Secondary-Button
    paddingVertical: 12,
    borderRadius: 200,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  buttonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '400',
  },
});

export default HelpModal;
