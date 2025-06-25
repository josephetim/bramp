import { DollarSign, GoBack } from '@/app/components/Icons';
import ModalFlowController from '@/app/components/ModalFlowController';
import images from '@/assets/images/images';
import { responsiveWidth as rw } from 'react-native-responsive-dimensions';

import { getIndividualBalances } from '@/app/api/services/walletService';
import { useAlert } from '@/app/context/AlertContext';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
const { width, height } = Dimensions.get('window');

const AssetWallet = () => {
  const [isFavourite, setIsFavourite] = useState(false);
  const [isBalanceHidden, setIsBalanceHidden] = useState(false);
  const [balance, setBalance ] = useState()
  const [loading, setLoading] =useState(false)
  const [assetBalance, setAssetBalance] = useState();
  const [usdBalance, setUsdBalance] = useState()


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
      { name: "History", image: images.history, onPress: () => openModalFlow("History"), index: '4' },
   
    ];
  
  const asset = useLocalSearchParams();

  const {showAlert} = useAlert()

    const handleGetBalance = async () => {
      console.log(asset.symbol.toLowerCase())
      // 

      const dataToSend ={
        types: [`${asset.symbol.toLowerCase()}Balance`, `${asset.symbol.toLowerCase()}BalanceUSD`]

      }
        try {
          setLoading(true)
          const response = await getIndividualBalances(dataToSend);
          setBalance(response.data)
          setAssetBalance(Object.values(response)[0])
          setUsdBalance(Object.values(response)[1])
          console.log(response)
          console.log(Object.values(response)[0])
          console.log(Object.values(response)[1])

        } catch (error: any) {
          showAlert('error', error.message || 'An unexpected error occurred', 'Pin not Set');
        } finally {
          setLoading(false)
        }
    };

    useEffect (() => {
      handleGetBalance()
    }, [])

    if (loading) return <ActivityIndicator style={{marginVertical: "70%"}} size="large" color="#007337" />;

  return (
    <ScrollView contentContainerStyle={styles.container}>
            {modalActionType && (
      <ModalFlowController
        actionType={modalActionType}
        visible={true}
        onClose={closeModalFlow}
      />
    )}
      <View style={styles.header}>
        <View style={styles.backButton}>
         <GoBack />
        </View>
        <Text style={styles.title}>{asset.name}</Text>
        <View style={styles.outlineBox}>
          <TouchableOpacity onPress={() => setIsFavourite(!isFavourite)} >
            <Image style={[{width: 24, height: 24}, isFavourite ? {backgroundColor: 'yellow'}:{backgroundColor: 'white'}]} source={images.star} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.mainContent}>
        <View style={styles.topCard}>
          <Image style={{width: 56, height:56 }} source={asset.icon} />

          <View style={styles.btcInfo}>
            <View style={styles.amountRow}>
              <Text style={styles.amount}>{isBalanceHidden ? "******" : assetBalance}</Text>
              <Text style={styles.currency}>{asset.symbol}</Text>
              <TouchableOpacity onPress={() => setIsBalanceHidden(!isBalanceHidden)} style={styles.eyeIcon}>
               <Image style={{width: 24, height: 24}} source={isBalanceHidden ? images.showPassword : images.hide} />
              </TouchableOpacity>
            </View>

            <View style={styles.balanceDetails}>
              <View style={styles.iconRow}>
                <View style={styles.walletIcon}>
                  <DollarSign small={true} />
                </View>
                <Text style={styles.balanceAmount}>{usdBalance}</Text>
              </View>
              <Text style={styles.balanceLabel}>{asset.name} Balance</Text>
            </View>
          </View>
        </View>

        <View style={styles.actionsRow}>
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

        <View style={styles.transactionBox}>
          <View style={styles.transactionHeader}>
            <Text style={styles.transactionTitle}>Recent Transactions</Text>
            <View style={styles.viewAllRow}>
              <Text style={styles.viewAllText}>View All</Text>
              <Image style={{width: 16, height: 16}} source={images.viewMoreArrow} />
            </View>
          </View>

          <View style={styles.noTransactionBox}>
            <View style={styles.noTransactionIcon} />
            <Text style={styles.noTransactionText}>No transaction yet</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    minHeight: height,
    backgroundColor: 'white',
    paddingHorizontal: 24,
    paddingTop: 66,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 48,
  },
  backButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#04080b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    width: 6,
    height: 11,
    backgroundColor: '#04080b',
  },
  title: {
    fontSize: 20,
    color: '#04080b',
  },
  outlineBox: {
    width: 24,
    height: 24,
  },
  outlineIcon: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: '#04080b',
  },
  mainContent: {
    gap: 40,
  },
  topCard: {
    gap: 16,
  },
  orangeSquare: {
    width: 56,
    height: 56,
    backgroundColor: '#f7931a',
  },
  whiteSquare: {
    width: 26,
    height: 35,
    backgroundColor: 'white',
  },
  btcInfo: {
    gap: 8,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  amount: {
    fontSize: 40,
    color: '#04080b',
  },
  currency: {
    fontSize: 32,
    color: '#04080b',
  },
  eyeIcon: {
    width: 24,
    height: 24,
    overflow: 'hidden',
  },
  eyeInner: {
    width: 22,
    height: 15,
    backgroundColor: '#04080b',
  },
  balanceDetails: {
    gap: 8,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  walletIcon: {
    width: 18,
    height: 18,
  },
  walletBar: {
    width: 10,
    height: 16,
    backgroundColor: '#04080b',
  },
  balanceAmount: {
    fontSize: 18,
    color: '#04080b',
  },
  balanceLabel: {
    fontSize: 14,
    color: '#868b90',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionItem: {
    alignItems: 'center',
    gap: 4,
  },
  actionButton: {
    padding: 8,
    backgroundColor: '#007337',
    borderRadius: 999,
    borderWidth: 0.2,
    borderColor: '#cfd1d3',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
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
  iconPlaceholder: {
    width: 24,
    height: 24,
    backgroundColor: 'white',
  },
  actionLabel: {
    fontSize: 14,
    color: '#04080b',
  },
  transactionBox: {
    borderWidth: 0.5,
    borderColor: '#cfd1d3',
    padding: 16,
    gap: 32,
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  transactionTitle: {
    fontSize: 16,
    color: '#868b90',
  },
  viewAllRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  viewAllText: {
    fontSize: 14,
    color: '#007337',
  },
  arrowIcon: {
    width: 8,
    height: 8,
    backgroundColor: '#007337',
  },
  noTransactionBox: {
    alignItems: 'center',
    gap: 8,
  },
  noTransactionIcon: {
    width: 80,
    height: 80,
    backgroundColor: '#868b90',
  },
  noTransactionText: {
    fontSize: 12,
    color: '#04080b',
    textAlign: 'center',
  },
});

export default AssetWallet;
