import React, { useState, useEffect } from "react";
import {
  SafeAreaView,
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  TextInput,
  Alert,
} from "react-native";

// Define interface for component props
interface PasswordCheckerProps {
  navigation?: any; // Add proper navigation type if using react-navigation
}

// Define our password validation interface
interface PasswordValidation {
  hasMinLength: boolean;
  hasNumberOrSymbol: boolean;
  hasUppercase: boolean;
}

// Define password strength levels
type PasswordStrength = "Weak" | "Mid" | "Strong" | "";

// Load our icon assets
const icons = {
  eyeOpen: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/NH1gOBrHN7/i9d51ggl_expires_30_days.png",
  eyeClosed: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/NH1gOBrHN7/jy3di7lz_expires_30_days.png",
  checkGreen: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/NH1gOBrHN7/bxm7ptu4_expires_30_days.png",
  checkOrange: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/NH1gOBrHN7/eit4jf8e_expires_30_days.png",
  xRed: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/NH1gOBrHN7/e3qsi1yo_expires_30_days.png",
  xGray: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/NH1gOBrHN7/rimdamda_expires_30_days.png",
  // Strength indicators
  weakStrength: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/NH1gOBrHN7/cof8tfns_expires_30_days.png",
  midStrength: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/NH1gOBrHN7/m6bg4zwn_expires_30_days.png",
  strongStrength: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/NH1gOBrHN7/mphellev_expires_30_days.png",
};

