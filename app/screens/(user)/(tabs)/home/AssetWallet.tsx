import { getAssetTransactionHistory, getBalance } from '@/app/api/services/walletService';
import GradientCard from '@/app/components/GradientCard';
import { DollarSign, GoBack } from '@/app/components/Icons';
import ModalFlowController from '@/app/components/ModalFlowController';
import RecentCryptoTransactions from '@/app/components/RecentCryptoTransactions';
import { useAlert } from '@/app/context/AlertContext';
import images from '@/assets/images/images';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { responsiveWidth as rw } from 'react-native-responsive-dimensions';
const { width, height } = Dimensions.get('window');

export const mockTransactionGroups = [
  {
    date: "Jan 16, 2025",
    items: [
      {
        type: "Swap",
        status: "Successful",
        amount: "-0.000004 BTC",
        dateTime: "Jan 16, 2025  12:30pm",
      },
      {
        type: "Deposit",
        status: "Successful",
        amount: "+0.00349 BTC",
        dateTime: "Jan 16, 2025  2:45pm",
      },
      {
        type: "Transfer",
        status: "Failed",
        amount: "+0.00100 BTC",
        dateTime: "Jan 16, 2025  4:10pm",
      },
    ],
  },
  {
    date: "Jan 15, 2025",
    items: [
      {
        type: "Swap",
        status: "Successful",
        amount: "-0.000021 BTC",
        dateTime: "Jan 15, 2025  11:00am",
      },
      {
        type: "Deposit",
        status: "Successful",
        amount: "+0.00231 BTC",
        dateTime: "Jan 15, 2025  6:15pm",
      },
    ],
  },
  {
    date: "Jan 10, 2025",
    items: [
      {
        type: "Transfer",
        status: "Failed",
        amount: "+0.00099 BTC",
        dateTime: "Jan 10, 2025  9:00am",
      },
    ],
  },
];

const AssetWallet = () => {
  const [isFavourite, setIsFavourite] = useState(false);
  const [isBalanceHidden, setIsBalanceHidden] = useState(false);
  const [balance, setBalance ] = useState()
  const [loading, setLoading] =useState(false)
  const [assetBalance, setAssetBalance] = useState();
  const [usdBalance, setUsdBalance] = useState();
  const [transactionData, setTransactionData] = useState()

  function transformTransactions(apiData) {
    return apiData.map((item) => ({
      id: item.id,
      type: item.type,
      status: item.status,
      amount: item.amount,
      date: item.date,
    }));
  }

  const dummyTransactions = [
    {
      id: '1',
      type: 'Swap',
      status: 'Successful',
      amount: '-0.000004 BTC',
      date: 'Jan 16, 2025 12:30pm',
    },
    {
      id: '2',
      type: 'Deposit',
      status: 'Successful',
      amount: '+0.00349 BTC',
      date: 'Jan 5, 2025 9:30pm',
    },
    {
      id: '3',
      type: 'Transfer',
      status: 'Failed',
      amount: '+0.00349 BTC',
      date: 'Jan 5, 2025 9:30pm',
    },
  ];


  
    const [modalActionType, setModalActionType] = useState<string | null>(null);
  
  
    const openModalFlow = (actionType: string) => {
      setModalActionType(actionType);
      console.log(asset)
  
    };
    
    const closeModalFlow = () => {
       setModalActionType(null);
      };
  
    useEffect(() => {

    }, [modalActionType])
    
  
  
    const QuickLinks = [
      { name: "Deposit", image: images.deposit, onPress: () => openModalFlow("Deposit"), index: '1' },
      { name: "Transfer", image: images.transferIcon, onPress: () => openModalFlow("Transfer"), index: '2' },
      { name: "Swap", image: images.sell, onPress: () => router.push("/screens/(user)/(tabs)/swap"), index: '3' },
      { name: "History", image: images.history, onPress: () =>
        router.push({
          pathname: "/components/TransactionHistory",
          params: {
            title: `${asset.name} History`,
            option: 'asset',
          },
        }), index: '4' },
   
    ];
  
  const asset = useLocalSearchParams();

  const {showAlert} = useAlert()

    const handleGetBalance = async () => {
      console.log(asset.symbol.toLowerCase())

      const dataToSend ={
        types: [`${asset.symbol.toLowerCase()}Balance`, `${asset.symbol.toLowerCase()}BalanceUSD`]

      }
      console.log(dataToSend)
        try {
          setLoading(true)
          const response = await getBalance(dataToSend);
          setBalance(response.data)
          setAssetBalance(Object.values(response)[0].toLocaleString('en-NG', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }))
          setUsdBalance(Object.values(response)[1].toLocaleString('en-NG', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }))
          console.log("this",response)
          console.log(Object.values(response)[0])
          console.log(Object.values(response)[1])

        } catch (error: any) {
          showAlert('error',`${error.message}`, 'Error');
          console.log(error)
        } finally {
          setLoading(false)
        }
    };
    // Get current date
