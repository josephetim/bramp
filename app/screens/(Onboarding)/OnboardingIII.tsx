import images from '@/assets/images/images';
import { router } from 'expo-router';
import React, { useRef } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  PanResponder,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

const SWIPE_THRESHOLD = 100;

const WalletScreen = () => {
 const pan = useRef(new Animated.ValueXY()).current;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return Math.abs(gestureState.dx) > 10; // more sensitive
      },
      onPanResponderMove: Animated.event(
        [null, { dx: pan.x }], // track x movement
        { useNativeDriver: false }
      ),
      onPanResponderRelease: (_, gesture) => {
        const threshold = 80;
        if (gesture.dx > threshold) {
          // Animate off screen to right
          Animated.timing(pan, {
            toValue: { x: 500, y: 0 },
            duration: 200,
            useNativeDriver: true,
          }).start(() => {
            router.push('/screens/OnboardingII');
            pan.setValue({ x: 0, y: 0 }); // reset
          });
        } else if (gesture.dx < -threshold) {
          // Animate off screen to left
          Animated.timing(pan, {
            toValue: { x: 500, y: 0 },
            duration: 1,
            useNativeDriver: true,
          }).start(() => {
            setTimeout(() => {
              router.push('/screens/OnboardingIII');
              pan.setValue({ x: 0, y: 0 });
            }, 0.0001); // small delay
          });

         } else {
          // Snap back if swipe not strong enough
          Animated.spring(pan, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;

      const handleTap = (evt: any) => {
        const x = evt.nativeEvent.locationX;
        if (x < screenWidth / 2) {
          router.push('/screens/OnboardingII');
  
        } else {
          // Right tap — go forward
          router.push('/screens/(auth)/SignUp');
        }
      };

  return (
    <TouchableWithoutFeedback onPress={handleTap}>
            <View style={styles.container} {...panResponder.panHandlers}>
      <View style={styles.contentWrapper}>
        {/* Header Logo */}
        <View style={styles.logoContainer}>
          <Image 
            source={images.greenLogo}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>

        {/* Graphic */}
        <View style={styles.graphicWrapper}>
          <Image 
            source={images.treasureChest}
            style={styles.graphicImage}
            resizeMode="contain"
          />
        </View>

        {/* Progress Indicator */}
        <View style={styles.progressContainer}>
          <View style={styles.dotSmall} />
          <View style={styles.dotSmall} />
          <View style={styles.dotLong} />
        </View>

        {/* Texts and Buttons */}
        <View style={styles.textButtonWrapper}>
          <View style={styles.textGroup}>
            <Text style={styles.title}>Your Secure Crypto Wallet</Text>
            <Text style={styles.subtitle}>
              Deposit, withdraw, and manage crypto with confidence
            </Text>
          </View>

          <View style={styles.buttonGroup}>
            <TouchableOpacity 
              style={styles.signUpButton}
              onPress={() => router.push("/screens/(auth)/SignUp")}
            >
              <Text style={styles.signUpText}>Sign Up</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push("/screens/(auth)/NewLogin")} style={styles.loginButton}>
              <Text style={styles.loginText}>Log In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
    </TouchableWithoutFeedback>

  );
};

export default WalletScreen;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e3dc95',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentWrapper: {
    width: '90%',
    maxWidth: 400,
    alignItems: 'center',
    gap: 40,
  },
  logoContainer: {
    width: '60%',
    alignItems:'center',
    aspectRatio: 4, 
    justifyContent: 'center',
  },
  logoImage: {
    width: 124,
    height: '100%',
  },
  graphicWrapper: {
    width: '50%',
    aspectRatio: 1, // square container for the image
    justifyContent: 'center',
  },
  graphicImage: {
    width: '100%',
    height: '100%',
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  dotSmall: {
    width: 8,
    height: 6,
    borderRadius: 4,
    backgroundColor: '#04080b',
  },
  dotLong: {
    width: 40,
    height: 6,
    borderRadius: 4,
    backgroundColor: '#04080b',
  },
  textButtonWrapper: {
    width: '100%',
    alignItems: 'center',
    gap: 32,
  },
  textGroup: {
    gap: 12,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#04080b',
    textAlign: 'center',
    lineHeight: 32,
  },
  subtitle: {
    fontSize: 16,
    color: '#04080b',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 10,
  },
  buttonGroup: {
    width: '100%',
    gap: 16,
  },
  signUpButton: {
    backgroundColor: '#007337',
    height: 48,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  signUpText: {
    color: '#ffffff',
    fontSize: 16,
    lineHeight: 20,
    fontWeight: '600',
  },
  loginButton: {
    height: 48,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#007337',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white'
  },
  loginText: {
    color: '#007337',
    fontSize: 16,
    lineHeight: 20,
    fontWeight: '600',
  },
});
