import images from '@/assets/images/images';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { getUserDetails } from '../api/services/userService';
import { NegativePriceChange, PositivePriceChange } from './Icons';

const tabs = ['All Assets', 'Crypto', 'Fiat'];

const assetIcons: Record<string, any> = {
  btc: images.bitcoin,
  eth: images.ethereum,
  sol: images.solana,
  usdt: images.usdt,
  usdc: images.usdc,
  ngnb: images.naira,
};

const AssetTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [isBalanceHidden, setIsBalanceHidden] = useState(false);
  const [assets, setAssets] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const response = await getUserDetails();
        const balances = response.data.portfolio.balances;
        const prices = response.data.market.prices;
        const changes = response.data.market.priceChanges10Min;

        const assetList = Object.keys(balances).map((symbol) => {
          const bal = balances[symbol];
          const lowerSymbol = symbol.toLowerCase();
          const change = changes?.[symbol];
          return {
            name: symbol,
            symbol,
            amount: bal.balance,
            price: prices?.[symbol] ? `$ ${prices[symbol].toFixed(2)}` : "$ 0.00",
            priceChange: change?.percentageChange || 0,
            type: symbol === "NGNB" ? "fiat" : "crypto",
            icon: assetIcons[lowerSymbol] || images.walletIcon,
            color: lowerSymbol === 'ngnb' ? '#008751' : '#ccc',
          };
        });

        setAssets(assetList);
      } catch (err) {
        console.error("Failed to fetch dashboard:", err);
      }
    };

    fetchAssets();
  }, []);

  const getFilteredAssets = () => {
    switch (activeTab) {
      case 1:
        return assets.filter(a => a.type === 'crypto');
      case 2:
        return assets.filter(a => a.type === 'fiat');
      default:
        return assets;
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
                {asset.priceChange < 0 ? <NegativePriceChange /> : asset.priceChange > 0 ? <PositivePriceChange /> : null}
                <Text style={[
                  styles.assetValue,
                  asset.priceChange < 0 ? { color: '#FF3B3B' } :
                  asset.priceChange === 0 ? { color: "#868B90" } :
                  { color: "#06C270" }
                ]}>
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
