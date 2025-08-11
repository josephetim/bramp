// GradientCard.tsx
import images from '@/assets/images/images';
import { LinearGradient } from 'expo-linear-gradient';
import React, { ReactNode } from 'react';
import { Dimensions, Image, StyleSheet, View } from 'react-native';
import { useRandomGradientForScreen } from '../hooks/useRandomGradientForScreen';

const { width } = Dimensions.get('window');

type GradientCardProps = {
  children?: ReactNode;
  backgroundImage?: boolean;
  screen: 'home' | 'assetWallet'; // Make this required
};

const GradientCard: React.FC<GradientCardProps> = ({ screen, children, backgroundImage }) => {
  const gradient = useRandomGradientForScreen(screen);

  return (
    <LinearGradient
      colors={gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <View style={styles.content}>{children}</View>
      {backgroundImage && (
        <Image source={images.cryptoWalletsTransparent} style={styles.image} />
      )}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  card: {
    width: width * 0.9,
    height: 112,
    borderRadius: 20,
    paddingTop: 21,
    paddingLeft: 16,
    marginVertical: 20,
  },
  cardText: {
    color: 'white',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8.5,
  },
  image: {
    position: 'absolute',
    height: 80,
    width: 80,
    right: 16,
    top: 16
  },
  content : {
    
  }
});

export default GradientCard;
