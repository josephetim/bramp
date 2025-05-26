import images from '@/assets/images/images';
import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const RecentTransactions = () => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.headerText}>Recent Transactions</Text>
        {/* <View style={styles.seeMoreRow}>
          <Text style={styles.seeMoreText}>See more</Text>
          <View style={styles.seeMoreArrow}>
           <Image
            source={images.viewMoreArrow}

           />
          </View>
        </View> */}
      </View>

      {/* Content */}
      <View style={styles.content}>
        <View style={styles.iconWrapper}>
          <Image
            style={{width: 100, height: 100}}
            source={images.noTransactionImage}
          />
        </View>
       
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignSelf: 'stretch',


 
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    padding: 16,
    gap: 42,
  },
  headerRow: {
    alignSelf: 'stretch',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#04080b',
    fontFamily: 'Geist',
  },
  seeMoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeMoreText: {
    fontSize: 12,
    color: '#007337',
    fontFamily: 'Geist',
  },
  seeMoreArrow: {
    width: 12,
    height: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  arrow: {
    width: 4.31,
    height: 8.05,
    backgroundColor: '#007337',
    position: 'absolute',
    left: 4.23,
    top: 1.98,
  },
  content: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
  },
  iconWrapper: {
    width: 80,
    height: 80,
    position: 'relative',
  },
  shape: {
    backgroundColor: '#868b90',
    position: 'absolute',
  },
  noTransactionText: {
    fontSize: 12,
    fontWeight: '300',
    textAlign: 'center',
    color: '#04080b',
    fontFamily: 'Geist',
  },
});

export default RecentTransactions;
