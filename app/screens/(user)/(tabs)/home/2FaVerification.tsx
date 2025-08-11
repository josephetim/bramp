import LoadingButton from "@/app/components/PrimaryButton";
import { useAlert } from "@/app/context/AlertContext";
import { useLocalSearchParams } from "expo-router";
import React, { useRef, useState } from "react";
import {
    NativeSyntheticEvent,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TextInputKeyPressEventData,
    View
} from "react-native";

const TwoFactorAuthScreen: React.FC = () => {
  const [code, setCode] = useState<string[]>(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef<Array<TextInput | null>>([]);
  const { showAlert } = useAlert();
  const { transactionId } = useLocalSearchParams();

  const handleCodeChange = (index: number, value: string) => {
    if (value.length > 1) value = value.charAt(0);
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    if (value !== '' && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyPress = (
    index: number,
    event: NativeSyntheticEvent<TextInputKeyPressEventData>
  ) => {
    if (event.nativeEvent.key === 'Backspace' && code[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async () => {
    const fullCode = code.join('');
    if (fullCode.length !== 6) {
      showAlert('error', 'Please enter the full 6-digit code');
      return;
    }

    try {
      setLoading(true);
      const res = await verify2FACode({ code: fullCode, transactionId }); // Modify as needed
      if (res.success) {
        showAlert('success', 'Transaction confirmed!', 'Success');
        // Navigate to success screen or reload dashboard
      } else {
        showAlert('error', res.message || 'Invalid code');
      }
    } catch (err: any) {
      showAlert('error', err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.title}>Enter 2FA Code</Text>
        <Text style={styles.subtitle}>
          Open your Authenticator app and enter the 6-digit code to confirm this transaction.
        </Text>

        <View style={styles.codeInputContainer}>
          {code.map((digit, index) => (
            <TextInput
              key={index}
              style={styles.codeInput}
              value={digit}
              onChangeText={(value) => handleCodeChange(index, value)}
              onKeyPress={(event) => handleKeyPress(index, event)}
              ref={(ref) => (inputRefs.current[index] = ref)}
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
            />
          ))}
        </View>

        <LoadingButton
          title="Confirm Transaction"
          onPress={handleSubmit}
          loading={loading}
          isEnabled={code.every((digit) => digit !== '')}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  scrollContainer: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#121212",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "400",
    color: "#68777F",
    textAlign: "center",
    marginBottom: 32,
  },
  codeInputContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  codeInput: {
    height: 48,
    flex: 1,
    borderColor: "#868B90",
    borderRadius: 8,
    borderWidth: 1,
    marginRight: 8,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "500",
  },
});

export default TwoFactorAuthScreen;
