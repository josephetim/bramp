import { dummyApiCall } from '@/app/api/services/dummyApiCall';
import LoadingButton from '@/app/components/PrimaryButton';
import { useAlert } from '@/app/context/AlertContext';
import images from '@/assets/images/images';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import CountryPicker, { Country } from 'react-native-country-picker-modal';

const Login = () => {
  const { showAlert } = useAlert();
  
  // State management
  const [pin, setPin] = useState('');
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPin, setShowPin] = useState(false);
  const [errors, setErrors] = useState<{phoneNumber?: string; pin?: string}>({});

  // Country picker states
  const [countryCode, setCountryCode] = useState('NG');
  const [country, setCountry] = useState<Country | null>(null);
  const [withFlag, setWithFlag] = useState(true);
  const [withCallingCode, setWithCallingCode] = useState(true);
  const [phoneNumber, setPhoneNumber] = useState('');

  const onSelect = (country: Country) => {
    setCountryCode(country.cca2);
    setCountry(country);
  };

  // Phone number validation (Nigerian format)
  const phoneRegex = /^(\+234|234|0)?[789][01]\d{8}$/;
  
  // Form validation
  const validateForm = () => {
    const newErrors: {phoneNumber?: string; pin?: string} = {};
    
    // Phone number validation
    if (!phoneNumber) {
      newErrors.phoneNumber = 'Phone Number is required';
    } else if (!phoneRegex.test(phoneNumber.replace(/\s+/g, ''))) {
      newErrors.phoneNumber = 'Please enter a valid phone number';
    }

    // PIN validation
    if (!pin) {
      newErrors.pin = 'Security PIN is required';
    } else if (pin.length < 4) {
      newErrors.pin = 'PIN must be at least 4 digits';
    } else if (!/^\d+$/.test(pin)) {
      newErrors.pin = 'PIN must contain only numbers';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Clear error when user starts typing
  const handlePhoneNumberChange = (text: string) => {
    setPhoneNumber(text);
    if (errors.phoneNumber) {
      setErrors(prev => ({ ...prev, phoneNumber: undefined }));
    }
  };

  const handlePinChange = (text: string) => {
    // Only allow numeric input
    const numericText = text.replace(/[^0-9]/g, '');
    setPin(numericText);
    if (errors.pin) {
      setErrors(prev => ({ ...prev, pin: undefined }));
    }
  };

  // Handle login
  const handleLogin = async () => {
    if (!validateForm()) {
      return;
    }

    const response = await dummyApiCall(
      setLoading,
      showAlert,
      {
        delay: 2000,
        failureRate: 0.15, // 15% chance of failure
        successMessage: `Welcome back!`,
        errorMessage: 'Invalid phone number or PIN. Please try again.',
        successTitle: 'Login Successful',
        errorTitle: 'Login Failed',
        onSuccess: () => {
          router.push("/screens/(auth)/PinEntry");
        },
        onError: (error) => {
          // Clear PIN on login failure for security
          setPin('');
          console.error('Login failed:', error.message);
        }
      }
    );
  };

  // Handle forgot PIN
  const handleForgotPin = async () => {
    if (!phoneNumber) {
      showAlert('error', 'Please enter your Phone Number first', 'Phone Number Required');
      return;
    }

    await dummyApiCall(
      setLoading,
      showAlert,
      {
        delay: 1500,
        failureRate: 0.05,
        successMessage: 'PIN reset instructions sent to your phone',
        errorMessage: 'Failed to send reset instructions. Please try again.',
        successTitle: 'Reset Instructions Sent',
        errorTitle: 'Reset Failed'
      }
    );
  };

  // Navigate to signup
  const handleSignupNavigation = () => {
    router.push('/screens/(auth)/Signup');
  };

  // Toggle PIN visibility
  const togglePinVisibility = () => {
    setShowPin(!showPin);
  };

  // Check if form is valid for button state
  const isFormValid = phoneRegex.test(phoneNumber.replace(/\s+/g, '')) &&
                    /^\d{4,6}$/.test(pin); 

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Log into your account</Text>
          <Text style={styles.subtitle}>
            Log in with your phone number to start trading
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          {/* Phone Number Field */}
          <View style={styles.inputGroup}>
            <View style={styles.phoneRow}>
              <View style={styles.phoneCodeContainer}>
                <Text style={styles.label}>Phone Number</Text>
                <TouchableOpacity
                  style={[
                    styles.phoneCodeBox,
                    errors.phoneNumber && styles.inputError
                  ]}
                  onPress={() => setVisible(true)}
                >
                  <CountryPicker
                    {...{
                      countryCode,
                      withFilter: true,
                      withFlag,
                      withCallingCode,
                      withEmoji: true,
                      withModal: true,
                      onSelect,
                      visible,
                      onClose: () => setVisible(false),
                    }}
                  />
                  {country && (
                    <Text style={styles.phoneCodeText}>+{country.callingCode[0]}</Text>
                  )}
                  <Image style={styles.progressIcons} source={images.caretDown} />
                </TouchableOpacity>
              </View>

              <View style={styles.phoneInputContainer}>
                <TextInput
                  placeholder="Enter phone number"
                  placeholderTextColor="#999"
                  style={[
                    styles.input,
                    errors.phoneNumber && styles.inputError
                  ]}
                  keyboardType="phone-pad"
                  value={phoneNumber}
                  onChangeText={handlePhoneNumberChange}
                  editable={!loading}
                  returnKeyType="next"
                />
              </View>
            </View>
            {errors.phoneNumber && (
              <Text style={styles.errorText}>{errors.phoneNumber}</Text>
            )}
          </View>

          {/* PIN Field */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Security Pin</Text>
            <View style={[
              styles.passwordContainer,
              errors.pin && styles.inputError
            ]}>
              <TextInput
                style={styles.passwordInput}
                placeholder="Enter your security pin"
                placeholderTextColor="#999"
                value={pin}
                onChangeText={handlePinChange}
                secureTextEntry={!showPin}
                editable={!loading}
                returnKeyType="done"
                keyboardType='numeric'
                maxLength={6} // Limit PIN length
                onSubmitEditing={handleLogin}
              />

              <TouchableOpacity
                onPress={togglePinVisibility}
                style={styles.eyeButton}
                disabled={loading}
              >
                <Image
                  source={showPin ? images.showPassword : images.hide}
                  style={styles.eyeIcon}
                />
              </TouchableOpacity>
            </View>
            {errors.pin && (
              <Text style={styles.errorText}>{errors.pin}</Text>
            )}
            
            <TouchableOpacity
              onPress={handleForgotPin}
              disabled={loading}
              style={styles.forgotPasswordButton}
            >
              <Text style={styles.forgotPassword}>Forgot Pin?</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.buttonGroup}>
          <LoadingButton 
            title='Log In'
            onPress={handleLogin}
            loading={loading}
            isEnabled={isFormValid}
          /> 

          <TouchableOpacity
            style={styles.signupButton}
            onPress={handleSignupNavigation}
            disabled={loading}
          >
            <Text style={[
              styles.signupText,
              loading && styles.signupTextDisabled
            ]}>
              Don't have an account? <Text style={styles.signupTextBold}>Sign Up</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 40,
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
    color: '#666',
    fontSize: 16,
    fontWeight: '300',
    lineHeight: 22,
  },
  form: {
    marginBottom: 32,
  },
  inputGroup: {
    marginBottom: 20,
  },
  progressIcons: {
    width: 20,
    height: 20,
  },
  label: {
    color: '#04080b',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  input: {
    width: '100%',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 8,
    borderColor: '#e1e5e9',
    borderWidth: 1,
    fontSize: 16,
    color: '#04080b',
  },
  inputError: {
    borderColor: '#dc3545',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    borderRadius: 8,
    borderColor: '#e1e5e9',
    borderWidth: 1,
    minHeight: 52,
  },
  passwordInput: {
    flex: 1,
    fontSize: 16,
    color: '#04080b',
    paddingVertical: 16,
  },
  eyeButton: {
    padding: 4,
  },
  eyeIcon: {
    width: 20,
    height: 20,
    tintColor: '#666',
  },
  errorText: {
    color: '#dc3545',
    fontSize: 12,
    marginTop: 4,
    fontWeight: '400',
  },
  forgotPasswordButton: {
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  forgotPassword: {
    color: '#007337',
    fontSize: 14,
    fontWeight: '400',
  },
  buttonGroup: {
    marginTop: 'auto',
  },
  loginButton: {
    height: 52,
    backgroundColor: '#007337',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#007337',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  loginButtonDisabled: {
    backgroundColor: '#ccc',
    shadowOpacity: 0,
    elevation: 0,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  signupButton: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 12,
  },
  signupText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '400',
    textAlign: 'center',
  },
  signupTextBold: {
    color: '#007337',
    fontWeight: '600',
  },
  signupTextDisabled: {
    opacity: 0.5,
  },

  phoneRow: {
    flexDirection: 'row',
    marginBottom: 8,
    justifyContent: 'space-between',
  },
  phoneCodeContainer: {
    width: '35%',
  },
  phoneCodeBox: {
    height: 52,
    borderWidth: 1,
    borderColor: '#e1e5e9',
    borderRadius: 8,
    paddingHorizontal: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
  },
  phoneCodeText: {
    fontSize: 16,
    color: '#04080b',
  },
  phoneInputContainer: {
    width: '60%',
    marginTop: 25
  },
});