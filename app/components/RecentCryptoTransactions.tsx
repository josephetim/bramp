import images from '@/assets/images/images';
import React from 'react';
import {
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { responsiveFontSize as rf, responsiveWidth as rw } from 'react-native-responsive-dimensions';

type Transaction = {
  id: string;
  type: string;
  status: 'Successful' | 'Failed';
  amount: string;
  date: string;
};

type Props = {
  transactions: Transaction[];
  onViewAll?: () => void;
};

const RecentCryptoTransactions: React.FC<Props> = ({ transactions, onViewAll }) => {
  const renderItem = ({ item }: { item: Transaction }) => (
    <View style={styles.transactionRow}>
      <View style={styles.leftColumn}>
        <Text style={styles.title}>{item.type}</Text>
        <Text style={[styles.status, item.status === 'Successful' ? styles.success : styles.error]}>
          {item.status}
        </Text>
      </View>
      <View style={styles.rightColumn}>
        <Text style={styles.amount}>{item.amount}</Text>
        <Text style={styles.date}>{item.date}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Recent Transactions</Text>
        <TouchableOpacity onPress={onViewAll} style={styles.viewAll}>
          <Text style={styles.viewAllText}>View All</Text>
          <View style={styles.arrowBox}>
            <Image  source={images.viewMoreArrow} style={{width: 16, height: 16}}/> 
          </View>
        </TouchableOpacity>
      </View>

      {/* Transactions List */}
      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        scrollEnabled={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 0.5,
    borderColor: '#cfd1d3',
    borderRadius: 8,
    paddingVertical: rw(5),
    paddingHorizontal: rw(4),
    gap: rw(5),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#9ca3af', // Disabled-Button color
    fontSize: rf(2),
    fontWeight: '400',
  },
  viewAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  viewAllText: {
    color: '#007337',
    fontSize: rf(1.8),
  },
  arrowBox: {
    width: rw(3),
    height: rw(3),
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrow: {
    width: 4,
    height: 8,
    backgroundColor: '#007337',
  },
  transactionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: rw(3),
  },
  leftColumn: {
    flex: 1,
    gap: 4,
  },
  rightColumn: {
    flex: 1,
    alignItems: 'flex-end',
    gap: 4,
  },
  title: {
    fontSize: rf(1.8),
    color: '#04080b',
  },
  status: {
    fontSize: rf(1.5),
  },
  success: {
    color: '#007337',
  },
  error: {
    color: '#FF2D55',
  },
  amount: {
    fontSize: rf(1.8),
    color: '#04080b',
  },
  date: {
    fontSize: rf(1.5),
    color: '#9ca3af',
  },
  separator: {
    borderBottomWidth: 0.5,
    borderBottomColor: '#e0e0e0',
    marginBottom: rw(2),
  },
});

export default RecentCryptoTransactions;
