import { DollarSign } from '@/app/components/Icons';
import ModalFlowController from '@/app/components/ModalFlowController';
import images from '@/assets/images/images';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { responsiveFontSize as rf, responsiveWidth as rw } from 'react-native-responsive-dimensions';

const Wallet = () => {
  const [isBalanceHidden, setIsBalanceHidden] = useState(false);
  const [activeTab, setActiveTab] = useState(0); // 0: All Assets, 1: Crypto, 2: Fiat
    const [modalActionType, setModalActionType] = useState<string | null>(null);
  
  
    const openModalFlow = (actionType: string) => {
      setModalActionType(actionType);
  
    };
    
    const closeModalFlow = () => {
      setModalActionType(null);
  
    };


  const QuickLinks = [
    { name: "Deposit", image: images.deposit, onPress: () => openModalFlow("Deposit"), index: '1' },
    { name: "Transfer", image: images.transferIcon, onPress: () => openModalFlow("Transfer"), index: '2' },
    { name: "Swap", image: images.sell, onPress: () => openModalFlow("Swap"), index: '3' },
    { name: "History", image: images.history, onPress: () => openModalFlow("History"), index: '4' }
  ];

  const Assets = [
    {name: "Bitcoin", symbol: "BTC", price: "0 BTC", amount: "$0", type: "crypto", color: "#f7931a", icon: images.bitcoin}, 
    {name: "Ethereum", symbol: "ETH", price: "0 ETH", amount: "$0", type: "crypto", color: "#627eea", icon: images.ethereum},
    {name: "Naira", symbol: "NGNB", price: "0 NGNB", amount: "$0", type: "fiat", color: "#008751", icon: images.naira},
    {name: "Solana", symbol: "SOL", price: "0 SOL", amount: "$0", type: "crypto", color: "#9945ff", icon: images.solana},
    {name: "USD Tether", symbol: "USDT", price: "0 USDT", amount: "$0", type: "crypto", color: "#26a17b", icon: images.usdt},
    {name: "USD Coin", symbol: "USDC", price: "0 USDC", amount: "$0", type: "crypto", color: "#2775ca", icon: images.usdc}
  ];

  const tabs = ['All Assets', 'Crypto', 'Fiat'];

  // Filter assets based on active tab
  const getFilteredAssets = () => {
    switch(activeTab) {
      case 0: // All Assets
        return Assets;
      case 1: // Crypto
        return Assets.filter(asset => asset.type === 'crypto');
      case 2: // Fiat
        return Assets.filter(asset => asset.type === 'fiat');
      default:
        return Assets;
    }
  };

  const filteredAssets = getFilteredAssets();

  const {width, height} = Dimensions.get("window")
  
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {modalActionType && (
      <ModalFlowController
        actionType={modalActionType}
        visible={true}
        onClose={closeModalFlow}
        closeModalFlow={closeModalFlow}
      />
    )}
      <View style={styles.section}>
        <Text style={styles.title}>Wallet</Text>
        <View style={styles.balanceCard}>
          <View style={styles.balanceRow}>
            <View style={styles.balanceContainer}>
              <View style={styles.logoBox}>
               <DollarSign />
              </View>
              <Text style={styles.balanceText}>{isBalanceHidden ? "******":'0.00'}</Text>
            </View>
            <View style={styles.eyeIcon}>
              <TouchableOpacity onPress={() => setIsBalanceHidden(!isBalanceHidden)}>
                <Image style={{width: 24, height: 24}} source={isBalanceHidden ? images.showPassword : images.hide} />
              </TouchableOpacity>
            </View>
          </View>
          <Text style={styles.subText}>Total Portfolio Balance</Text>
        </View>
      </View>

       <View style={styles.actionRow}>
                 {QuickLinks.map((link) => (
                   <TouchableOpacity onPress={link.onPress} key={link.index} style={styles.actionColumn}>
                     <View style={styles.actionIconWrapper}>
                     <Image 
                   style={{width: 24, height: 24}}
                     source={link.image}
                   />
                     </View>
                     <Text style={styles.actionLabel}>{link.name}</Text>
                   </TouchableOpacity>
                 ))}
               </View>
      {/* <WalletQuickLinks  /> */}

      <View style={styles.assetsSection}>
        <View style={styles.tabRow}>
          {tabs.map((tab, i) => (
            <TouchableOpacity
              style={[styles.tabItem, activeTab === i && styles.activeTab]}
              key={i}
              onPress={() => setActiveTab(i)}
            >
              <Text
                style={[styles.tabText, activeTab === i && styles.activeTabText]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {filteredAssets.map((asset, index) => (
          <TouchableOpacity onPress={() => router.push({pathname: "/screens/wallet/AssetWallet", params: asset})} style={styles.assetItem} key={index}>
            <View style={styles.assetLeft}>
              <View style={[styles.coinIcon, { backgroundColor: asset.color }]} >
                <Image source={asset.icon} style={{width: 40, height: 40}} />
              </View>
              <View style={styles.coinTextGroup}>
                <Text style={styles.assetName}>{asset.name}</Text>
                <Text style={styles.assetSymbol}>{asset.symbol}</Text>
              </View>
            </View>
            <View style={styles.assetRight}>
              <Text style={styles.assetAmount}>{isBalanceHidden ? "******" +asset.symbol: asset.price}</Text>
              <View style={styles.assetValueRow}>
                <Image source={images.dollarSign} style={styles.assetIcon} />
                <Text style={styles.assetValue}>{isBalanceHidden ? "******":asset.amount.replace('$', '')}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('screen').width;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    paddingTop: 50,
    height: "100%",
    alignItems: 'center',
  },
  section: {
    backgroundColor: "#FFFFFF",
    width: '100%',
    marginBottom: 24,
  },
  title: {
    color: '#04080b',
    fontSize: 20,
    fontWeight: '500',
    marginBottom: 8,
  },
  balanceCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#ccc',
    padding: 16,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  balanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoBox: {
    width: 32,
    height: 32,
    backgroundColor: 'transparent',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerLogo: {
    width: 16,
    height: 28,
    backgroundColor: '#04080b',
  },
  balanceText: {
    fontSize: 40,
    color: '#04080b',
  },
  eyeIcon: {
    width: 24,
    height: 24,
    backgroundColor: 'transparent',
    position: 'relative',
  },
  eyeBar: {
    width: 22,
    height: 14,
    backgroundColor: '#04080b',
    position: 'absolute',
    top: 5,
    left: 1,
  },
  subText: {
    color: '#04080b',
    fontSize: 14,
    marginTop: 8,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 24,
  },
  actionItem: {
    width: 65,
    alignItems: 'center',
  },
    actionsRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    actionColumn: {
      width: rw(15),
      alignItems: 'center',
    },
    actionIconWrapper: {
      padding: rw(3),
      backgroundColor: '#007337',
      borderRadius: rw(50),
      borderWidth: 0.2,
      borderColor: '#cfd1d3',
      marginBottom: rw(1),
    },
    actionIcon: {
      width: rw(6),
      height: rw(6),
      backgroundColor: '#007337',
    },
    actionLabel: {
      fontSize: rf(1.8),
      color: '#04080b',
    },

  innerActionIcon: {
    width: 24,
    height: 24,
    backgroundColor: '#fff',
  },

  assetsSection: {
    width: '100%',

    paddingVertical: 16,
    paddingHorizontal: 8,
    backgroundColor: "fff",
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
  },
  coinTextGroup: {
    marginLeft: 8,
  },
  assetName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#04080b',
  },
  assetSymbol: {
    fontSize: 14,
    color: '#04080b',
    fontWeight: '300',
  },
  assetRight: {
    alignItems: 'flex-end',
  },
  assetAmount: {
    fontSize: 16,
    fontWeight: '500',
    color: '#04080b',
  },
  assetValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  assetIcon: {
    width: 14,
    height: 14,
    
    marginRight: 4,
  },
  assetValue: {
    fontSize: 14,
    color: '#04080b',
  },
});

export default Wallet;