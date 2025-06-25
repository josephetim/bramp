import { addPasswordPin } from '@/app/api/services/authService';
import { dummyApiCall } from '@/app/api/services/dummyApiCall';
import { useAlert } from '@/app/context/AlertContext';
import images from '@/assets/images/images';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
 
import {
  Alert,
  Dimensions,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

interface PinSetupScreenProps {
  onPinComplete?: (pin: string) => void;
  nextRoute?: string;
}

const { width } = Dimensions.get('window');




const PinSetup: React.FC<PinSetupScreenProps> = ({ 
  onPinComplete,
  // Default next route if not specified
  nextRoute = '/screens/(Onboarding)/SetAvatar'
}) => {
  const [pin, setPin] = useState<string>('');
  const [isNavigating, setIsNavigating] = useState<boolean>(false);
  const [loading, setLoading] = useState(false)
  const maxPinLength = 6;

  // Handle auto-navigation when PIN is complete
  useEffect(() => {
    if (pin.length === maxPinLength && !isNavigating) {
      handlePinComplete(pin);
    }
  }, [pin]);

  const handlePinComplete = (completedPin: string) => {

    handleBasicApiCall();
    // Prevent multiple navigation attempts
    setIsNavigating(true);
    handleSetPin(completedPin)
    
    // Call the onPinComplete callback if provided
    if (onPinComplete) {
      onPinComplete(completedPin);
    }
    {/*
    // Show a brief success visual feedback before navigating
    setTimeout(() => {
      // Navigate to the next screen using Expo Router
      router.push({
        pathname: nextRoute,
        // Optionally pass the PIN to the next screen if needed
        params: { 
          pin: completedPin,
          // You can add any other params needed for the next screen
          fromSetup: true
        }
      });
    }, 200); // Small delay for visual feedback

  */}
  };

  const handleNumberPress = (num: string) => {
    if (pin.length < maxPinLength && !isNavigating) {
      const newPin = pin + num;
      setPin(newPin);
      
      // Navigation is now handled by the useEffect
    }
  };

  const handleBackspace = () => {
    if (pin.length > 0 && !isNavigating) {
      setPin(pin.slice(0, -1));
    }
  };

  const renderPinDots = () => {
    const dots = [];
    for (let i = 0; i < maxPinLength; i++) {
      const isActive = i < pin.length;
      dots.push(
        <View
          key={i}
          style={[
            styles.pinDot,
            isActive ? styles.pinDotActive : styles.pinDotInactive,
            i < maxPinLength - 1 ? { marginRight: 12 } : null
          ]}
        />
      );
    }
    return dots;
  };

  const renderNumberButton = (number: string) => {
    return (
      <TouchableOpacity
        style={[
          styles.numberButton,
          isNavigating && styles.disabledButton
        ]}
        onPress={() => handleNumberPress(number)}
        disabled={isNavigating}
      >
        <Text style={styles.numberText}>{number}</Text>
      </TouchableOpacity>
    );
  };
  const { showAlert } = useAlert();
    //DUMMY API FUNCTION
    async function handleBasicApiCall() {
     
      const response = await dummyApiCall(
        setLoading,
        showAlert,
        {
          delay: 3000,
          successMessage: 'Your pin has been set successfully',
          successTitle: 'Pin Set Successfully',
          errorTitle: 'Pin not set',
          errorMessage: 'There was a problem setting your pin',
          onSuccess: () => {
            router.push({
               pathname: "/screens/(Onboarding)/SetAvatar",
            });
          }
        }
      );
      
      if (response.success) {
        console.log('API call succeeded:', response.data);
      }
    }

    //LIVE API 
        const handleSetPin = async (pin: string) => {
          const dataToSend = {
            "pinType": "passwordpin", 
            "newPin": pin,
            "renewPin": pin
          }
          
            try {
              setLoading(true);
              const response = await addPasswordPin(dataToSend);
              if (response.status === 201) {
                
                setTimeout(() => {
                  router.push({
                    pathname: "/screens/(Onboarding)/SetAvatar",
                  });
                },2000);
              }
             
            } catch (error: any) {
              showAlert('error', error.message || 'An unexpected error occurred', 'Pin not Set');
            } finally {
              setLoading(false);
            }
        };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.contentContainer}>
        <View style={styles.header}>
          <View style={styles.progressContainer}>
            <TouchableOpacity 
              onPress={() => router.back()}
              disabled={isNavigating}
            >
              <Image
                source={images.caretLeftRound}
                resizeMode="contain"
                style={styles.backIcon}
              />
            </TouchableOpacity>
            <View style={styles.progressBar}>
              <View style={styles.progressStep} />
              <View style={styles.progressStep} />
              <View style={styles.progressStep} />
              <View style={styles.progressStep} />
              <View style={styles.progressStepInactive} />
            </View>
            <TouchableOpacity
              onPress={() => {
                Alert.alert(
                  "Security PIN",
                  "This 6-digit PIN will be used to secure your account and verify transactions."
                );
              }}
              disabled={isNavigating}
            >
              <Image
                source={images.questionMarkRound}
                resizeMode="contain"
                style={styles.closeIcon}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Set up your security pin</Text>
            <Text style={styles.subtitle}>Create a 6-digit pin for your Bramp account</Text>
          </View>
        </View>

        <View style={styles.pinDotsContainer}>
          {renderPinDots()}
        </View>

        <View style={styles.keypad}>
          <View style={styles.keypadRow}>
            {renderNumberButton('1')}
            {renderNumberButton('2')}
            {renderNumberButton('3')}
          </View>
          <View style={styles.keypadRow}>
            {renderNumberButton('4')}
            {renderNumberButton('5')}
            {renderNumberButton('6')}
          </View>
          <View style={styles.keypadRow}>
            {renderNumberButton('7')}
            {renderNumberButton('8')}
            {renderNumberButton('9')}
          </View>
          <View style={styles.keypadRow}>
            <View style={styles.emptyButton} />
            {renderNumberButton('0')}
            <TouchableOpacity 
              style={[
                styles.backspaceButton,
                isNavigating && styles.disabledButton
              ]} 
              onPress={handleBackspace}
              disabled={isNavigating}
            >
              <Image
                source={images.caretLeftRegular}
                resizeMode="contain"
                style={styles.backspaceIcon}
              />
            </TouchableOpacity>
          </View>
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
    paddingHorizontal: 24,
  },
  header: {
    marginTop: 55,
    marginBottom: 40,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  backIcon: {
    width: 24,
    height: 24,
    marginRight: 16,
  },
  progressBar: {
    flexDirection: 'row',
    flex: 1,
  },
  progressStep: {
    width: 38,
    height: 4,
    backgroundColor: "#00AA55",
    borderRadius: 80,
    marginRight: 8,
  },
  progressStepInactive: {
    width: 38,
    height: 4,
    backgroundColor: "#D9F3E3",
    borderRadius: 80,
  },
  closeIcon: {
    width: 24,
    height: 24,
    marginLeft: 16,
  },
  titleContainer: {
    marginTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#04080B',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
  pinDotsContainer: {
    flexDirection: 'row',
    justifyContent:'flex-start',
    marginBottom: 40,
    backgroundColor: "#F2F2F3",
    width: 146,
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 13
  },
  pinDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  pinDotActive: {
    backgroundColor: '#04080B',
  },
  pinDotInactive: {
    backgroundColor: '#CFD1D3',
  },
  keypad: {
    backgroundColor: '#F7F7F7',
    paddingVertical: 24,
    borderRadius: 8,
    marginTop: 20,
    width: width,
    position: "absolute",
    bottom: 0,
  },
  keypadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 40,
    marginBottom: 16,
  },
  numberButton: {
    width: 80,
    height: 64,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: '#FAFFFC',
    borderColor: "#CFD1D3",
    // Add press feedback
    elevation: 0,
    borderWidth: 0.5,
  },
  numberText: {
    fontSize: 24,
    fontWeight: '500',
    color: '#04080B',
  },
  emptyButton: {
    width: 80,
    height: 64,
  },
  backspaceButton: {
    width: 80,
    height: 64,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: '#FAFFFC',
    borderColor: "#CFD1D3",
    // Add press feedback
    elevation: 0,
    borderWidth: 0.5,
  },
  backspaceIcon: {
    width: 24,
    height: 24,
  },
  disabledButton: {
    opacity: 0.5,
  },
});

export default PinSetup;