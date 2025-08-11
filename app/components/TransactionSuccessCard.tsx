import images from '@/assets/images/images';
import { router } from 'expo-router';
import React from 'react';
import { Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';

interface Props {
  message?: string;
  description?: string;
  onViewReceipt?: () => void;
}

const TransactionSuccessCard: React.FC<Props> = ({
  message = 'Transaction Successful',
  description = 'You just bought 500 MB of data worth 9,000 NGNB.',
  onViewReceipt,

}) => {
  return (
    <ImageBackground
      source={images.confetti}
      style={styles.card}
    >
          <View >
      <View style={styles.content}>
        {/* Success Icon Mockup */}
        <View style={styles.iconContainer}>
          <Image
          style={{width:90, height:90}}
              source={images.transactionSuccessCheck}
          />
        </View>

        {/* Text Section */}
        <View style={styles.textGroup}>
          <Text style={styles.successText}>{message}</Text>
          <Text style={styles.descriptionText}>{description}</Text>
        </View>
      </View>

      {/* Button Section */}
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.outlineButton} onPress={onViewReceipt}>
          <Text style={styles.outlineButtonText}>View Receipt</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.primaryButton} onPress={() => router.replace("/screens/(user)/(tabs)/wallet")}>
          <Text style={styles.primaryButtonText}>Go to Wallet</Text>
        </TouchableOpacity>
      </View>
    </View>
    </ImageBackground>

  );
};

const styles = StyleSheet.create({
  card: {
    width: wp('85%'),
    height: hp('48%'),
    padding: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    alignSelf: 'center',
    justifyContent: 'space-between',
    overflow: 'hidden',
    position:"absolute",
    bottom: 30
  },
  content: {
    alignItems: 'center',
    gap: 24,
  },
  iconContainer: {
    width: 96,
    height: 96,
    position: 'relative',
  },
  circleSuccess: {
    width: 64,
    height: 64,
    borderRadius: 100,
    borderWidth: 6,
    borderColor: '#4ADE80', // green-400 (Success)
    position: 'absolute',
    top: 10,
    left: 10,
  },
  checkmarkSuccess: {
    width: 48,
    height: 36,
    borderLeftWidth: 6,
    borderBottomWidth: 6,
    borderColor: '#4ADE80',
    transform: [{ rotate: '-45deg' }],
    position: 'absolute',
    top: 22,
    left: 33,
  },
  textGroup: {
    alignItems: 'center',
    gap: 6,
  },
  successText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#007337', // Primary-Button
  },
  descriptionText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1A1A1A',
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 109
  },
  outlineButton: {
    flex: 1,
    height: 48,
    borderRadius: 200,
    borderWidth: 1,
    borderColor: '#1A1A1A', // Secondary-Button
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  outlineButtonText: {
    color: '#1A1A1A',
    fontSize: 16,
  },
  primaryButton: {
    flex: 1,
    height: 48,
    borderRadius: 200,
    backgroundColor: '#007337', // Primary-Button
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
});

export default TransactionSuccessCard;
