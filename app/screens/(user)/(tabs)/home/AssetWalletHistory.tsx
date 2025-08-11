import React from 'react';
import {
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const { width } = Dimensions.get('window');

const BitcoinHistoryScreen: React.FC = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.headerRow}>
        <View style={styles.circle}>
          <View style={styles.arrowLeft} />
        </View>
        <Text style={styles.title}>Bitcoin History</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.filterWrapper}>
        <TouchableOpacity style={styles.filterBox}>
          <Text style={styles.filterText}>Jun, 2025</Text>
          <View style={styles.dropdownArrowDown} />
        </TouchableOpacity>
      </View>

      <View style={styles.filterRow}>
        <TouchableOpacity style={styles.filterBox}>
          <Text style={styles.filterTextDisabled}>All Categories</Text>
          <View style={styles.dropdownArrow} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.filterBox}>
          <Text style={styles.filterTextDisabled}>All Status</Text>
          <View style={styles.dropdownArrow} />
        </TouchableOpacity>
      </View>

      {['Jan 16, 2025', 'Jan 15, 2025'].map((date) => (
        <View key={date} style={styles.dateSection}>
          <Text style={styles.dateText}>{date}</Text>

          <View style={styles.transactionsWrapper}>
            {[1, 2, 3].map((_, index) => (
              <View key={index} style={styles.transactionRow}>
                <View style={styles.transactionColumnLeft}>
                  <Text style={styles.transactionTitle}>Swap</Text>
                  <Text
                    style={[styles.transactionStatus, { color: index === 2 ? '#ff0000' : '#00aa55' }]}
                  >
                    {index === 2 ? 'Failed' : 'Successful'}
                  </Text>
                </View>
                <View style={styles.transactionColumnRight}>
                  <Text style={styles.transactionAmount}>
                    {index === 2 ? '+0.00349 BTC' : '-0.000004 BTC'}
                  </Text>
                  <Text style={styles.transactionTime}>{date} 12:30pm</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderColor: '#000',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowLeft: {
    width: 6,
    height: 12,
    backgroundColor: '#000',
  },
  title: {
    fontSize: 18,
    color: '#000',
    fontFamily: 'Geist',
  },
  filterWrapper: {
    marginBottom: 16,
  },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  filterBox: {
    flex: 1,
    padding: 12,
    borderWidth: 0.5,
    borderColor: '#ccc',
    borderRadius: 8,
    marginHorizontal: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  filterText: {
    color: '#000',
    fontSize: 16,
    fontFamily: 'Geist',
  },
  filterTextDisabled: {
    color: '#868b90',
    fontSize: 16,
    fontFamily: 'Geist',
  },
  dropdownArrow: {
    width: 10,
    height: 6,
    backgroundColor: '#000',
  },
  dropdownArrowDown: {
    width: 7,
    height: 14,
    backgroundColor: '#000',
  },
  dateSection: {
    marginBottom: 24,
  },
  dateText: {
    fontSize: 12,
    color: '#868b90',
    marginBottom: 12,
    fontFamily: 'Geist',
  },
  transactionsWrapper: {
    borderBottomWidth: 0.5,
    borderColor: '#ccc',
    paddingBottom: 12,
    gap: 16,
  },
  transactionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  transactionColumnLeft: {
    flex: 1,
    gap: 4,
  },
  transactionColumnRight: {
    flex: 1,
    alignItems: 'flex-end',
    gap: 4,
  },
  transactionTitle: {
    fontSize: 14,
    color: '#000',
    fontFamily: 'Geist',
  },
  transactionStatus: {
    fontSize: 12,
    fontFamily: 'Geist',
  },
  transactionAmount: {
    fontSize: 14,
    color: '#000',
    fontFamily: 'Geist',
  },
  transactionTime: {
    fontSize: 12,
    color: '#868b90',
    fontFamily: 'Geist',
  },
});

export default BitcoinHistoryScreen;
