import images from "@/assets/images/images";
import { router } from "expo-router";
import React, { useState, useCallback } from "react";
import {
  SafeAreaView,
  View,
  ScrollView,
  Image,
  Text,
  StyleSheet,
  TouchableOpacity,
  Vibration,
  Alert,
} from "react-native";

// Define types for props and state
interface PinEntryScreenProps {
  onPinSuccess?: (pin: string) => void;
  maxAttempts?: number;
  pinLength?: number;
  userName?: string;
}

const PinEntry: React.FC<PinEntryScreenProps> = ({
  onPinSuccess,
  maxAttempts = 3,
  pinLength = 6,
  userName = "Juliet",
}) => {
  // State for the entered PIN and attempts
  const [pin, setPin] = useState<string>("");
  const [attempts, setAttempts] = useState<number>(0);

  // Demo correct PIN - in production this would be validated against an API
  const correctPin = "123456";

  // Function to handle number press
  const handleNumberPress = useCallback((number: string) => {
    if (pin.length < pinLength) {
      // Add the number to the PIN
      setPin((prevPin) => prevPin + number);
      
      // Optional: Provide haptic feedback
      Vibration.vibrate(10);
    }
  }, [pin, pinLength]);

  // Function to handle backspace
  const handleBackspace = useCallback(() => {
    if (pin.length > 0) {
      setPin((prevPin) => prevPin.slice(0, -1));
      
      // Optional: Provide haptic feedback
      Vibration.vibrate(10);
    }
  }, [pin]);

  // Function to validate the PIN
  const validatePin = useCallback(() => {
    if (pin.length === pinLength) {
      if (pin === correctPin) {
        // PIN is correct
        if (onPinSuccess) {
          onPinSuccess(pin);
        } else {
          Alert.alert("Success", "PIN entered correctly");

           router.push("/screens/(user)/(tabs)")
        }
      } else {
        // PIN is incorrect
        setAttempts((prev) => prev + 1);
        
        if (attempts + 1 >= maxAttempts) {
          Alert.alert("Account Locked", "Too many incorrect attempts. Please contact support.");
        } else {
          Alert.alert("Incorrect PIN", `Please try again. ${maxAttempts - attempts - 1} attempts remaining.`);
          setPin("");
        }
      }
    }
  }, [pin, pinLength, correctPin, attempts, maxAttempts, onPinSuccess]);

  // Check PIN whenever it changes
  React.useEffect(() => {
    if (pin.length === pinLength) {
      validatePin();
    }
  }, [pin, pinLength, validatePin]);

  // Function to handle sign in to another account
  const handleSignInToAnotherAccount = () => {
    Alert.alert("Sign In", "Redirecting to sign in page...");
    // Implementation would depend on your navigation setup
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
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.mainContent}>
          <View style={styles.headerSection}>
            <View style={styles.headerContent}>
              <View style={styles.userInfoRow}>
                <Image
                  source={images.avatarF}
                  resizeMode="cover"
                  style={styles.userAvatar}
                  accessibilityIgnoresInvertColors={true}
                />
                <View style={styles.greetingContainer}>
                  <Text style={styles.greetingText}>
                    Hello {userName},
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
        
        <View style={styles.numberPadContainer}>
          {renderNumberPad()}
        </View>
      </ScrollView>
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
    marginBottom: 21,
    marginHorizontal: 1,
    borderRadius: 8,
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