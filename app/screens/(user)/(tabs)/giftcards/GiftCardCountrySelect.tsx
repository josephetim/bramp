// screens/CountrySelect.tsx

import { GoBack } from '@/app/components/Icons';
import images from '@/assets/images/images';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

export default function CountrySelectScreen() {
  const { headerTitle = 'Adidas', headerImage = 'https://placehold.co/36x24' } = useLocalSearchParams<{
    headerTitle?: string;
    headerImage?: string;

  }>();

  function CountryCard({ name, bgColor, sign, image, symbol, countryName }: { name: string; bgColor: string; image: any; symbol: string, sign: string, countryName: string }) {
  return (
    <TouchableOpacity onPress={() => handleCountrySelect(image, symbol, sign, countryName)} style={styles.card}>
      <Image source={image} width={64} height={48} style={[styles.flagBox, { backgroundColor: bgColor }]} />
      <Text style={styles.cardText}>{name}</Text>
    </TouchableOpacity>
  );
}

 const handleCountrySelect = (image: string, symbol: string, sign: string, countryName: string) => {
    router.push({pathname: '/screens/giftcards/GiftCardDetailsScreen', params: {headerTitle, headerImage, countryImage: image, currency: symbol, currencySign: sign, countryName}})
  }
  return (
    <View style={styles.container}>
      {/* Header Row */}
      <View style={styles.headerRow}>
        <GoBack/>

        <View style={styles.headerInfo}>
          <Image source={headerImage} style={styles.headerImage} />
          <Text style={styles.headerText}>{headerTitle}</Text>
        </View>

        <View style={styles.empty} />
      </View>

      {/* Progress Bar */}
      <View style={styles.progressBarContainer}>
        <View style={[styles.progressSegment, { flex: 1, backgroundColor: '#0A5' }]} />
        <View style={[styles.progressSegment, { width: 80, backgroundColor: '#0A5' }]} />
        <View style={[styles.progressSegment, { flex: 1, backgroundColor: '#D9F4E4' }]} />
        <View style={[styles.progressSegment, { flex: 1, backgroundColor: '#D9F4E4' }]} />
        <View style={[styles.progressSegment, { flex: 1, backgroundColor: '#D9F4E4' }]} />
      </View>

      {/* Instructions */}
      <View style={styles.instructions}>
        <Text style={styles.instructionTitle}>Country</Text>
        <Text style={styles.instructionSubtitle}>Select the gift card’s country</Text>
      </View>

      {/* Country Options */}
      <View style={styles.optionsRow}>
        <CountryCard name="US" bgColor="red" image={images.usa} countryName="US" sign="$" symbol='USD'/>
        <CountryCard name="UK" bgColor="blue" image={images.uk} countryName="UK" sign="£" symbol='GBP'/>
        <CountryCard name="Canada" bgColor="crimson" sign= "C$" countryName="CANADA" image={images.canada} symbol='CAD'/>
      </View>
    </View>
  );
}



const styles = StyleSheet.create({
  container: {
    width: width * 0.9,
    alignSelf: 'center',
    padding: 16,
    gap: 24,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 24,
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 999,
    borderWidth: 0.5,
    borderColor: '#0A0A0A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleInner: {
    width: 6,
    height: 10,
    backgroundColor: '#0A0A0A',
  },
  headerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerImage: {
    width: 36,
    height: 24,
    borderRadius: 4,
    borderWidth: 0.2,
    borderColor: '#E4E4E7',
  },
  headerText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#0A0A0A',
    fontFamily: 'Geist',
  },
  empty: {
    width: 24,
    height: 24,
  },
  progressBarContainer: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  progressSegment: {
    height: 2,
    borderRadius: 80,
  },
  instructions: {
    gap: 8,
  },
  instructionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0A0A0A',
    fontFamily: 'Geist',
  },
  instructionSubtitle: {
    fontSize: 16,
    color: '#0A0A0A',
        fontWeight: '400',

    fontFamily: 'Geist',
  },
  optionsRow: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
  },
  card: {
    flex: 1,
    padding: 16,
    backgroundColor: '#FAFAFA',
    borderRadius: 12,
    alignItems: 'center',
    gap: 12,
    borderColor: '#E4E4E7',
    borderWidth: 0.5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  flagBox: {
    width: 64,
    height: 48,
    borderRadius: 6,
  },
  cardText: {
    fontSize: 16,
    color: '#0A0A0A',
    fontFamily: 'Geist',
  },
});
