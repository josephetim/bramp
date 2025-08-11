import { signin } from "@/app/api/services/authService";
import { getUserDetails } from "@/app/api/services/userService";
import { useAlert } from "@/app/context/AlertContext";
import images from "@/assets/images/images";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  Vibration,
  View
} from "react-native";

// Define types for props and state
interface PinEntryScreenProps {
  onPinSuccess?: (pin: string) => void;
  maxAttempts?: number;
  pinLength?: number;
  userName?: string;
}
const PinEntry: React.FC<PinEntryScreenProps> = ({
  maxAttempts = 3,
  pinLength = 6,
}) => {
  // State for the entered PIN and attempts
  const [pin, setPin] = useState<string>("");
  const [attempts, setAttempts] = useState<number>(0);
  const [username, setUsername] = useState('')
  const [userImage, setUserImage] = useState();
  const [loading, setLoading] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("")
  const params = useLocalSearchParams()

  const {showAlert} = useAlert()


  // Function to handle number press
  const handleNumberPress = useCallback((number: string) => {
    if (loading) return;
    if (pin.length < pinLength) {
      setPin((prevPin) => prevPin + number);
      Vibration.vibrate(10);
    }
  }, [pin, pinLength, loading]);

  // Function to handle backspace
  const handleBackspace = useCallback(() => {
    if (loading) return;
    if (pin.length > 0) {
      setPin((prevPin) => prevPin.slice(0, -1));
      Vibration.vibrate(10);
    }
  }, [pin, loading]);


  // Function to validate the PIN
  const validatePin = useCallback(async () => {
    const storedNumber = await AsyncStorage.getItem("phoneNumber");
    console.log(storedNumber)

    if (pin.length === pinLength) {

      setLoading(true);
      try {
        console.log("params:", params.phoneNumber)
        const dataToSend = {
          phonenumber: params.phoneNumber || storedNumber,
          passwordpin: Number(pin)
        };
        console.log(dataToSend)
        const response = await signin(dataToSend);
        console.log(response)
        if (response) {

          await AsyncStorage.setItem('phoneNumber', dataToSend.phonenumber);
          const savedNumber = await AsyncStorage.getItem("phoneNumber");
          console.log("Saved Number:", dataToSend.phonenumber )
          console.log("Gotten Number:", savedNumber)
          router.replace("/screens/(user)/(tabs)/home");
          await AsyncStorage.setItem("isUserOnboarded", 'true')
          
        } else {
          console.log(response)
          setAttempts((prev) => prev + 1);
          if (attempts + 1 >= maxAttempts) {
            showAlert("error","Too many incorrect attempts. Please contact support.",  "Account Locked", );
          } else {
            showAlert("error", `Please try again. ${maxAttempts - attempts - 1} attempts remaining.`,"Incorrect PIN", );
            setPin("");
          }
        }
      } catch (error) {
        showAlert("error", `${error.message}`, 'Failed to Login')
        setPin("");
      } finally {
        setLoading(false);
      }
    }
  }, [pin, pinLength, attempts, maxAttempts]);
  

  const handleGetUserInfo = async () => {
    try {
      const response = await getUserDetails();
      const profile = response.data.profile;
      setUsername(profile.firstname);
      setUserImage(profile.avatarUrl);
    } catch (error) {
      console.error("Failed to fetch user info", error);
    }
  };

  React.useEffect(() => {
    handleGetUserInfo();
  }, []);

  // Check PIN whenever it changes
  React.useEffect(() => {

    if (pin.length === pinLength) {
      validatePin();
   
    }
  }, [pin, pinLength, validatePin,]);

  // Function to handle sign in to another account
  const handleSignInToAnotherAccount = () => {
    router.replace("/screens/(auth)/NewLogin")
  };

  // Render PIN indicator dots
  const renderPinDots = () => {
    const dots = [];
    for (let i = 0; i < pinLength; i++) {
      const isActive = i < pin.length;
      dots.push(
        <View 
          key={i} 
          style={[
            styles.pinDot,
            isActive ? styles.pinDotActive : styles.pinDotInactive,
            i === pinLength - 1 ? styles.pinDotLast : null
          ]}
        />
      );
    }
    return dots;
  };

  // Render number pad
  const renderNumberPad = () => {
    const numbers = [
      ['1', '2', '3'],
      ['4', '5', '6'],
      ['7', '8', '9'],
      ['', '0', '']
    ];

    return numbers.map((row, rowIndex) => (
      <View key={`row-${rowIndex}`} style={styles.numberRow}>
        {row.map((num, colIndex) => {
          if (num === '' && colIndex === 0) {
            // Backspace button
            return (
              <TouchableOpacity 
                key={`col-${rowIndex}-${colIndex}`}
                style={styles.specialButton}
                
                accessibilityLabel="Face ID"
              >
                <Image
                source={images.faceId}
                  resizeMode="stretch"
                  style={styles.fingerprintIcon}
                  accessibilityIgnoresInvertColors={true}
                />
              </TouchableOpacity>
            );
          } else if (num === '' && colIndex === 2) {
            // Empty space or could be a fingerprint button
            return (
              <TouchableOpacity 
                key={`col-${rowIndex}-${colIndex}`}
                style={styles.specialButton}
                onPress={handleBackspace}
                accessibilityLabel="Delete"
              >
                <Image
                source={images.caretLeftRegular}
                  resizeMode="stretch"
                  style={styles.backspaceIcon}
                  accessibilityIgnoresInvertColors={true}
                />
              </TouchableOpacity>
            );
          } else if (num !== '') {
            // Number button
            return (
              <TouchableOpacity 
                key={`col-${rowIndex}-${colIndex}`}
                style={styles.numberButton}
                onPress={() => handleNumberPress(num)}
                accessibilityLabel={`Number ${num}`}
              >
                <Text style={styles.numberText}>{num}</Text>
              </TouchableOpacity>
            );
          } else {
            // Empty space
            return <View key={`col-${rowIndex}-${colIndex}`} style={styles.emptySpace} />;
          }
        })}
      </View>
    ));
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.scrollView} >
        <View style={styles.mainContent}>
          <View style={styles.headerSection}>
            <View style={styles.headerContent}>
              <View style={styles.userInfoRow}>
                <Image
                  source={userImage ? { uri: userImage } : images.avatar}
                  resizeMode="cover"
                  style={styles.userAvatar}
                  accessibilityIgnoresInvertColors={true}
                />
                <View style={styles.greetingContainer}>
                  <Text style={styles.greetingText}>
                    Hello {username},
                  </Text>
                  <Image
                    source={images.wavingEmoji}
                    resizeMode="contain"
                    style={styles.verifiedIcon}
                    accessibilityIgnoresInvertColors={true}
                  />
                </View>
              </View>
              <Text style={styles.instructionText}>
                Enter your Security Pin to access your Bramp account.
              </Text>
            </View>
            <TouchableOpacity 
              style={styles.switchAccountButton} 
              onPress={handleSignInToAnotherAccount}
              accessibilityLabel="Sign in to another account"
            >
              <Text style={styles.switchAccountText}>
                Sign in to another account
              </Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.pinDotsContainer}>
            {renderPinDots()}
          </View>
        </View>
        
        {loading && (
  <ActivityIndicator size="large" color="#00AA55" style={{ marginVertical: 20 }} />
)}

        
        <View style={styles.numberPadContainer}>
          {renderNumberPad()}
        </View>
      </View>
    </SafeAreaView>
  );
};

