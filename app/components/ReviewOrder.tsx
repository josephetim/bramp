import React from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CloseIcon } from './Icons';

interface OrderDetails {
  meterNumber: string;
  name: string;
  address: string;
  provider: {
    name: string;
    image: string;
  };
  phone: string;
  amount: string;
}

interface ReviewOrderCardProps {
  details: OrderDetails;
  onPay: () => void;
  onClose: () => void;
}

const { width } = Dimensions.get('window');

const ReviewOrderCard: React.FC<ReviewOrderCardProps> = ({ details, onPay, onClose }) => {
  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <View style={styles.header}>
          <Text style={styles.title}>Review Order</Text>
          <TouchableOpacity onPress={onClose} >
           <CloseIcon />
          </TouchableOpacity>
        </View>

        <View style={styles.infoBlock}>
          <InfoRow label="Meter Number" value={details.meterNumber} />
          <InfoRow label="Name" value={details.name} />
          <InfoRow label="Address" value={details.address} isMultiline />
          <View style={styles.infoRow}>
            <Text style={styles.label}>Service Provider</Text>
            <View style={styles.providerBox}>
              <View style={styles.providerImageWrapper}>
                <Image source={details.provider.image} style={styles.providerImage} />
              </View>
              <Text style={styles.value}>{details.provider.name}</Text>
            </View>
          </View>
          <InfoRow label="Phone No" value={details.phone} />
          <InfoRow label="Amount" value={details.amount} />
        </View>

        <TouchableOpacity style={styles.payButton} onPress={onPay}>
          <Text style={styles.payText}>Pay</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const InfoRow = ({
  label,
  value,
  isMultiline = false,
}: {
  label: string;
  value: string;
  isMultiline?: boolean;
}) => (
  <View style={[styles.infoRow, isMultiline && styles.infoRowMultiline]}>
    <Text style={styles.label}>{label}</Text>
    <Text style={[styles.value, isMultiline && styles.valueMultiline]}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    width: width * 0.9,
    padding: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    alignSelf: 'center',
    position: "absolute",
    bottom: 20
  },
  section: {
    gap: 32,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '500',
    color: '#1E1E1E',
  },
  iconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#1E1E1E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerIcon: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1E1E1E',
  },
  infoBlock: {
    gap: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoRowMultiline: {
    alignItems: 'flex-start',
  },
  label: {
    fontSize: 14,
    color: 'black',
    flex: 1,
  },
  value: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1E1E1E',
    textAlign: 'right',
    flex: 1,
  },
  valueMultiline: {
    textAlign: 'right',
  },
  providerBox: {
    flexDirection: 'row',
    alignItems: 'center',
    width:'45%'
  },
  providerImageWrapper: {
    width: 20,
    height: 20,
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#D1D5DB',
    overflow: 'hidden',
  },
  providerImage: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
  },
  payButton: {
    backgroundColor: '#047857',
    paddingVertical: 12,
    borderRadius: 100,
    alignItems: 'center',
  },
  payText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
});

export default ReviewOrderCard;
