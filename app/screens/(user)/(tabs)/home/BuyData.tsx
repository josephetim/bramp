import React from 'react';
import {
    Dimensions,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const { width } = Dimensions.get('window');

const BuyDataScreen = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Balance Card */}
      <View style={styles.balanceCard}>
        <View style={styles.overlay} />
        <View>
          <View style={styles.rowCenter}>
            <View style={styles.balanceIcon}>
              <View style={styles.innerCircle} />
            </View>
            <Text style={styles.whiteText}>NGNB Balance</Text>
          </View>
          <View style={styles.rowCenter}>
            <Text style={styles.amountText}>300,000,000</Text>
            <Text style={styles.amountText}> NGNB</Text>
          </View>
          <View style={styles.rowCenter}>
            <View style={styles.rectBar} />
            <Text style={styles.whiteSubText}>45,000.00</Text>
          </View>
        </View>
      </View>

      {/* Network Provider */}
      <Text style={styles.sectionLabel}>Select Network Provider</Text>
      <View style={styles.providerRow}>
        {["#f59e0b", "#dc2626", "#ccc", "#0a0a0a"].map((color, index) => (
          <View key={index} style={styles.providerItem}>
            <View style={[styles.providerCircle, { backgroundColor: color }]}>
              <Image source={{ uri: 'https://placehold.co/35x35' }} style={styles.providerImage} />
            </View>
          </View>
        ))}
      </View>

      {/* Phone Number */}
      <Text style={styles.sectionLabel}>Phone Number</Text>
      <View style={styles.inputContainer}>
        <Text style={styles.inputPlaceholder}>Enter phone number</Text>
      </View>

      {/* Data Plan */}
      <Text style={styles.sectionLabel}>Data Plans</Text>
      <View style={styles.inputContainer}>
        <Text style={styles.inputPlaceholder}>Select a bundle</Text>
      </View>

      {/* Button */}
      <TouchableOpacity disabled style={styles.disabledButton}>
        <Text style={styles.buttonText}>Buy Data</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    gap: 24,
  },
  balanceCard: {
    position: 'relative',
    backgroundColor: '#2563eb',
    borderRadius: 16,
    padding: 16,
    overflow: 'hidden',
    height: 144,
    justifyContent: 'center',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(9,9,11,0.3)',
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  balanceIcon: {
    width: 16,
    height: 16,
    backgroundColor: '#1d4ed8',
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerCircle: {
    width: 10,
    height: 10,
    backgroundColor: '#fff',
    borderRadius: 5,
  },
  whiteText: {
    color: '#fff',
    fontSize: 14,
  },
  amountText: {
    color: '#fff',
    fontSize: 24,
  },
  whiteSubText: {
    color: '#fff',
    fontSize: 16,
  },
  rectBar: {
    width: 10,
    height: 20,
    backgroundColor: '#fff',
  },
  sectionLabel: {
    color: '#737373',
    fontSize: 14,
  },
  providerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  providerItem: {
    alignItems: 'center',
    justifyContent: 'center',
    width: width * 0.2,
  },
  providerCircle: {
    width: 56,
    height: 56,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  providerImage: {
    width: 35,
    height: 35,
    borderRadius: 999,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 16,
    borderRadius: 10,
    backgroundColor: '#fff',
    borderWidth: 0.5,
    borderColor: '#a3a3a3',
    justifyContent: 'space-between',
  },
  inputPlaceholder: {
    color: '#a3a3a3',
    fontSize: 16,
  },
  disabledButton: {
    height: 48,
    borderRadius: 999,
    backgroundColor: '#d4d4d4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default BuyDataScreen;