const PasswordChecker: React.FC<PasswordCheckerProps> = () => {
  // State for password inputs
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // State for password validation
  const [validation, setValidation] = useState<PasswordValidation>({
    hasMinLength: false,
    hasNumberOrSymbol: false,
    hasUppercase: false,
  });
  
  // State for password strength
  const [passwordStrength, setPasswordStrength] = useState<PasswordStrength>("");
  
  // State for passwords matching
  const [passwordsMatch, setPasswordsMatch] = useState(false);

  // Compute password validation whenever password changes
  useEffect(() => {
    const newValidation = {
      hasMinLength: password.length >= 8,
      hasNumberOrSymbol: /[0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/.test(password),
      hasUppercase: /[A-Z]+/.test(password),
    };
    
    setValidation(newValidation);
    
    // Determine password strength based on criteria met
    const criteriaCount = Object.values(newValidation).filter(Boolean).length;
    if (criteriaCount === 0) {
      setPasswordStrength("");
    } else if (criteriaCount === 1) {
      setPasswordStrength("Weak");
    } else if (criteriaCount === 2) {
      setPasswordStrength("Mid");
    } else if (criteriaCount === 3) {
      setPasswordStrength("Strong");
    }
    
    // Check if passwords match when either password changes
    setPasswordsMatch(password !== "" && password === confirmPassword);
  }, [password, confirmPassword]);

  // Check if create account button should be enabled
  const isCreateButtonEnabled = 
    validation.hasMinLength && 
    validation.hasNumberOrSymbol && 
    validation.hasUppercase && 
    passwordsMatch && 
    confirmPassword !== "";

  // Handle account creation
  const handleCreateAccount = (): void => {
    if (isCreateButtonEnabled) {
      Alert.alert("Success", "Account created successfully!");
    } else {
      Alert.alert("Error", "Please complete all password requirements.");
    }
  };

  // Helper function to get criteria icon based on validation state
  const getCriteriaIcon = (isValid: boolean) => {
    if (password === "") return icons.xGray;
    return isValid ? 
      (passwordStrength === "Strong" ? icons.checkGreen : icons.checkOrange) : 
      icons.xRed;
  };

  // Helper function to get criteria text style based on validation state
  const getCriteriaTextStyle = (isValid: boolean) => {
    if (password === "") return styles.criteriaTextGray;
    return isValid ? styles.criteriaTextGreen : styles.criteriaTextRed;
  };

  // Helper function to get the strength indicator icon
  const getStrengthIcon = () => {
    if (password === "") return '';
    if (passwordStrength === "Weak") return icons.weakStrength;
    if (passwordStrength === "Mid") return icons.midStrength;
    if (passwordStrength === "Strong") return icons.strongStrength;
    return '';
  };

  // Helper function to get the strength bar style
  const getStrengthBarStyle = () => {
    const baseStyle = { height: 1, flex: 1, marginRight: 9 };
    
    if (password === "") {
      return [
        { ...baseStyle, backgroundColor: "#CFD1D3" },
        { ...baseStyle, backgroundColor: "#CFD1D3" },
        { ...baseStyle, backgroundColor: "#CFD1D3", marginRight: 0 }
      ];
    }
    
    if (passwordStrength === "Weak") {
      return [
        { ...baseStyle, backgroundColor: "#FF3B3B" },
        { ...baseStyle, backgroundColor: "#CFD1D3" },
        { ...baseStyle, backgroundColor: "#CFD1D3", marginRight: 0 }
      ];
    }
    
    if (passwordStrength === "Mid") {
      return [
        { ...baseStyle, backgroundColor: "#FF6700", marginRight: 1 },
        { ...baseStyle, backgroundColor: "#FF6700", marginRight: 9 },
        { ...baseStyle, backgroundColor: "#CFD1D3", marginRight: 0, width: 109 }
      ];
    }
    
    if (passwordStrength === "Strong") {
      return [
        { ...baseStyle, backgroundColor: "#06C170" },
        { ...baseStyle, backgroundColor: "#06C170", marginRight: 0 }
      ];
    }
    
    return [
      { ...baseStyle, backgroundColor: "#CFD1D3" },
      { ...baseStyle, backgroundColor: "#CFD1D3" },
      { ...baseStyle, backgroundColor: "#CFD1D3", marginRight: 0 }
    ];
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.column}>
          <View style={styles.formSection}>
            {/* Password Field */}
            <View style={styles.inputContainer}>
              <View style={styles.labelContainer}>
                <Text style={styles.inputLabel}>Password</Text>
              </View>
              <TouchableOpacity 
                style={[
                  styles.passwordInput,
                  { borderColor: password ? "#007337" : "#868B90" }
                ]} 
                onPress={() => setShowPassword(!showPassword)}
              >
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  placeholder="Create a strong password"
                  style={styles.textInput}
                />
                <Image
                  source={{ uri: showPassword ? icons.eyeOpen : icons.eyeClosed }}
                  resizeMode="contain"
                  style={styles.eyeIcon}
                />
              </TouchableOpacity>
              
              {/* Password validation feedback */}
              {password.length > 0 && !validation.hasMinLength && (
                <Text style={styles.validationMessage}>
                  Password must be at least 8 characters
                </Text>
              )}

              {/* Strength bar */}
              <View style={styles.strengthBarContainer}>
                {getStrengthBarStyle().map((style, index) => (
                  <View key={index} style={style} />
                ))}
              </View>

              {/* Criteria checklist */}
              <View style={styles.criteriaContainer}>
                {/* Password strength indicator */}
                {passwordStrength && (
                  <View style={styles.criteriaRow}>
                    <Image
                      source={{ uri: getStrengthIcon() }}
                      resizeMode="contain"
                      style={styles.criteriaIcon}
                    />
                    <Text style={[
                      styles.criteriaText,
                      passwordStrength === "Strong" ? styles.criteriaTextGreen :
                      passwordStrength === "Mid" ? styles.criteriaTextOrange : styles.criteriaTextRed
                    ]}>
                      Password strength: {passwordStrength}
                    </Text>
                  </View>
                )}

                {/* At least 8 characters */}
                <View style={styles.criteriaRow}>
                  <Image
                    source={{ uri: getCriteriaIcon(validation.hasMinLength) }}
                    resizeMode="contain"
                    style={styles.criteriaIcon}
                  />
                  <Text style={getCriteriaTextStyle(validation.hasMinLength)}>
                    At least 8 characters
                  </Text>
                </View>

                {/* Must contain a number or symbol */}
                <View style={styles.criteriaRow}>
                  <Image
                    source={{ uri: getCriteriaIcon(validation.hasNumberOrSymbol) }}
                    resizeMode="contain"
                    style={styles.criteriaIcon}
                  />
                  <Text style={getCriteriaTextStyle(validation.hasNumberOrSymbol)}>
                    Must contain a number or symbol
                  </Text>
                </View>

                {/* Must contain an uppercase letter */}
                <View style={[styles.criteriaRow, { marginBottom: 0 }]}>
                  <Image
                    source={{ uri: getCriteriaIcon(validation.hasUppercase) }}
                    resizeMode="contain"
                    style={styles.criteriaIcon}
                  />
                  <Text style={getCriteriaTextStyle(validation.hasUppercase)}>
                    Must contain an uppercase letter
                  </Text>
                </View>
              </View>
            </View>

            {/* Confirm Password Field */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Confirm Password</Text>
              <TouchableOpacity 
                style={[
                  styles.passwordInput,
                  { borderColor: passwordsMatch && confirmPassword ? "#007337" : "#868B90" }
                ]} 
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <TextInput
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry={!showConfirmPassword}
                  placeholder="Re-enter your password"
                  style={styles.textInput}
                />
                <Image
                  source={{ uri: showConfirmPassword ? icons.eyeOpen : icons.eyeClosed }}
                  resizeMode="contain"
                  style={styles.eyeIcon}
                />
              </TouchableOpacity>
              
              {/* Show message if passwords don't match and confirm password is not empty */}
              {confirmPassword !== "" && !passwordsMatch && (
                <Text style={styles.validationMessage}>
                  Passwords do not match
                </Text>
              )}
            </View>

            {/* Terms and Conditions */}
            <Text style={styles.termsText}>
              By signing up, I agree to Bramp's Terms of Use and Privacy Policy
            </Text>
          </View>

          {/* Create Account Button */}
          <View style={styles.actionsSection}>
            <TouchableOpacity 
              style={[
                styles.createAccountButton,
                isCreateButtonEnabled ? styles.enabledButton : styles.disabledButton
              ]} 
              onPress={handleCreateAccount}
              disabled={!isCreateButtonEnabled}
            >
              <Text style={styles.createAccountButtonText}>
                Create Account
              </Text>
            </TouchableOpacity>

            {/* Login option */}
            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>
                Already have an account? <Text style={styles.loginLink}>Login</Text>
              </Text>
            </View>
          </View>
        </View>

        {/* Footer spacer */}
        <View style={styles.footerContainer}>
          <View style={styles.footerSpacer} />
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
  column: {
    marginTop: 74,
    marginHorizontal: 22,
    marginBottom: 40,
  },
  formSection: {
    marginBottom: 40,
  },
  inputContainer: {
    marginBottom: 24,
  },
  labelContainer: {
    marginBottom: 4,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#222222",
  },
  passwordInput: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FBFDFC",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 16,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: "#222222",
  },
  eyeIcon: {
    width: 24,
    height: 16,
  },
  validationMessage: {
    color: "#FF3B3B",
    fontSize: 12,
    marginTop: 4,
  },
  strengthBarContainer: {
    flexDirection: "row",
    marginTop: 8,
    marginBottom: 7,
  },
  criteriaContainer: {
    marginTop: 8,
  },
  criteriaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  criteriaIcon: {
    width: 12,
    height: 12,
    marginRight: 4,
  },
  criteriaText: {
    fontSize: 12,
  },
  criteriaTextGreen: {
    color: "#06C170",
  },
  criteriaTextOrange: {
    color: "#FF6700",
  },
  criteriaTextRed: {
    color: "#FF3B3B",
  },
  criteriaTextGray: {
    color: "#666666",
  },
  termsText: {
    fontSize: 12,
    color: "#666666",
    textAlign: "center",
  },
  actionsSection: {
    marginBottom: 24,
  },
  createAccountButton: {
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 8,
  },
  enabledButton: {
    backgroundColor: "#00AA55",
  },
  disabledButton: {
    backgroundColor: "#868B90",
  },
  createAccountButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  loginContainer: {
    alignItems: "center",
    marginTop: 16,
  },
  loginText: {
    fontSize: 14,
    color: "#666666",
  },
  loginLink: {
    color: "#00AA55",
    fontWeight: "500",
  },
  footerContainer: {
    alignItems: "center",
    marginTop: 20,
  },
  footerSpacer: {
    width: 134,
    height: 5,
    backgroundColor: "#000000",
    borderRadius: 100,
  },
});

export default PasswordChecker;