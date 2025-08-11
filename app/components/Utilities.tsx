import images from '@/assets/images/images';
import dayjs from 'dayjs';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { getAllUtilitiesTransactionHistory } from '../api/services/walletService';
import { GoBack, NoTransaction } from './Icons';

const { width } = Dimensions.get('window');

const UtilityCard = ({ onPress, title, bgColor, icon, tint }: { tint: string, title: string; bgColor: string, icon: any, onPress: () => void }) => (
  <TouchableOpacity onPress={onPress} style={[styles.utilityCard, { backgroundColor: bgColor }]}> 
    <View style={styles.iconWrapper}>
        <Image tintColor={tint} style={{width: 22, height: 22}} source={icon} />
    </View>
    <Text style={styles.utilityText}>{title}</Text>
  </TouchableOpacity>
);

const TransactionRow = ({ title, amount, date, status }: any) => (
  <View style={styles.transactionRow}>
    <View style={styles.transactionLeft}>
      <Text style={styles.transactionTitle}>{title}</Text>
      <Text style={[styles.transactionStatus, status === 'Successful' ? styles.success : styles.error]}>{status}</Text>
    </View>
    <View style={styles.transactionRight}>
      <Text style={styles.transactionAmount}>{amount}</Text>
      <Text style={styles.transactionDate}>{date}</Text>
    </View>
  </View>
);



const UtilitiesScreen = () => {

  function transformTransactions(apiData) {
    return apiData.map((item) => ({
      id: item.id,
      type: item.type,
      status: item.status,
      amount: item.amount,
      date: item.date,
    }));
  }

  const renderTransactionRows = () => {
    if (transactionData === undefined) {
      return <Text>Loading Transaction History...</Text>;
    } else if (transactionData.length == 0) {
      return (
        <NoTransaction />
      )
    }
  
    return transactionData.map((item) => (
      <View key={item.id}>
        <TransactionRow 
          title={item.type}
          status={item.status}
          amount={item.amount}
          date={item.date}
        />
      </View>
    ));
  };

const currentDate = new Date();
const firstDayOfYear = new Date(currentDate.getFullYear(), 0, 1);
function extractDate(isoString) {
  return dayjs(isoString).format('YYYY-MM-DD');
}
  const [transactionData, setTransactionData] = useState();

  const getAllUtilitiesHistory = async () => {
    const dataToSend = {
      "dateFrom": extractDate(firstDayOfYear),             // Optional: Start date (YYYY-MM-DD), defaults to current month start
      "dateTo": extractDate(currentDate),               // Optional: End date (YYYY-MM-DD), defaults to current month end
      "limit": 5,                          // Optional: Items per page (default: 20, max: 100)
      "sortOrder": "desc"                   // Optional: asc, desc
    }

    console.log(dataToSend)

    try {
      const response = await getAllUtilitiesTransactionHistory(dataToSend)
      const data = transformTransactions(response.data.transactions);
      console.log(response.data.transactions)
      setTransactionData(data)

    } catch (error) {
      console.log("utilities:", error)

    }
  }

  useEffect (() => {
    getAllUtilitiesHistory()
  }, [])
  return (
    <ScrollView contentContainerStyle={styles.container}>
       
      <View style={styles.headerRow}>
      <GoBack />
        <Text style={styles.headerText}>Utilities</Text>
        <View style={styles.placeholder} />
      </View>

      <Text style={styles.sectionLabel}>Pay Bills</Text>

      <View style={styles.utilityRow}>
        <UtilityCard onPress={() => router.push("/components/AirtimePurchase")} tint='#FF8766' icon={images.airtime} title="Airtime" bgColor="#fee2e2" />
        <UtilityCard onPress={() => router.push("/components/DataPurchase")} tint='#3EE8F3' icon={images.data} title="Data" bgColor="#cffafe" />
      </View>
      <View style={styles.utilityRow}>
        <UtilityCard onPress={() => router.push("/components/BettingUtilities")} tint='#54D78E' icon={images.betting} title="Betting" bgColor="#bbf7d0" />
        <UtilityCard onPress={() => router.push("/components/ElectricityUtility")} tint='#997DED' icon={images.electricity} title="Electricity" bgColor="#ede9fe" />
      </View>
      <View style={styles.utilityRow}>
        <UtilityCard onPress={() => router.push("/components/CableTvUtilities")} tint='#ECB31A' icon={images.cableTv} title="Cable" bgColor="#ffedd5" />
        <View style={{ width: width * 0.4 }} />
      </View>

      <View style={styles.transactionsSection}>
        <View style={styles.transactionHeader}>
          <Text style={styles.sectionLabel}>Recent Transactions</Text>
          <TouchableOpacity 
            onPress={() => router.push({pathname: "/components/TransactionHistory", params: {option: "utilities", title: "Utilities History"}})}
            style={{flexDirection:'row', gap: 5}}
          >
            <Text style={styles.viewAllText}>View All</Text>
            <Image style={{width: 16, height: 16}} source={images.viewMoreArrow} />
            
          </TouchableOpacity>
        </View>
        {renderTransactionRows()}
{/* 
        <TransactionRow
          title="Airtime"
          status="Successful"
          amount="-5,000 NGNB"
          date="Jan 16, 2025  12:30pm"
        />
        <TransactionRow
          title="Electricity"
          status="Successful"
          amount="-3,000 NGNB"
          date="Jan 5, 2025  9:30pm"
        />
        <TransactionRow
          title="Data"
          status="Failed"
          amount="-6,600 NGNB"
          date="Jan 5, 2025  9:30pm"
        /> */}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#111827',
  },
  placeholder: {
    width: 24,
    height: 24,
  },
  headerText: {
    fontSize: 20,
    fontWeight: '500',
    color: '#111827',
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: '400',
    color: '#6B7280',
    marginBottom: 12,
  },
  utilityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  utilityCard: {
    flex: 1,
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
  },
  utilityText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  iconWrapper: {
    width: 28,
    height: 28,
    justifyContent: "center",
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 14,
    marginBottom: 8,
  },
  transactionsSection: {
    marginTop: 24,
    borderTopWidth: 0.5,
    borderColor: '#E5E7EB',
    paddingTop: 16,
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  viewAllText: {
    fontSize: 14,
    color: '#047857',
  },
  transactionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 0.5,
    borderColor: '#E5E7EB',
    paddingBottom: 12,
    marginBottom: 12,
  },
  transactionLeft: {},
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionTitle: {
    fontSize: 14,
    color: '#1E1E1E',
  },
  transactionAmount: {
    fontSize: 14,
    color: '#1E1E1E',
  },
  transactionDate: {
    fontSize: 12,
    color: '#6B7280',
  },
  transactionStatus: {
    fontSize: 12,
  },
  success: {
    color: '#22C55E',
  },
  error: {
    color: '#DC2626',
  },
});

export default UtilitiesScreen;
