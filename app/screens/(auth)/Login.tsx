import images from '@/assets/images/images';
import { router } from 'expo-router';
import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
  Platform,
  KeyboardAvoidingView,
  Image,
} from 'react-native';

const { width } = Dimensions.get('window');

const Login = () => {
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
        {/* Title & Subtitle */}
        <View style={styles.header}>
          <Text style={styles.title}>Log into your account</Text>
          <Text style={styles.subtitle}>
            Log in with your email address to start trading
          </Text>
        </View>

        {/* Form Fields */}
        <View style={styles.form}>
          {/* Email Field */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email Address</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* Password Field */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.passwordInput}
                placeholder="Enter your password"
                secureTextEntry
              />
              {/* Icon placeholder */}
              <Image source={images.hide} style={styles.eyeIconPlaceholder} />
            </View>
            <TouchableOpacity >
                <Text style={styles.forgotPassword}>Forgot Password?</Text></TouchableOpacity>
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.buttonGroup}>
          <TouchableOpacity style={styles.loginButton}
          onPress={() => router.push("/screens/(auth)/PinEntry")}
          >
            <Text style={styles.loginButtonText}>Log In</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.signupButton}>
            <Text style={styles.signupText}>Don't have an account? Sign Up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Login;

const styles = StyleSheet.create({
    container: {
      flexGrow: 1,
      paddingHorizontal: 20,
      paddingVertical: 39,
      backgroundColor: '#f9f9f9',
    },
    header: {
      marginBottom: 32,
    },
    title: {
      color: '#04080b',
      fontSize: 24,
      fontWeight: '600',
      lineHeight: 33.6,
      marginBottom: 8,
    },
    subtitle: {
      color: '#04080b',
      fontSize: 16,
      fontWeight: '300',
      lineHeight: 20,
    },
    form: {
      marginBottom: 32,
    },
    inputGroup: {
      marginBottom: 24,
    },
    label: {
      color: '#04080b',
      fontSize: 14,
      fontWeight: '400',
      marginBottom: 8,
    },
    input: {
      width: '100%',
      backgroundColor: '#fff',
      paddingHorizontal: 12,
      paddingVertical: 16,
      borderRadius: 8,
      borderColor: '#868b90',
      borderWidth: 0.5,
    },
    passwordContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#fff',
      paddingHorizontal: 12,
      borderRadius: 8,
      height:51,
      borderColor: '#868b90',
      borderWidth: 0.5,
      justifyContent: 'space-between',
    },
    passwordInput: {
      flex: 1,
    },
    eyeIconPlaceholder: {
      width: 16,
      height: 16,
    
      opacity: 0.8,
      marginLeft: 8,
    },
    forgotPassword: {
      color: '#007337',
      fontSize: 14,
      fontWeight: '300',
      marginTop: 4,
    },
    buttonGroup: {
    },
    loginButton: {
      height: 48,
      backgroundColor: '#007337',
      borderRadius: 8,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 12,
    },
    loginButtonText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '400',
    },
    signupButton: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 12,
    },
    signupText: {
      color: '#04080b',
      fontSize: 16,
      fontWeight: '400',
    },
  });
  