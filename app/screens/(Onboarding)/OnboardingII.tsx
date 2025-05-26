import images from '@/assets/images/images';
import { router } from 'expo-router';
import React, { useRef } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  PanResponder,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width, height } = Dimensions.get('window');

const OnboardingScreen: React.FC = () => {
  const pan = useRef(new Animated.ValueXY()).current;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return Math.abs(gestureState.dx) > 20;
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx > 50) {
          // Swiped right – Go to previous screen
          router.push('/screens/OnboardingI');
        } else if (gesture.dx < -50) {
          // Swiped left – Go to next screen
          router.push('/screens/OnboardingIII');
        }
      },
    })
  ).current;

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
      {...panResponder.panHandlers}
    >
      <View style={styles.contentWrapper}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          <Image
            source={images.logoWText}
            resizeMode="contain"
            style={styles.logoImage}
          />
        </View>

        {/* Illustration */}
        <View style={styles.illustration}>
          <Image
            source={images.financialLiteracy}
            resizeMode="contain"
            style={styles.illustrationImage}
          />
        </View>

        {/* Dots */}
        <View style={styles.dots}>
          <View style={styles.dotSmall} />
          <View style={styles.dotLarge} />
          <View style={styles.dotSmall} />
        </View>

        {/* Text Section */}
        <View style={styles.textBlock}>
          <Text style={styles.heading}>Trade Gift Cards with Ease</Text>
          <Text style={styles.subheading}>
            Buy or sell popular gift cards for cash or crypto
          </Text>
        </View>

        {/* Buttons */}
        <View style={styles.buttons}>
          <TouchableOpacity
            style={styles.nextBtn}
            onPress={() => router.push('/screens/OnboardingIII')}
          >
            <Text style={styles.nextBtnText}>Next</Text>
          </TouchableOpacity>
          <TouchableOpacity  onPress={() => router.push('/screens/SignUp')} style={styles.skipBtn}>
            <Text style={styles.skipBtnText}>Skip</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default OnboardingScreen;



const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#c1aaef',
    justifyContent: 'center',
    paddingVertical: height * 0.07, // relative vertical padding
    paddingHorizontal: width * 0.06, // relative horizontal padding
  },
  contentWrapper: {
    width: '100%',
    alignItems: 'center',
    gap: height * 0.06, // vertical gap scaled by screen height
  },
  logoContainer: {
    width: '60%',
    alignItems:"center",
    aspectRatio: 3, // controls height by width (adjust as per logo)
    justifyContent: 'center',
  },
  logoImage: {
    width: 124,
    height: '100%',
  },
  illustration: {
    width: '75%',
    aspectRatio: 1, // square container that scales
  },
  illustrationImage: {
    width: '100%',
    height: '100%',
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dotSmall: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#0f0227',
  },
  dotLarge: {
    width: 32,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#0f0227',
  },
  textBlock: {
    width: '100%',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 10,
  },
  heading: {
    textAlign: 'center',
    color: '#0f0227',
    fontSize: Math.min(28, width * 0.065),
    fontWeight: '600',
    lineHeight: 34,
  },
  subheading: {
    textAlign: 'center',
    color: '#0f0227',
    fontSize: Math.min(20, width * 0.045),
    fontWeight: '400',
    lineHeight: 24,
  },
  buttons: {
    width: '100%',
    gap: 16,
  },
  nextBtn: {
    height: 48,
    backgroundColor: '#0f0227',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#0f0227',
    borderWidth: 1,
  },
  nextBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '400',
  },
  skipBtn: {
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#0f0227',
    borderWidth: 1,
  },
  skipBtnText: {
    color: '#0f0227',
    fontSize: 16,
    fontWeight: '400',
  },
});
