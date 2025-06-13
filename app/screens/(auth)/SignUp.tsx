import { signup } from '@/app/api/services/authService';
import { dummyApiCall } from '@/app/api/services/dummyApiCall';

import { GoBack } from '@/app/components/Icons';
import LoadingButton from '@/app/components/PrimaryButton';
import { useAlert } from '@/app/context/AlertContext';
import images from '@/assets/images/images';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import CountryPicker, { Country } from 'react-native-country-picker-modal';

const { width: screenWidth } = Dimensions.get('window');





export default function ResponsiveForm() {
  // Form fields
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  

  const { showAlert } = useAlert();
  


  // Country picker states
  const [countryCode, setCountryCode] = useState('NG');
  const [country, setCountry] = useState<Country | null>(null);
  const [withFlag, setWithFlag] = useState(true);
  const [withCallingCode, setWithCallingCode] = useState(true);
  const [visible, setVisible] = useState(false);

  const emailRegex = /^[\w.-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function isValidEmail(email: string): boolean {
  return emailRegex.test(email);
}
  // Check if create account button should be enabled
  const isCreateButtonEnabled = 
    firstName !== "" &&
    lastName !== "" &&
    isValidEmail(email) &&
    phoneNumber !== "" ;

  const onSelect = (country: Country) => {
    setCountryCode(country.cca2);
    setCountry(country);
  }

  // Handle account creation
  // const handleCreateAccount = () => {
  //   if (isCreateButtonEnabled) {
  //     router.push("/screens/(auth)/PhoneVerification");
  //   } else {
  //     Alert.alert("Error", "Please complete all required fields and ensure password meets all requirements.");
  //   }
  // };



  const [loading, setLoading] = useState(false);


//DUMMY API FUNCTION
  async function handleBasicApiCall() {
    const response = await dummyApiCall(
      setLoading,
      showAlert,
      {
        delay: 3000,
        successMessage: 'Signup successful! Please verify your phone number.',
        successTitle: 'Success',
        errorTitle: 'Signup Failed',
        errorMessage: 'There was a problem processing your request',
        onSuccess: () => {
          router.push({
            pathname: "/screens/(auth)/PhoneVerification",
            params: {
              phone: `+${country?.callingCode[0] + phoneNumber}`,
              email: email,
            },
          });
        }
      }
    );
    
    if (response.success) {
      console.log('API call succeeded:', response.data);
    }
  }
  
  //LIVE API FUNCTION
  const handleSignup = async () => {
    // Basic validation
    if (!email || !firstName || !lastName || !password || !confirmPassword || !phoneNumber) {
      showAlert('error', 'Please fill in all fields');
      return;
    }
    
    if (password !== confirmPassword) {
      showAlert('error', 'Passwords do not match');
      return;
    }

    const dataToSend = {
      email,
      firstname: firstName,
      lastname: lastName,
      password,
      repassword: confirmPassword,
      phonenumber: `+${country?.callingCode[0] + phoneNumber}`
    };
    console.log(dataToSend)

   
    try {
      setLoading(true);
   
      await signup(dataToSend);
      
      // Show success alert before navigation
      showAlert(
        'success', 
        'Signup successful! Please verify your phone number.',
        'Success',
        3000 // 3 seconds timeout
      );
      
      // Short delay to ensure the alert is visible before navigation
      setTimeout(() => {
        router.push({
          pathname: "/screens/(auth)/PhoneVerification",
          params: {
            phone: `+${country?.callingCode[0] + phoneNumber}`,
            email: email,
          },
        });
      }, 500); // Wait 500ms to ensure alert is shown before navigating
      
    } catch (error: any) {
      // Show error alert instead of Alert.alert
      showAlert('error', error.message || 'An unexpected error occurred', 'Signup Failed');
    } finally {
      setLoading(false);
    }

    

  };
  

  // Helper function to get criteria text style based on validation state


  // Helper function to get the strength bar style
  
  useEffect(() => {
    setCountry({
      cca2: 'NG',
      callingCode: ['234'],
      currency: ['NGN'],
      flag: '🇳🇬',
      name: 'Nigeria',
      region: 'Africa',
      subregion: 'Western Africa',
      translation: {},
    } as Country);
  }, []);

  return (
    <View style={{paddingTop: 55, backgroundColor: "white"}}>
      <View style={styles.header}>
        <GoBack />
        <View style={styles.progressBarsContainer}>
          <View style={[styles.progressBar, styles.progressBarActive]} />
          <View style={styles.progressBar} />
          <View style={styles.progressBar} />
          <View style={styles.progressBar} />
          <View style={styles.progressBar} />
        </View>
        <View >
          <Image 
            style={styles.progressIcons}
            source={images.questionMarkRound}
          />
        </View>
      </View>
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">

      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content" 
      />

      <View style={styles.titleContainer}>
        <Text style={styles.title}>Let's get you started</Text>
        <Text style={styles.subtitle}>
          Create your account and start trading crypto and gift card in minutes
        </Text>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>First Name</Text>
        <TextInput
          placeholder="Enter your first name"
          placeholderTextColor="#cfd1d3"
          style={styles.input}
          value={firstName}
          onChangeText={setFirstName}
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Last Name</Text>
        <TextInput
          placeholder="Enter your last name"
          placeholderTextColor="#cfd1d3"
          style={styles.input}
          value={lastName}
          onChangeText={setLastName}
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Email Address</Text>
        <TextInput
          placeholder="Enter your email address"
          placeholderTextColor="#cfd1d3"
          keyboardType="email-address"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />
      </View>

      <View style={styles.phoneRow}>
        <View style={styles.phoneCodeContainer}>
          <Text style={styles.label}>Phone No</Text>
          <TouchableOpacity
            style={styles.phoneCodeBox}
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
            placeholder=""
            style={styles.input}
            keyboardType="phone-pad"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
          />
        </View>
      </View>

    

      <Text style={styles.agreementText}>
        By signing up, I agree to Bramp's{' '}
        <Text style={styles.linkText}>Terms of Use</Text> and{' '}
        <Text style={styles.linkText}>Privacy Policy</Text>
      </Text>

      <View style={styles.buttonContainer}>
        {/* <TouchableOpacity 
          style={[
            styles.button, 
            isCreateButtonEnabled && !loading ? styles.primaryEnabled : styles.primaryDisabled
          ]} 
          onPress={handleSignup}
        disabled={!(isCreateButtonEnabled && !loading) }
        >
          <Text style={(isCreateButtonEnabled ) ? styles.primaryEnabledText : styles.primaryDisabledText}>
            {loading ? <Spinner/> : "Create Account"}
          </Text>
        </TouchableOpacity> */}
        <LoadingButton 
          title="Create Account"
          loading={loading}
          isEnabled={isCreateButtonEnabled}
          onPress={handleBasicApiCall}
        
        />

        
        {/* Secondary Text Button */}
        <TouchableOpacity style={[styles.button, styles.secondaryTextButton]}>
          <View style={styles.secondaryTextContent}>
            <Text style={styles.secondaryTextLight}>Already have an account?</Text>
            <Text style={styles.secondaryTextNormal}> </Text>
            <Text style={styles.secondaryTextLink}>Login</Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  // Original styles
  container: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  circle: {
    width: 40,
    height: 40,
    borderRadius: 20,

    justifyContent: 'center',
    alignItems: 'center',
  },
  progressIcons: {
    width: 20,
    height: 20,
  },
  progressBarsContainer: {
    flexDirection: 'row',
    flex: 1,
    marginHorizontal: 12,
  },
  progressBar: {
    height: 4,
    flex: 1,
    backgroundColor: '#F2F4F7',
    marginHorizontal: 2,
    borderRadius: 2,
  },
  progressBarActive: {
    backgroundColor: '#00AA55',  },
  titleContainer: {
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
    color: '#222222',
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    lineHeight: 24,
  },
  formGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
    color: '#222222',
  },
  input: {
    height: 56,
    borderWidth: 1,
    borderColor: '#868B90',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#222222',

  },
  phoneRow: {
    flexDirection: 'row',
    marginBottom: 24,
    justifyContent: 'space-between',
  },
  phoneCodeContainer: {
    width: '35%',
  },
  phoneCodeBox: {
    height: 56,
    borderWidth: 1,
    borderColor: '#868B90',
    borderRadius: 8,
    paddingHorizontal: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FBFDFC',
  },
  phoneCodeText: {
    fontSize: 16,
    color: '#222222',
  },
  phoneInputContainer: {
    width: '60%',
    marginTop: 25
  },
  agreementText: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 15,
    textAlign: 'center',
  },
  linkText: {
    color: '#00AA55',
    fontWeight: '500',
  },
  buttonContainer: {
    marginTop: 8,
  },
  button: {
    borderRadius: 8,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  primaryEnabled: {
    backgroundColor: '#00AA55',
  },
  primaryDisabled: {
    backgroundColor: '#868B90',
  },
  primaryEnabledText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  primaryDisabledText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryTextLink: {
    color: '#00AA55',
    fontSize: 14,
    fontWeight: '500',
  },
  secondaryTextButton: {
    backgroundColor: 'transparent',
  },
  secondaryTextContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  secondaryTextLight: {
    color: '#666666',
    fontSize: 14,
  },
  secondaryTextNormal: {
    color: '#222222',
    fontSize: 14,
  },
});