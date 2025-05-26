import React from 'react';
import { View, Text, StyleSheet, Dimensions, ScrollView, Image } from 'react-native';
import Images from '@/assets/images/images';


const { width } = Dimensions.get('window');

const images = {
  bitcoin: Images.bitcoin,
  ethereum: Images.ethereum,
  solana: Images.solana,
  naira: Images.naira,
};

const MarketRates = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.cardWrapper}>
        <Text style={styles.sectionTitle}>Market Rates</Text>

        <RateRow
          title="Bitcoin"
          symbol="BTC"
          icon= {images.bitcoin}
          color="#f7931a"
          price="$103,058.64"
          change="4.65%"
          changeColor="#06c170"
        />

        <RateRow
          title="Ethereum"
          symbol="ETH"
          icon= {images.ethereum}
          color="#627eea"
          price="$2,562"
          change="0.5%"
          changeColor="#06c170"
        />

        <RateRow
          title="Naira"
          symbol="NGNB"
          icon= {images.naira}
          color="#007337"
          price="₦1,600"
          change="0%"
          changeColor="#868b90"
        />

        <RateRow
          title="Solana"
          symbol="SOL"
          icon= {images.solana}
          color="#232323"
          price="$167.40"
          change="..."
          changeColor="#06c170"
        />
      </View>
    </ScrollView>
  );
};

const RateRow = ({ title, symbol, icon, color, price, change, changeColor }: any) => (
  <View style={styles.rowContainer}>
    <View style={styles.coinInfo}>
      <Image
                  source={icon}
                  style={{width: 40, height: 40}}
                />
      <View style={styles.textContainer}>
        <Text style={styles.coinTitle}>{title}</Text>
        <Text style={styles.coinSymbol}>{symbol}</Text>
      </View>
    </View>
    <View style={styles.priceInfo}>
      <Text style={styles.coinPrice}>{price}</Text>
      <Text style={[styles.coinChange, { color: changeColor }]}>{change}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#ffffff',
  },
  cardWrapper: {
    width: '100%',
    gap: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#04080b',
    marginBottom: 20,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  coinInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  textContainer: {
    marginLeft: 10,
  },
  coinTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#04080b',
  },
  coinSymbol: {
    fontSize: 14,
    fontWeight: '300',
    color: '#04080b',
  },
  priceInfo: {
    alignItems: 'flex-end',
  },
  coinPrice: {
    fontSize: 16,
    fontWeight: '500',
    color: '#04080b',
  },
  coinChange: {
    fontSize: 14,
    fontWeight: '300',
  },
});

export default MarketRates;
