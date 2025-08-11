import images from '@/assets/images/images';
import { router } from 'expo-router';
import React, { useRef } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  PanResponder,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View
} from 'react-native';

const { width: SCREEN_WIDTH, height } = Dimensions.get('window');

const CryptoScreen = () => {

  const pan = useRef(new Animated.ValueXY()).current;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) => {
        return Math.abs(gesture.dx) > 20;
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx < -20) {
          // Swiped Left
          router.push('/screens/OnboardingII');
        }
      },
    })
  ).current;


  const handleTap = (evt: any) => {
    const x = evt.nativeEvent.locationX;
    if (x < SCREEN_WIDTH / 2) {
      // Left tap — go back or stay
      console.log('Tapped left');
    } else {
      // Right tap — go forward
      router.push('/screens/OnboardingII');
    }
  };

  return (
    <TouchableWithoutFeedback onPress={handleTap}>
          <View
      style={[styles.container ]}
      {...panResponder.panHandlers}
    >
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      <View style={styles.innerContainer}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          <Image
            source={images.logoWText}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>

        {/* Graphics */}
        <View style={styles.graphicWrapper}>
          <Image
            source={images.financialLiteracy}
            style={styles.graphicImage}
            resizeMode="contain"
          />
        </View>

        {/* Dots */}
        <View style={styles.dotsContainer}>
          <View style={styles.activeDot} />
          <View style={styles.inactiveDot} />
          <View style={styles.inactiveDot} />
        </View>

        {/* Text Section */}
        <View style={styles.textSection}>
          <Text style={styles.headerText}>Buy Crypto Instantly</Text>
          <Text style={styles.subText}>
            Use local payments like bank transfer or mobile money.
          </Text>
        </View>

        {/* Buttons */}
        <View style={styles.buttonGroup}>
          <TouchableOpacity
            style={styles.whiteButton}
            onPress={() => router.push('/screens/OnboardingII')}
          >
            <Text style={styles.whiteButtonText}>Next</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.outlineButton}
            onPress={() => router.push('/screens/SignUp')}
          >
            <Text style={styles.outlineButtonText}>Skip</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
    </TouchableWithoutFeedback>

  );
};

export default CryptoScreen;



const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#007337',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 24,
  
  },
  innerContainer: {
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
    gap: 32,
  },
  logoContainer: {
    width: '60%',
    alignItems :'center',
    aspectRatio: 3, // Adjust depending on your logo's shape
    marginBottom: 16,
  },
  logoImage: {
    width: 124,
    height: '100%',
  },
  graphicWrapper: {
    width: '50%',
    aspectRatio: 1,
    marginBottom: 16,
  },
  graphicImage: {
    width: '100%',
    height: '100%',
  },
  dotsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  activeDot: {
    width: 32,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'white',
  },
  inactiveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'white',
    opacity: 0.6,
  },
  textSection: {
    alignItems: 'center',
    marginBottom: 10,
    paddingHorizontal: 12,
  },
  headerText: {
    fontSize: 26,
    fontWeight: '600',
    color: 'white',
    textAlign: 'center',
    marginBottom: 12,
  },
  subText: {
    fontSize: 18,
    color: 'white',
    textAlign: 'center',
    lineHeight: 24,
  },
  buttonGroup: {
    width: '100%',
    gap: 20,
  },
  whiteButton: {
    height: 48,
    backgroundColor: 'white',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  whiteButtonText: {
    color: '#04080b',
    fontSize: 16,
    fontWeight: '500',
  },
  outlineButton: {
    height: 48,
    borderRadius: 30,
    borderColor: 'white',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  outlineButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
});
