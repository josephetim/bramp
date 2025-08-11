import images from '@/assets/images/images';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useState } from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { gradientList } from '../utils/colors/gradientColors';
import { DollarSign } from './Icons';

const { width } = Dimensions.get('window');

type UtilityBalanceCardProps = {
  nairaAmount: string,
  usdAmount: string
};

const UtilityBalanceCard: React.FC<UtilityBalanceCardProps> = ({ nairaAmount, usdAmount }) => {
  const [balanceHidden, setIsBalanceHidden] = useState(false);
  const [bgGradient, setBgGradient] = useState<[string, string]>(['#000', '#111']); // fallback default

  const getRandomGradient = (): [string, string] => {
    return gradientList[Math.floor(Math.random() * gradientList.length)];
  };

  useEffect(() => {
    setBgGradient(getRandomGradient());
  }, []);

  return (
    <LinearGradient
      colors={bgGradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <View>
        <View style={styles.firstContainer}>
          <Image style={styles.nairaIcon} source={images.naira} />
          <Text style={styles.headerText}>NGNB Balance</Text>
          <TouchableOpacity onPress={() => setIsBalanceHidden(!balanceHidden)}>
            <Image
              style={styles.eyeIcon}
              source={balanceHidden ? images.showPassword : images.hide}
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.nairaValue}>
          {balanceHidden ? "*****" : nairaAmount}
          <Text style={{ fontWeight: '300' }}> NGNB</Text>
        </Text>

        <View style={styles.usdRow}>
          <DollarSign color='white' small />
          <Text style={styles.dollarValue}>{balanceHidden ? "*****" : usdAmount}</Text>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  card: {
    width: width * 0.9,
    height: 112,
    borderRadius: 20,
    padding: 16,
  },
  nairaIcon: {
    width: 18,
    height: 18,
    marginRight: 4,
  },
  eyeIcon: {
    width: 18,
    height: 18,
    tintColor: 'white',
  },
  headerText: {
    fontFamily: 'Geist',
    fontSize: 14,
    color: 'white',
    marginRight: 8,
    fontWeight: '400',
  },
  firstContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  nairaValue: {
    fontSize: 32,
    fontWeight: '400',
    lineHeight: 45,
    color: 'white',
    marginTop: 6,
  },
  usdRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  dollarValue: {
    fontFamily: 'Geist',
    fontSize: 18,
    fontWeight: '400',
    lineHeight: 21,
    color: 'white',
    marginLeft: 4,
  },
});

export default UtilityBalanceCard;
