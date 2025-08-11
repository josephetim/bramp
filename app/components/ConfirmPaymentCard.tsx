import images from '@/assets/images/images';
import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { CloseIcon } from './Icons';

interface ConfirmPaymentCardProps {
  amount: string;
  amountLabel: string;
  transactionType: string;
  rate: string;
  wallet: string;
  currency: string;
  dataPlan: string;
  phone?: string;
  flagUri: string;
  icon?:ImageSourcePropType
  onConfirm: () => void;
  onClose: () => void;
  idLabel?: string;
  idLabelNumber?: string
}

const ConfirmPaymentCard: React.FC<ConfirmPaymentCardProps> = ({
  amount,
  amountLabel,
  transactionType,
  rate,
  idLabel,
  idLabelNumber,
  wallet,
  currency,
  dataPlan,
  phone,
  icon,
  flagUri,
  onConfirm,
  onClose
  
}) => {
  return (
    
          <View style={styles.card}>
      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.headerText}>Confirm Payment</Text>
        <TouchableOpacity onPress={onClose} style={styles.iconCircle}>
          <CloseIcon />
        </TouchableOpacity>
      </View>

      {/* Amount Display */}
      <View style={styles.amountBox}>
        <Text style={styles.amountText}>{amount} NGN</Text>
        <Text style={styles.subAmountText}>{amount} NGNB</Text>
      </View>

      {/* Details Section */}
      <View style={styles.row}>
        <Text style={styles.label}>Transaction</Text>
        <Text style={styles.value}>{transactionType}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Rate</Text>
        <Text style={styles.value}>{rate}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Wallet</Text>
        <View style={styles.walletRow}>
          
           <Image style={styles.walletCircle} source={images.naira} />
          
          <Text style={styles.value}>{wallet}</Text>
        </View>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Amount</Text>
        <Text style={styles.value}>{currency}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Plan</Text>
        <Text style={styles.value}>{dataPlan}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>{phone ? "Phone No" : idLabel}</Text>
        <View style={styles.phoneRow}>
          <View style={styles.flagCircle}>
            <Image source={flagUri? { uri: flagUri }: icon} style={styles.flagImage} />
          </View>
          <Text style={styles.value}>{idLabelNumber || phone}</Text>
        </View>
      </View>

      {/* Confirm Button */}
      <TouchableOpacity style={styles.confirmBtn} onPress={onConfirm}>
        <Text style={styles.confirmText}>Confirm</Text>
      </TouchableOpacity>
    </View>


  );
};

const styles = StyleSheet.create({
  card: {
    width: wp('85%'),
    padding: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    alignSelf: 'center',
    gap: 20,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 18,
    color: '#1A1A1A',
    fontWeight: '500',
  },
  iconCircle: {
    width: 24,
    height: 24,
    borderRadius: 100,
    borderWidth: 0.5,
    borderColor: '#1A1A1A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1A1A1A',
  },
  amountBox: {
    backgroundColor: '#F8F8F8',
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 0.5,
    borderColor: '#DCDCDC',
    alignItems: 'center',
    gap: 4,
  },
  amountText: {
    fontSize: 22,
    color: '#1A1A1A',
    fontWeight: '600',
  },
  subAmountText: {
    fontSize: 16,
    color: '#1A1A1A',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 2,
  },
  label: {
    fontSize: 13,
    color: '#1A1A1A',
    fontWeight: '400',
  },
  value: {
    fontSize: 13,
    color: '#1A1A1A',
    fontWeight: '500',
  },
  walletRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  walletCircle: {
    width: 16,
    height: 16,
    backgroundColor: '#4B7BE5',
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  walletInner: {
    width: 10,
    height: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 100,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  flagCircle: {
    width: 16,
    height: 16,
    borderRadius: 100,
    backgroundColor: '#FBBF24',
    justifyContent: 'center',
    alignItems: 'center',
  },
  flagImage: {
    width: 18,
    height: 18,
  },
  confirmBtn: {
    backgroundColor: '#007337',
    padding: 12,
    borderRadius: 100,
    alignItems: 'center',
  },
  confirmText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
});

export default ConfirmPaymentCard;
