import React, { useEffect, useState } from 'react';
import {
    Alert,
    Dimensions,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    Vibration,
    View,
} from 'react-native';

const { width, height } = Dimensions.get('window');

interface TransactionPinProps {
  onPinComplete?: (pin: string) => void;
  onCancel?: () => void;
  maxLength?: number;
}

const TransactionPin: React.FC<TransactionPinProps> = ({
  onPinComplete,
  onCancel,
  maxLength = 6,
}) => {
  const [pin, setPin] = useState<string>('');
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    if (pin.length === maxLength) {
      // Auto-submit when PIN is complete
      setTimeout(() => {
        handlePinComplete();
      }, 200);
    }
  }, [pin]);

  const handleNumberPress = (number: string) => {
    if (pin.length < maxLength) {
      setPin(prev => prev + number);
      setError(false);
    }
  };

  const handleBackspace = () => {
    setPin(prev => prev.slice(0, -1));
    setError(false);
  };

  const handlePinComplete = () => {
    if (onPinComplete) {
      onPinComplete(pin);
    } else {
      // Default behavior - simulate validation
      if (pin === '123456') {
        Alert.alert('Success', 'PIN verified successfully!');
        setPin('');
      } else {
        setError(true);
        Vibration.vibrate(500);
        Alert.alert('Error', 'Invalid PIN. Please try again.');
        setPin('');
      }
    }
  };

  const renderPinDots = () => {
    return (
      <View style={styles.pinContainer}>
        {Array.from({ length: maxLength }, (_, index) => (
          <View
            key={index}
            style={[
              styles.pinDot,
              pin.length > index && styles.pinDotFilled,
              error && styles.pinDotError,
            ]}
          />
        ))}
      </View>
    );
  };

  const renderNumberPad = () => {
    const numbers = [
      ['1', '2', '3'],
      ['4', '5', '6'],
      ['7', '8', '9'],
      ['', '0', 'backspace'],
    ];

    return (
      <View style={styles.numberPadContainer}>
        {numbers.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.numberRow}>
            {row.map((item, itemIndex) => {
              if (item === '') {
                return <View key={itemIndex} style={styles.emptyButton} />;
              }
              
              if (item === 'backspace') {
                return (
                  <TouchableOpacity
                    key={itemIndex}
                    style={styles.numberButton}
                    onPress={handleBackspace}
                    activeOpacity={0.7}
                  >
                    <View style={styles.backspaceIcon} />
                  </TouchableOpacity>
                );
              }

              return (
                <TouchableOpacity
                  key={itemIndex}
                  style={styles.numberButton}
                  onPress={() => handleNumberPress(item)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.numberText}>{item}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={onCancel}
          activeOpacity={0.7}
        >
          <View style={styles.backIcon} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Transaction Pin</Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* Content */}
      <View style={styles.content}>
        <View style={styles.textContainer}>
          <Text style={styles.title}>Enter your transaction pin</Text>
          <Text style={styles.subtitle}>Confirm with your transaction pin</Text>
        </View>

        {/* PIN Input Display */}
        {renderPinDots()}
      </View>

      {/* Number Pad */}
      <View style={styles.numberPadWrapper}>
        {renderNumberPad()}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 16,
    height: 56,
  },
  backButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#1a1a1a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 6,
    height: 10,
    backgroundColor: '#1a1a1a',
    transform: [{ rotate: '180deg' }],
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '500',
    color: '#1a1a1a',
    textAlign: 'center',
  },
  headerSpacer: {
    width: 24,
    height: 24,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 50,
  },
  textContainer: {
    marginBottom: 40,
  },
  title: {
    fontSize: 20,
    fontWeight: '500',
    color: '#1a1a1a',
    marginBottom: 8,
    lineHeight: 28,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: '#1a1a1a',
    lineHeight: 22,
  },
  pinContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 20,
  },
  pinDot: {
    width: 48,
    height: 48,
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: '#e0e0e0',
    backgroundColor: '#ffffff',
  },
  pinDotFilled: {
    backgroundColor: '#1a1a1a',
    borderColor: '#1a1a1a',
  },
  pinDotError: {
    borderColor: '#ff4444',
    backgroundColor: '#fff0f0',
  },
  numberPadWrapper: {
    paddingHorizontal: 40,
    paddingVertical: 24,
    borderTopWidth: 0.5,
    borderTopColor: '#e0e0e0',
  },
  numberPadContainer: {
    gap: 24,
  },
  numberRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  numberButton: {
    width: Math.min(80, (width - 120) / 3),
    height: 64,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#e0e0e0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyButton: {
    width: Math.min(80, (width - 120) / 3),
    height: 64,
  },
  numberText: {
    fontSize: 30,
    fontWeight: '400',
    color: '#007AFF',
    lineHeight: 40,
  },
  backspaceIcon: {
    width: 12,
    height: 20,
    backgroundColor: '#ff4444',
    borderRadius: 1,
  },
});

export default TransactionPin;