import React from 'react';
import {
  ActivityIndicator,
  GestureResponderEvent,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';

type LoadingButtonProps = {
  title?: string;
  loading?: boolean;
  isEnabled?: boolean;
  onPress: (event: GestureResponderEvent) => void;
};

const LoadingButton: React.FC<LoadingButtonProps> = ({
  title = 'Submit',
  loading = false,
  isEnabled = true,
  onPress,
}) => {
  const isButtonEnabled = isEnabled && !loading;

  return (
    <TouchableOpacity
      style={[
        styles.button,
        isButtonEnabled ? styles.primaryEnabled : styles.primaryDisabled,
      ]}
      onPress={onPress}
      disabled={!isButtonEnabled}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <Text
          style={[
            styles.buttonText,
            isButtonEnabled ? styles.primaryEnabledText : styles.primaryDisabledText,
          ]}
        >
          {title.trim()}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 8,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 24,
  },
  primaryEnabled: {
    backgroundColor: '#00AA55',
  },
  primaryDisabled: {
    backgroundColor: '#868B90',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  primaryEnabledText: {
    color: '#FFFFFF',
  },
  primaryDisabledText: {
    color: '#FFFFFF',
    opacity: 0.7,
  },
});

export default LoadingButton;
