import React, { useRef, useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputKeyPressEventData,
  TouchableOpacity,
  View,
} from 'react-native';

interface Props {
  visible: boolean;
  onClose: () => void;
  onAuthorize: (code: string) => void;
  loading?: boolean;
}

const GoogleAuthModal: React.FC<Props> = ({ visible, onClose, onAuthorize, loading = false }) => {
  const [code, setCode] = useState<string[]>(['', '', '', '', '', '']);
  const inputRefs = useRef<Array<TextInput | null>>([]);

  const handleCodeChange = (index: number, value: string) => {
    if (value.length > 1) value = value.charAt(0);
    const updated = [...code];
    updated[index] = value;
    setCode(updated);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleAuthorize = () => {
    const joinedCode = code.join('');
    onAuthorize(joinedCode);
    setCode(['', '', '', '', '', '']); // Clear the code fields
    inputRefs.current[0]?.focus();     // Focus back on first input (optional)
  };
  
  const handleKeyPress = (
    index: number,
    event: NativeSyntheticEvent<TextInputKeyPressEventData>
  ) => {
    if (event.nativeEvent.key === 'Backspace' && code[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const isCodeComplete = code.every(d => d !== '');

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modalContent}>
          <Text style={styles.header}>Enter 6-digit Code</Text>
          <Text style={styles.subText}>From your Google Authenticator app</Text>

          <View style={styles.codeContainer}>
            {code.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => (inputRefs.current[index] = ref)}
                value={digit}
                onChangeText={(val) => handleCodeChange(index, val)}
                onKeyPress={(e) => handleKeyPress(index, e)}
                keyboardType="number-pad"
                maxLength={1}
                style={styles.input}
              />
            ))}
          </View>

          <TouchableOpacity
            style={[styles.button, !isCodeComplete && { opacity: 0.5 }]}
            onPress={handleAuthorize}
            disabled={!isCodeComplete || loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Authorize</Text>
            )}
          </TouchableOpacity>

          <Pressable onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeText}>Cancel</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};

export default GoogleAuthModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(18, 18, 18, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  header: {
    fontSize: 18,
    fontWeight: '600',
    color: '#121212',
    marginBottom: 8,
  },
  subText: {
    fontSize: 14,
    color: '#68777F',
    marginBottom: 24,
  },
  codeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 24,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CED4DA',
    borderRadius: 8,
    height: 48,
    width: 40,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '500',
  },
  button: {
    backgroundColor: '#00AA55',
    paddingVertical: 14,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  closeButton: {
    padding: 8,
  },
  closeText: {
    color: '#68777F',
    fontSize: 14,
  },
});
