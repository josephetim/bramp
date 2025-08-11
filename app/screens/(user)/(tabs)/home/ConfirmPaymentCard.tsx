import React from 'react';
import {
    Dimensions,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const { width } = Dimensions.get('window');

const ConfirmPaymentCard: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerText}>Confirm Payment</Text>
          <View style={styles.circleOutline}>
            <View style={styles.circleInner} />
          </View>
        </View>

        {/* Payment Summary */}
        <View style={styles.paymentSummary}>
          <Text style={styles.amountMain}>7000 NGN</Text>
          <Text style={styles.amountConverted}>7000 NGNB</Text>
        </View>

        {/* Info Rows */}
        <View style={styles.infoRow}>
          <Text style={styles.label}>Transaction Type</Text>
          <Text style={styles.value}>Airtime</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Rate</Text>
          <Text style={styles.value}>1 NGNB = 1 NGN</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Wallet</Text>
          <View style={styles.walletContainer}>
            <View style={styles.walletDot}>
              <View style={styles.walletInnerDot} />
            </View>
            <Text style={styles.walletText}>NGNB Wallet</Text>
          </View>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Amount</Text>
          <Text style={styles.value}>7000 NGNX</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Phone No</Text>
          <View style={styles.phoneContainer}>
            <View style={styles.phoneIconContainer}>
              <Image
                source={{ uri: 'https://placehold.co/11x11' }}
                style={styles.phoneIcon}
              />
            </View>
            <Text style={styles.phoneText}>09045363567</Text>
          </View>
        </View>

        {/* Confirm Button */}
        <TouchableOpacity style={styles.confirmButton}>
          <Text style={styles.confirmText}>Confirm</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: width * 0.9,
    height: 500,
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
  },
  innerContainer: {
    flex: 1,
    alignSelf: 'stretch',
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#1c1c1e',
  },
  circleOutline: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#1c1c1e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1c1c1e',
  },
  paymentSummary: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: '#e0e0e0',
    marginTop: 20,
    marginBottom: 10,
  },
  amountMain: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1c1c1e',
  },
  amountConverted: {
    fontSize: 16,
    fontWeight: '400',
    color: '#1c1c1e',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 4,
  },
  label: {
    fontSize: 14,
    color: '#1c1c1e',
  },
  value: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1c1c1e',
  },
  walletContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  walletDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#00b894',
    justifyContent: 'center',
    alignItems: 'center',
  },
  walletInnerDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#fff',
  },
  walletText: {
    marginLeft: 4,
    fontSize: 14,
    fontWeight: '500',
    color: '#1c1c1e',
  },
  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  phoneIconContainer: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#fbbf24',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 2,
  },
  phoneIcon: {
    width: 11,
    height: 11,
    borderRadius: 5,
  },
  phoneText: {
    marginLeft: 6,
    fontSize: 14,
    fontWeight: '500',
    color: '#1c1c1e',
  },
  confirmButton: {
    backgroundColor: '#00b894',
    height: 48,
    borderRadius: 200,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  confirmText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
});

export default ConfirmPaymentCard;
