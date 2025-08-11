import { getBalance } from '@/app/api/services/walletService'; // Adjust import path as needed
import images from '@/assets/images/images';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { getUserDetails } from '../api/services/userService';
import { NegativePriceChange, PositivePriceChange } from './Icons';

const tabs = ['All Assets', 'Crypto', 'Fiat'];

// Asset list view types
export type AssetListViewType = 'priceChange' | 'balance';

const assetIcons: Record<string, any> = {
  btc: images.bitcoin,
  eth: images.ethereum,
  sol: images.solana,
  usdt: images.usdt,
  usdc: images.usdc,
  ngnb: images.naira,
  bnb: images.bnb,
  matic: images.polygon,
  avax: images.avalanche
};

// Mapping for balance API field names
const balanceFieldMapping: Record<string, { balance: string; usd: string }> = {
  'BTC': { balance: 'btcBalance', usd: 'btcBalanceUSD' },
  'ETH': { balance: 'ethBalance', usd: 'ethBalanceUSD' },
  'SOL': { balance: 'solBalance', usd: 'solBalanceUSD' },
  'USDT': { balance: 'usdtBalance', usd: 'usdtBalanceUSD' },
  'USDC': { balance: 'usdcBalance', usd: 'usdcBalanceUSD' },
  'NGNB': { balance: 'ngnbBalance', usd: 'ngnbBalanceUSD' },
  'BNB': { balance: 'bnbBalance', usd: 'bnbBalanceUSD' },
  'MATIC': { balance: 'maticBalance', usd: 'maticBalanceUSD' },
  'AVAX': { balance: 'avaxBalance', usd: 'avaxBalanceUSD' }
};

interface AssetTabsProps {
  viewType?: AssetListViewType; // New prop to control view type
}

const AssetTabs: React.FC<AssetTabsProps> = ({ viewType = 'priceChange' }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [isBalanceHidden, setIsBalanceHidden] = useState(false);
  const [assets, setAssets] = useState<any[]>([]);
  const [balanceData, setBalanceData] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        if (viewType === 'priceChange') {
          await fetchAssetsWithPriceChange();
        } else {
          await fetchAssetsWithBalance();
        }
      } catch (err) {
        console.error("Failed to fetch asset data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [viewType]);

  const fetchAssetsWithPriceChange = async () => {
    try {
      const response = await getUserDetails();
      const balances = response.data.portfolio.balances;
      const prices = response.data.market.prices;
      const changes = response.data.market.priceChanges12h;
      
      const assetListRaw = Object.keys(balances).map((symbol) => {
        const bal = balances[symbol];
        const lowerSymbol = symbol.toLowerCase();
        const change = changes?.[symbol];
        return {
          name: symbol,
          symbol,
          code: symbol,
          amount: bal.balance,
          price: prices?.[symbol] ? `$ ${prices[symbol].toFixed(2)}` : "$ 0.00",
          priceChange: change?.percentageChange || 0,
          type: symbol === "NGNB" ? "fiat" : "crypto",
          icon: assetIcons[lowerSymbol] || images.walletIcon,
          color: lowerSymbol === 'ngnb' ? '#008751' : '#ffffff',
        };
      });
      
      // Put NGNB first if it exists
      const ngnbAsset = assetListRaw.find(asset => asset.symbol === 'NGNB');
      const otherAssets = assetListRaw.filter(asset => asset.symbol !== 'NGNB');
      const assetList = ngnbAsset ? [ngnbAsset, ...otherAssets] : otherAssets;
      
      setAssets(assetList);
    } catch (err) {
      console.error("Failed to fetch assets with price change:", err);
    }
  };

  const fetchAssetsWithBalance = async () => {
    try {
      // Get user details for basic asset info
      const userResponse = await getUserDetails();
      const balances = userResponse.data.portfolio.balances;
      
      // Get all balance types we need
      const balanceTypes = Object.keys(balances).reduce((acc, symbol) => {
        const mapping = balanceFieldMapping[symbol];
        if (mapping) {
          acc.push(mapping.balance, mapping.usd);
        }
        return acc;
      }, [] as string[]);
      
      // Fetch balance data
      const balanceResponse = await getBalance({ types: balanceTypes });
      setBalanceData(balanceResponse);
      
      const assetListRaw = Object.keys(balances).map((symbol) => {
        const lowerSymbol = symbol.toLowerCase();
        const mapping = balanceFieldMapping[symbol];
        
        const tokenBalance = mapping ? balanceResponse[mapping.balance] || 0 : 0;
        const usdBalance = mapping ? balanceResponse[mapping.usd] || 0 : 0;
        
        return {
          name: symbol,
          symbol,
          code: symbol,
          amount: tokenBalance,
          tokenBalance: tokenBalance,
          usdBalance: usdBalance,
          type: symbol === "NGNB" ? "fiat" : "crypto",
          icon: assetIcons[lowerSymbol] || images.walletIcon,
          color: lowerSymbol === 'ngnb' ? '#008751' : '#ffffff',
        };
      });
      
      // Put NGNB first if it exists
      const ngnbAsset = assetListRaw.find(asset => asset.symbol === 'NGNB');
      const otherAssets = assetListRaw.filter(asset => asset.symbol !== 'NGNB');
      const assetList = ngnbAsset ? [ngnbAsset, ...otherAssets] : otherAssets;
      
      setAssets(assetList);
    } catch (err) {
      console.error("Failed to fetch assets with balance:", err);
    }
  };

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

  const formatBalance = (balance: number, symbol: string) => {
    if (isBalanceHidden) {
      return "******" + symbol;
    }
    
    // Format based on balance size
    if (balance >= 1000000) {
      return (balance / 1000000).toFixed(2) + "M";
    } else if (balance >= 1000) {
      return (balance / 1000).toFixed(2) + "K";
    } else if (balance >= 1) {
      return balance.toFixed(4);
    } else {
      return balance.toFixed(6);
    }
  };

  const formatUSD = (usdValue: number) => {
    if (isBalanceHidden) {
      return "$ ******";
    }
    return `$ ${usdValue.toFixed(2)}`;
  };

  const renderAssetItem = ({ item: asset }: { item: any }) => (
    <TouchableOpacity
      style={styles.assetItem}
      onPress={() => router.push({ pathname: '/screens/home/AssetWallet', params: asset })}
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
        {viewType === 'priceChange' ? (
          // Price change view (original)
          <>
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
          </>
        ) : (
          // Balance view (new)
          <>
            <Text style={styles.assetAmount}>
              {formatBalance(asset.tokenBalance || 0, asset.symbol)}
            </Text>
            <Text style={styles.assetValue}>
              {formatUSD(asset.usdBalance || 0)}
            </Text>
          </>
        )}
      </View>
    </TouchableOpacity>
  );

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

      {loading ? (
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading assets...</Text>
        </View>
      ) : (
        <FlatList
          data={getFilteredAssets()}
          keyExtractor={(item, index) => `${item.symbol}-${index}`}
          style={styles.assetList}
          contentContainerStyle={{ paddingBottom: 16 }}
          renderItem={renderAssetItem}
        />
      )}
    </View>
  );
};

export default AssetTabs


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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    color: '#868B90',
    fontSize: 16,
  },
});
