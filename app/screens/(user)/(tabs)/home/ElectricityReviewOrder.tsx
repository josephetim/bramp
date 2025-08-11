import React from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

const ReviewOrderCard: React.FC = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <View style={styles.section}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>Review Order</Text>
            <View style={styles.iconOuter}>
              <View style={styles.iconInner}></View>
            </View>
          </View>

          <View style={styles.detailsColumn}>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Meter Number</Text>
              <Text style={styles.value}>0123453211357</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Name</Text>
              <Text style={styles.value}>Jason Bourne</Text>
            </View>
            <View style={styles.infoRowAddress}>
              <Text style={styles.label}>Address</Text>
              <Text style={[styles.value, { textAlign: 'right' }]}>House 54, 21 Road off, 2nd Av, Gwarimpa Estate</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Service Provider</Text>
              <View style={styles.providerBox}>
                <View style={styles.providerIcon}>
                  <Image
                    source={{ uri: 'https://placehold.co/13x16' }}
                    style={styles.providerImage}
                    resizeMode="contain"
                  />
                </View>
                <Text style={styles.value}>Ikeja Electric</Text>
              </View>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Phone No</Text>
              <Text style={styles.value}>09045363567</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Amount</Text>
              <Text style={styles.value}>7000 NGNB</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.payButton}>
          <Text style={styles.payButtonText}>Pay</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  card: {
    width: width * 0.9,
    padding: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    gap: 40,
  },
  section: {
    gap: 40,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '500',
    color: '#1E1E1E',
  },
  iconOuter: {
    width: 24,
    height: 24,
    borderRadius: 999,
    borderWidth: 0.5,
    borderColor: '#1E1E1E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#1E1E1E',
  },
  detailsColumn: {
    gap: 24,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoRowAddress: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  label: {
    fontSize: 14,
    color: '#1E1E1E',
    fontWeight: '400',
  },
  value: {
    fontSize: 14,
    color: '#1E1E1E',
    fontWeight: '500',
  },
  providerBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  providerIcon: {
    width: 16,
    height: 20,
    borderRadius: 112,
    borderWidth: 0.5,
    borderColor: '#DADADA',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  providerImage: {
    width: 14,
    height: 16,
  },
  payButton: {
    height: 48,
    borderRadius: 100,
    backgroundColor: '#007AFF', // Primary button color
    justifyContent: 'center',
    alignItems: 'center',
  },
  payButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '400',
  },
});

export default ReviewOrderCard;