const currentDate = new Date();



const firstDayOfYear = new Date(currentDate.getFullYear(), 0, 1);

    const handleGetTransactionHistory = async ()=> {
      const dataToSend = {
        currency: asset.name,
        limit: 5,
        sortBy: "createdAt",
        sortOrder: "desc",
        dateFrom: firstDayOfYear,    // ✅ Start date (earlier)
        dateTo: currentDate       // ✅ End date (later)
      }

      try {
        const response = await getAssetTransactionHistory(dataToSend)
        const data = transformTransactions(response.data.transactions);
        console.log(response.data.transactions)
        setTransactionData(data)

      } catch (error) {
          console.log(error)
      }
    }
    

    useEffect (() => {
      handleGetBalance()
      handleGetTransactionHistory()
    }, [])

    if (loading) return <ActivityIndicator style={{marginVertical: "70%"}} size="large" color="#007337" />;

  return (
    <ScrollView contentContainerStyle={styles.container}>
            {modalActionType && (
  <ModalFlowController
    actionType={modalActionType}
    visible={true}
    onClose={closeModalFlow}
    initialToken={asset}           
    isAssetFlow={true}   
    closeModalFlow={closeModalFlow}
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

        <GradientCard >
          <View style={styles.gradientCardRow1}>
            <Image style={{width: 18, height: 18, marginRight: 4}} source={asset.icon} />
            <Text style={{fontSize: 14, color: "white", marginRight: 8}}>{asset.symbol } Balance</Text>
            <TouchableOpacity onPress={() => setIsBalanceHidden(!isBalanceHidden)}>
              <Image
                source={images.hide}
                style={{ width: 18, height: 18, tintColor: "white" }}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.gradientCardRow2}>
            <Text style={{color: "white", fontSize: 32}}>{assetBalance}</Text>
            <Text  style={{color: "white", fontSize: 32}}>{asset.symbol}</Text>
          </View>
          <View style={styles.gradientCardRow3}>
            <DollarSign color='white' small/>
            <Text style={{color: "white"}}>{usdBalance}</Text>
          </View>
        </GradientCard>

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

        {/* <View style={styles.transactionBox}>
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
        </View> */}
<RecentCryptoTransactions transactions={transactionData}  onViewAll={() =>
  router.push({
    pathname: "/components/TransactionHistory",
    params: {
      title: `${asset.name} History`,
      option: 'asset',
    },
  })
}
 />
      </View>
     
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    minHeight: height,
    backgroundColor: 'white',
    paddingHorizontal: 24,
    paddingTop: 36,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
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
    gap: 20,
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
  gradientCardRow1: {
    flexDirection: 'row',
    alignItems: "center",

  },
  gradientCardRow2: {
    flexDirection: 'row',
    alignItems: "center",
    gap: 8
    },
  gradientCardRow3: {
    flexDirection: 'row',
    alignItems: "center",
    gap: 3
  }
});

export default AssetWallet;
