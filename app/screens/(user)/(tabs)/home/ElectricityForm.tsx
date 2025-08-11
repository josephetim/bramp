import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const ElectricityForm = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.headerRow}>
        <View style={styles.iconCircle}>
          <View style={styles.innerLine} />
        </View>
        <Text style={styles.headerText}>Electricity</Text>
        <View style={styles.toggleIconWrapper}>
          <View style={styles.toggleBox} />
          <View style={styles.toggleLine} />
        </View>
      </View>

      <View style={styles.cardWrapper}>
        <View style={styles.cardOverlay} />
        <View style={styles.cardContent}>
          <View style={styles.walletInfoRow}>
            <View style={styles.walletDot}>
              <View style={styles.walletInnerDot} />
            </View>
            <Text style={styles.walletText}>NGNB Balance</Text>
            <View style={styles.eyeIcon} />
          </View>
          <View style={styles.balanceRow}>
            <Text style={styles.balanceText}>300,000,000</Text>
            <Text style={styles.currencyText}>NGNB</Text>
          </View>
          <View style={styles.rateRow}>
            <View style={styles.rateIcon} />
            <Text style={styles.rateText}>45,000.00</Text>
          </View>
        </View>
      </View>

      {/* Service Provider */}
      <View style={styles.labelBlock}>
        <Text style={styles.label}>Service Provider</Text>
        <View style={styles.selectBox}>
          <Text style={styles.selectPlaceholder}>Select a service provider</Text>
          <View style={styles.chevronDown} />
        </View>
      </View>

      {/* Prepaid/Postpaid Toggle */}
      <View style={styles.toggleWrapper}>
        <View style={styles.toggleCardActive}>
          <Text style={styles.toggleTextActive}>Prepaid</Text>
          <View style={styles.toggleDotOuterActive}>
            <View style={styles.toggleDotInner} />
          </View>
        </View>
        <View style={styles.toggleCardInactive}>
          <Text style={styles.toggleTextInactive}>Postpaid</Text>
          <View style={styles.toggleDotOuterInactive}>
            <View style={styles.toggleDotInnerEmpty} />
          </View>
        </View>
      </View>

      {/* Meter Number */}
      <View style={styles.labelBlock}>
        <Text style={styles.label}>Meter Number</Text>
        <View style={styles.selectBox}>
          <Text style={styles.selectPlaceholder}>Enter Meter Number</Text>
        </View>
      </View>

      {/* Amount */}
      <View style={styles.labelBlock}>
        <Text style={styles.label}>Amount</Text>
        <View style={styles.amountBox}>
          <Text style={styles.amountText}>7000</Text>
        </View>
        <View style={styles.minimumWrapper}>
          <Text style={styles.minimumLabel}>Minimum Amount:</Text>
          <Text style={styles.minimumValue}>₦1000</Text>
        </View>
      </View>

      {/* Quick Pick */}
      <Text style={styles.quickPickLabel}>Quick Pick</Text>
      <View style={styles.quickRow}>
        {['500', '1,000', '2,000'].map((amount, index) => (
          <View style={styles.quickItem} key={index}>
            <Text style={styles.quickItemText}>₦{amount}</Text>
          </View>
        ))}
      </View>
      <View style={styles.quickRow}>
        {['5,000', '10,000', '15,000'].map((amount, index) => (
          <View style={styles.quickItem} key={index}>
            <Text style={styles.quickItemText}>₦{amount}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.continueButton} disabled>
        <Text style={styles.continueText}>Continue</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  iconCircle: { width: 24, height: 24, borderRadius: 12, borderWidth: 1, borderColor: '#111' },
  innerLine: { width: 6, height: 10, backgroundColor: '#111', alignSelf: 'center', marginTop: 7 },
  headerText: { fontSize: 18, fontWeight: '500', color: '#111' },
  toggleIconWrapper: { width: 24, height: 24, position: 'relative' },
  toggleBox: { width: 16, height: 16, borderColor: '#000', borderWidth: 1, position: 'absolute', top: 3, left: 3 },
  toggleLine: { width: 14, height: 6, borderColor: '#000', borderWidth: 1, position: 'absolute', top: 10, left: 5 },
  cardWrapper: { backgroundColor: 'orange', borderRadius: 16, padding: 16, marginBottom: 20, overflow: 'hidden' },
  cardOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.3)' },
  cardContent: { zIndex: 1 },
  walletInfoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  walletDot: { width: 16, height: 16, backgroundColor: '#f00', borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  walletInnerDot: { width: 10, height: 10, backgroundColor: '#fff' },
  walletText: { color: '#fff', marginLeft: 4 },
  eyeIcon: { width: 16, height: 10, backgroundColor: '#fff', marginLeft: 8 },
  balanceRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  balanceText: { fontSize: 24, color: '#fff' },
  currencyText: { fontSize: 24, color: '#fff', marginLeft: 8 },
  rateRow: { flexDirection: 'row', alignItems: 'center' },
  rateIcon: { width: 10, height: 16, backgroundColor: '#fff', marginRight: 4 },
  rateText: { color: '#fff' },
  labelBlock: { marginBottom: 16 },
  label: { marginBottom: 4, fontSize: 14, color: '#111' },
  selectBox: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', borderRadius: 8, borderWidth: 0.5, borderColor: '#ccc', padding: 12 },
  selectPlaceholder: { color: '#999' },
  chevronDown: { width: 10, height: 6, backgroundColor: '#ccc' },
  toggleWrapper: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  toggleCardActive: { flex: 1, backgroundColor: '#e0f7e9', padding: 12, borderRadius: 8, borderColor: '#0a0', borderWidth: 1, marginRight: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  toggleCardInactive: { flex: 1, padding: 12, borderRadius: 8, borderColor: '#aaa', borderWidth: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  toggleTextActive: { color: '#0a0' },
  toggleTextInactive: { color: '#aaa' },
  toggleDotOuterActive: { width: 16, height: 16, borderRadius: 8, borderWidth: 1, borderColor: '#0a0', justifyContent: 'center', alignItems: 'center' },
  toggleDotOuterInactive: { width: 16, height: 16, borderRadius: 8, borderWidth: 1, borderColor: '#aaa', justifyContent: 'center', alignItems: 'center' },
  toggleDotInner: { width: 12, height: 12, backgroundColor: '#0a0', borderRadius: 6 },
  toggleDotInnerEmpty: { width: 12, height: 12, borderRadius: 6 },
  amountBox: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#fff', borderRadius: 8, borderWidth: 0.5, borderColor: '#ccc', padding: 12 },
  amountText: { color: '#111' },
  minimumWrapper: { flexDirection: 'row', marginTop: 4 },
  minimumLabel: { color: '#999', fontSize: 12 },
  minimumValue: { color: '#111', fontSize: 12, marginLeft: 4 },
  quickPickLabel: { marginBottom: 8, color: '#999', fontSize: 14 },
  quickRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  quickItem: { flex: 1, backgroundColor: '#f5f5f5', padding: 12, borderRadius: 8, borderWidth: 0.5, borderColor: '#ccc', marginHorizontal: 4, alignItems: 'center' },
  quickItemText: { color: '#111' },
  continueButton: { marginTop: 20, backgroundColor: '#ccc', borderRadius: 100, paddingVertical: 12, alignItems: 'center' },
  continueText: { color: '#fff' }
});

export default ElectricityForm;
