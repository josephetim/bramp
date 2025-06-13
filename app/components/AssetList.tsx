import images from '@/assets/images/images';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NegativePriceChange, PositivePriceChange } from './Icons';

const tabs = ['All Assets', 'Crypto', 'Fiat'];

const Assets = [
  { name: "Bitcoin", symbol: "BTC", price: "$ 103,058.64", priceChange: 4.65, type: "crypto", color: "#f7931a", icon: images.bitcoin, amount: '10' },
  { name: "Ethereum", symbol: "ETH", price: "$ 2,562", priceChange: 0.5, type: "crypto", color: "#627eea", icon: images.ethereum, amount: '3'  },
  { name: "Naira", symbol: "NGNB", price: "₦ 1,600", priceChange: 0, type: "fiat", color: "#008751", icon: images.naira , amount: '10,000' },
  { name: "Solana", symbol: "SOL", price: "$ 167.4", priceChange: -0.94, type: "crypto", color: "#9945ff", icon: images.solana, amount: '0'  },
  { name: "USD Tether", symbol: "USDT", price: "$ 1", priceChange: 0, type: "crypto", color: "#26a17b", icon: images.usdt , amount: '100'  },
  { name: "USD Coin", symbol: "USDC", price: "$ 1", priceChange: 0, type: "crypto", color: "#2775ca", icon: images.usdc , amount: '10'  },
  { name: "USD Tether", symbol: "USDT", price: "$ 1", priceChange: 0, type: "crypto", color: "#26a17b", icon: images.usdt },
  { name: "Ethereum", symbol: "ETH", price: "$ 2,562", priceChange: 0.5, type: "crypto", color: "#627eea", icon: images.ethereum , amount: '3'  },
];

const AssetTabs = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [isBalanceHidden, setIsBalanceHidden] = useState(false);
  const router = useRouter();

  const getFilteredAssets = () => {
    switch (activeTab) {
      case 1:
        return Assets.filter(a => a.type === 'crypto');
      case 2:
        return Assets.filter(a => a.type === 'fiat');
      default:
        return Assets;
    }
  };

  

  return (
    <View style={styles.container}>
      <View style={styles.tabRow}>
        {tabs.map((tab, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.tabItem, activeTab === i && styles.activeTab]}
            onPress={() => setActiveTab(i)}
          >
            <Text style={[styles.tabText, activeTab === i && styles.activeTabText]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={getFilteredAssets()}
        keyExtractor={(item, index) => index.toString()}
        style={styles.assetList}
        contentContainerStyle={{ paddingBottom: 16 }}
        renderItem={({ item: asset }) => (
          <TouchableOpacity
            style={styles.assetItem}
            onPress={() => router.push({ pathname: '/screens/wallet/AssetWallet', params: asset })}
          >
            <View style={styles.assetLeft}>
              <View style={[styles.coinIcon, { backgroundColor: asset.color }]}>
                <Image source={asset.icon} style={{ width: 40, height: 40 }} />
              </View>
              <View>
                <Text style={styles.assetName}>{asset.name}</Text>
                <Text style={styles.assetSymbol}>{asset.symbol}</Text>
              </View>
            </View>
            <View>
              <Text style={styles.assetAmount}>
                {isBalanceHidden ? "******" + asset.symbol : asset.price}
              </Text>
              <View style={styles.assetValueRow}>
               {asset.priceChange < 0 ? <NegativePriceChange /> : asset.priceChange === 0 ? null : <PositivePriceChange />}
                <Text style={[styles.assetValue, asset.priceChange < 0 ? {color: '#FF3B3B'} : asset.priceChange === 0 ? {color: "#868B90"} : {color: "#06C270"}]}>
                    {asset.priceChange + "%"}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default AssetTabs;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingVertical: 16,
    paddingHorizontal: 8,
  },
  tabRow: {
    flexDirection: 'row',
    gap: 24,
    marginBottom: 16,
    borderBottomWidth: 0.2,
    borderColor: '#868b90',
  },
  tabItem: {
    paddingBottom: 8,
  },
  activeTab: {
    borderBottomWidth: 1,
    borderColor: '#007337',
  },
  tabText: {
    fontSize: 14,
    color: '#04080b',
  },
  activeTabText: {
    color: '#007337',
  },
  assetList: {
 
    paddingBottom: 30
  },
  assetItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    alignItems: 'center',
  },
  assetLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  coinIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  assetName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#04080b',
  },
  assetSymbol: {
    fontSize: 12,
    color: '#868b90',
  },
  assetAmount: {
    fontSize: 16,
    color: '#04080b',
    textAlign: 'right',
    fontWeight: 'bold'
  },
  assetValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    justifyContent: 'flex-end',
  },
  assetIcon: {
    width: 12,
    height: 12,
  },
  assetValue: {
    fontSize: 14,
    color: '#868b90',
  },
});
