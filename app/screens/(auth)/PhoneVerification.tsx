import { resendOTP, verifyOTP } from "@/app/api/services/authService";
import { dummyApiCall } from "@/app/api/services/dummyApiCall";
import HelpModal from "@/app/components/HelpModal";
import { GoBack, Help } from "@/app/components/Icons";
import LoadingButton from "@/app/components/PrimaryButton";
import StyledInput from "@/app/components/TextInputField";
import { useAlert } from "@/app/context/AlertContext";
import images from "@/assets/images/images";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  Image,
  NativeSyntheticEvent,
  TextInput as RNTextInput,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInputKeyPressEventData,
  TouchableOpacity,
  View
} from "react-native";

const PhoneVerification: React.FC = () => {
  const { phone, email } = useLocalSearchParams();
  const [loading, setLoading] = useState<boolean>(false)
  const [code, setCode] = useState<string[]>(['', '', '', '', '', '']);
  const [timer, setTimer] = useState<number>(59);
  const [isTimerActive, setIsTimerActive] = useState<boolean>(true);
  const [isFocused, setIsFocused] = useState(false)
  const inputRefs = useRef<Array<RNTextInput | null>>([]);

  const {showAlert} = useAlert();

  useEffect(() => {
    inputRefs.current = inputRefs.current.slice(0, 6);
    let interval: NodeJS.Timeout | null = null;

    if (isTimerActive) {
      interval = setInterval(() => {
        setTimer((prevTimer) => {
          if (prevTimer <= 1) {
            if (interval) clearInterval(interval);
            setIsTimerActive(false);
            return 0;
          }
          return prevTimer - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerActive]);

  const handleCodeChange = (index: number, value: string) => {
    if (value.length > 1) {
      value = value.charAt(0);
    }

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value !== '' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (
    index: number,
    event: NativeSyntheticEvent<TextInputKeyPressEventData>
  ) => {
    if (event.nativeEvent.key === 'Backspace' && code[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResendCode = () => {
    if (!isTimerActive) {
      setTimer(59);
      setIsTimerActive(true);
      handleResendOtp();
      setCode(['', '', '', '', '', '']);
      showAlert("success", "A new verification code has been sent to your phone.",  "Code Resent")
     
    }
  };

  //DUMMY API FUNCTION
  async function handleBasicApiCall() {
    if (code.join("").length !== 6) {
      showAlert('error', "Please enter the complete 6-digit code");
      return null
    }  if (code.join("") === "000000") {
      router.push("/screens/(auth)/PinEntry")
      
     } else {
      
    const response = await dummyApiCall(
      setLoading,
      showAlert,
      {
        delay: 3000,
        successMessage: 'Verification successful! Your phone number has been verified.',
        successTitle: 'Verification Successful',
        errorTitle: 'Verification Failed',
        errorMessage: 'There was a problem processing your request',
        onSuccess: () => {
          router.push({
             pathname: "/screens/(auth)/ChooseUsername",
          });
        }
      }
    );
     }
    
    if (response.success) {
      console.log('API call succeeded:', response.data);
    }
  }

  

  //LIVE API REQUEST
  const handleVerifyCode = async () => {
    const verificationCode = code.join('');
    
    const dataToSend = {
      phonenumber: phone,
      code: code.join(""),

    }
    if (verificationCode.length === 6) {
      console.log(code.join(""))

      
      try {
        setLoading(true);
        const response = await verifyOTP(dataToSend);
        if (response) {
          try {
            console.log(response)
            await AsyncStorage.setItem('phoneNumber', phone);

            await AsyncStorage.setItem('pendingUserId', response.pendingUserId);
            console.log(response)
            console.log('Phone number saved', phone, "userID", response.pendingUserId);
          } catch (error) {
            console.error('Failed to save phone number:', error);
          }
        }
        // Show success alert before navigation
        showAlert(
          'success', 
          'Verification successful! Your phone number has been verified.',
          'Success',
          3000 // 3 seconds timeout
        );
        
     
        
        // Short delay to ensure the alert is visible before navigation
        setTimeout(() => {
          router.push({
            pathname: "/screens/PinSetup",
          });
        }, 500); // Wait 500ms to ensure alert is shown before navigating
        
      } catch (error: any) {
        // Show error alert instead of Alert.alert
        showAlert('error', error.message || 'An unexpected error occurred', 'Verification Failed');
      } finally {
        setLoading(false);
      }
    
      // Make API call here
    } 
     else {
      showAlert('error', "Please enter the complete 6-digit code");
    }
  };

  const handleResendOtp = async () => {
    try {
      setLoading(true);
      await resendOTP(phone);
      showAlert("success", "A new verification code has been sent to your phone.", "Code Resent");
    } catch (error: any) {
      showAlert('error', error.message || 'An unexpected error occurred', 'Resend Failed');
    } finally {
      setLoading(false);
    }
  }



    
  
    const handleVerify = async () => {
      const dataToSend = {
        phonenumber : phone, 
        code: code.join("")
      };
      try {
        setLoading(true);
        await verifyOTP(dataToSend);
       
        router.push({
          pathname: "/screens/PhoneVerification",
          params: {
            phone: phone,
            email: email,
          },
        });
      } catch (error: any) {
        Alert.alert('Signup Failed', error.message);
      } finally {
        setLoading(false);
      }
    };


  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.contentContainer}>
        <View style={styles.content}>
          {/* Progress Indicator */}
          <View style={styles.progressRow}>
            <View style={styles.backIcon}>
                <GoBack />
            </View>
           
            <View style={styles.progressContainer}>
              <View style={styles.progressActive} />
              <View style={styles.progressActive} />
              <View style={styles.progressInactive} />
              <View style={styles.progressInactive} />
              <View style={styles.progressInactive} />
            </View>
                <Help />
                <HelpModal />
            
          </View>

          {/* Instructions */}
          <View style={styles.instructionsContainer}>
            <Text style={styles.title}>Verify your phone number</Text>
            <Text style={styles.subtitle}>
              We've just sent a 6 digit code to your phone via SMS. Check your messages and enter it here
            </Text>
          </View>

          {/* Phone Info */}
          <View style={styles.phoneContainer}>
            <View>
              <Text style={styles.phoneLabel}>Phone No</Text>
              <Text style={styles.phoneNumber}>{phone}</Text>
            </View>
            <TouchableOpacity onPress={() => router.push("/screens/(auth)/SignUp")} style={styles.editButton}>
              <Image
                source={images.editIcon}
                style={styles.editIcon}
              />
              <Text style={styles.editText}>Edit</Text>
            </TouchableOpacity>
          </View>

          {/* Code Inputs */}
          <View style={[styles.codeInputContainer,  isFocused && styles.focused]}>
            {code.map((digit, index) => (
              <StyledInput
                key={index}
                
                style={styles.codeInput}
                value={digit}
                onChangeText={(value) => handleCodeChange(index, value)}
                onKeyPress={(event) => handleKeyPress(index, event)}
                ref={(ref) => (inputRefs.current[index] = ref)}
                keyboardType="number-pad"
                maxLength={1}
                onFocus={() => setIsFocused(true)}
                selectTextOnFocus
              />
            ))}
          </View>

          {/* Resend Code */}
          <TouchableOpacity
            style={styles.resendButton}
            onPress={handleResendCode}
            disabled={isTimerActive}
          >
            <Text style={styles.resendText}>Didn't get the code?</Text>
            <Text style={[styles.timerText, !isTimerActive && styles.activeTimerText]}>
              {isTimerActive
                ? `Resend (00:${timer < 10 ? '0' : ''}${timer})`
                : 'Resend'}
            </Text>
          </TouchableOpacity>

          {/* Verify */}
          {/* <TouchableOpacity
            style={[
              styles.verifyButton,
              code.every((digit) => digit !== '') && styles.verifyButtonActive
            ]}
            onPress={handleVerifyCode}
            disabled={true}
          >
            <Text style={styles.verifyButtonText}>
            {loading ? <Spinner/> : "Verify"}
            </Text>
          </TouchableOpacity> */}
          <LoadingButton
            title="Verify"
            onPress={handleVerifyCode}
            loading={loading}
            isEnabled={code.every((digit) => digit !== '')}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#FFFFFF",
    },
    scrollView: {
      flex: 1,
    },
    contentContainer: {
      flexGrow: 1,
    },
    content: {
      marginTop: 55,
      marginHorizontal: 24,
      paddingBottom: 40,
    },
    progressRow: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 24,
    },
    backIcon: {
      width: 24,
      height: 24,
      marginRight: 16,
    },
    closeIcon: {
      width: 24,
      height: 24,
    },
    progressContainer: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      marginRight: 12,
    },
    progressActive: {
      height: 4,
      flex: 1,
      backgroundColor: "#00AA55",
      borderRadius: 80,
      marginRight: 8,
    },
    progressInactive: {
      height: 4,
      flex: 1,
      backgroundColor: "#D9F3E3",
      borderRadius: 80,
      marginRight: 8,
    },
    instructionsContainer: {
      marginBottom: 24,
    },
    title: {
      fontSize: 24,
      fontWeight: "700",
      color: "#121212",
      marginBottom: 8,
    },
    subtitle: {
      fontSize: 16,
      fontWeight: "400",
      color: "#68777F",
      lineHeight: 20,
    },
    phoneContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 40,
    },
    phoneLabel: {
      fontSize: 12,
      fontWeight: "400",
      color: "#68777F",
      marginBottom: 4,
    },
    phoneNumber: {
      fontSize: 16,
      fontWeight: "500",
      color: "#868B90",
    },
    editButton: {
      flexDirection: "row",
      alignItems: "center",
    },
    editIcon: {
      width: 16,
      height: 16,
      marginRight: 4,
    },
    editText: {
      fontSize: 14,
      fontWeight: "500",
      color: "#00AA55",
    },
    codeInputContainer: {
      flexDirection: "row",
      alignItems: 'center',
      gap:2,
      justifyContent: "space-between",
      marginBottom: 24,

    },
    codeInput: {
      height: 48,
      flex: 1,
      width: 40,
      borderColor: "#868B90",
      borderRadius: 8,
      borderWidth: 0.5,
      textAlign: "center",
      fontSize: 18,
      fontWeight: "500",
    },
    resendButton: {
      flexDirection: "row",
      justifyContent: "space-between",
      backgroundColor: "#FAFEFC",
      borderColor: "#CFD1D3",
      borderRadius: 8,
      borderWidth: 1,
      padding: 12,
      marginBottom: 24,
    },
    resendText: {
      fontSize: 14,
      fontWeight: "400",
      color: "#68777F",
    },
    timerText: {
      fontSize: 14,
      fontWeight: "500",
      color: "#68777F",
    },
    activeTimerText: {
      color: "#00AA55",
    },
    verifyButton: {
      backgroundColor: "#00AA55",
      borderRadius: 8,
      padding: 16,
      alignItems: "center",
    },
    verifyButtonActive: {
      backgroundColor: "#00AA55",
    },
    verifyButtonText: {
      fontSize: 16,
      fontWeight: "600",
      color: "#FFFFFF",
    },
    focused: {
      borderColor: '#868B90',
      backgroundColor: '#FFFFFF'
    },
  });

export default PhoneVerification;
