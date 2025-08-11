import images from '@/assets/images/images';
import { router } from 'expo-router';
import React from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import ConfettiCannon from 'react-native-confetti-cannon';
const { width } = Dimensions.get('window');

const GiftCardTransactionSuccessful: React.FC = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
        <ConfettiCannon
          count={550}
          origin={{ x: width / 2, y: 0 }}
          autoStart
          fadeOut
          fallSpeed={2000}
        />
      <View style={styles.visualWrapper}>
        {/* Bars */}
        {/* {bars.map((bar, index) => (
          <View
            key={`bar-${index}`}
            style={[styles.bar, {
              width: bar.width,
              height: bar.height,
              backgroundColor: bar.color,
              transform: [{ rotate: `${bar.rotate}deg` }],
              opacity: bar.opacity,
              borderRadius: bar.rounded ? 50 : 0,
            }]}
          />
        ))} */}

        {/* Placeholder success indicator */}
        <View style={styles.successIndicatorWrapper}>
          <Image
            source={images.swapSuccessfulCheck}
            style={styles.successCircle}
          />
        </View>
      </View>

      <View style={styles.messageWrapper}>
        <Text style={styles.successText}>Transaction Successful</Text>
        <Text style={styles.subText}>You have recharged your cable with 7000 NGNB</Text>
      </View>

      <View style={styles.buttonWrapper}>
        <TouchableOpacity style={styles.outlineButton}>
          <Text style={styles.outlineButtonText}>View Receipt</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/screens/(user)/(tabs)/wallet")} style={styles.filledButton}>
          <Text style={styles.filledButtonText}>Go to Wallet</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const bars = [
  { width: 24, height: 4, rotate: -153, color: '#fbbf24', opacity: 1 },
  { width: 10, height: 8, rotate: 30, color: 'rgba(252,165,165,0.9)', opacity: 0.9 },
  { width: 14, height: 6, rotate: -25, color: 'rgba(52,211,153,0.75)', opacity: 0.75 },
  { width: 12, height: 6, rotate: -27, color: 'rgba(52,211,153,0.9)', opacity: 0.9 },
  // Add the remaining bars here based on original HTML (limit for brevity)
];

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
    backgroundColor: '#fff'
  },
  visualWrapper: {
    width: '100%',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    minHeight: 400,
    overflow: 'hidden'
  },
  bar: {
    margin: 2,
    transformOrigin: 'top left',
  },
  successIndicatorWrapper: {
    width: 96,
    height: 96,
    borderRadius: 48,

    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  successCircle: {
       top: 70
  },
  successTick: {
    position: 'absolute',
    width: 48,
    height: 36,
    borderColor: '#22c55e',
    borderWidth: 6,

    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  messageWrapper: {
    alignItems: 'center',
    gap: 4
  },
  successText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#007337'
  },
  subText: {
    fontSize: 16,
    color: '#374151',
    textAlign: 'center',
    fontWeight: '500',
    lineHeight: 22
  },
  buttonWrapper: {
    width: '100%',
    gap: 16
  },
  outlineButton: {
    height: 48,
    borderRadius: 100,
    borderColor: '#007337',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  outlineButtonText: {
    color: '#007337',
    fontSize: 16
  },
  filledButton: {
    height: 48,
    borderRadius: 100,
    backgroundColor: '#007337',
    justifyContent: 'center',
    alignItems: 'center'
  },
  filledButtonText: {
    color: '#fff',
    fontSize: 16
  },
});

export default GiftCardTransactionSuccessful;