// Improved and complete styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  mainContent: {
    paddingHorizontal: 24,
    marginTop: 44,
    marginBottom: 60,
  },
  headerSection: {
    marginBottom: 40,
  },
  headerContent: {
    marginBottom: 24,
  },
  userInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  userAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 8,
  },
  greetingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  greetingText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#04080B",
    marginRight: 4,
  },
  verifiedIcon: {
    width: 24,
    height: 24,
  },
  instructionText: {
    fontSize: 16,
    color: "#04080B",
    marginTop: 4,
  },
  switchAccountButton: {
    alignSelf: "flex-start",
  },
  switchAccountText: {
    fontSize: 14,
    color: "#00AA55",
    fontWeight: "500",
  },
  pinDotsContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F1F2F2",
    borderRadius: 12,
    paddingVertical: 19,
    paddingHorizontal: 13,
    alignSelf: "stretch",
    width: 146
  },
  pinDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 12,
  },
  pinDotActive: {
    backgroundColor: "#04080B",
  },
  pinDotInactive: {
    backgroundColor: "#CFD1D3",
  },
  pinDotLast: {
    marginRight: 0,
  },
  numberPadContainer: {
    backgroundColor: "#F7F7F7",
    paddingVertical: 24,
    paddingHorizontal: 20,
    marginHorizontal: 1,
    position:'absolute',
    borderRadius: 8,
    width: "100%",
    bottom: 0,
  },
  numberRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  numberButton: {
    width: 80,
    height: 64,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  numberText: {
    fontSize: 24,
    fontWeight: "500",
    color: "#04080B",
  },
  specialButton: {
    width: 80,
    height: 64,
    justifyContent: "center",
    alignItems: "center",
  },
  emptySpace: {
    width: 80,
    height: 64,
  },
  backspaceIcon: {
    width: 32,
    height: 32,
  },
  fingerprintIcon: {
    width: 32,
    height: 32,
  },
});

export default PinEntry;