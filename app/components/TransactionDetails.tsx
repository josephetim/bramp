import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import * as FileSystem from 'expo-file-system';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import React, { useRef } from 'react';
import {
  Alert,
  Button,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Modal from 'react-native-modal';
import ViewShot, { captureRef } from 'react-native-view-shot';
import { GoBack } from './Icons';

type TransactionStatus = 'Successful' | 'Pending' | 'Failed';

type TransactionType =
  | 'Airtime'
  | 'Data'
  | 'Betting'
  | 'Electricity'
  | 'Cabletv';

interface TransactionDetailsProps {
  transactionId: string;
  amount: string;
  type: TransactionType;
  date: string;
  status: TransactionStatus;
  details: Record<string, string>;
  onBackPress?: () => void;
  isVisible: boolean;
}

const FIELD_LABELS: Record<TransactionType, [string, string][]> = {
  Airtime: [
    ['networkProvider', 'Network Provider'], 
    ['phoneNumber', 'Phone Number']
  ],
  Data: [
    ['networkProvider', 'Network Provider'],
    ['dataPlan', 'Data Plan'],
  ],
  Betting: [
    ['userId', 'User ID'],
    ['provider', 'Betting Provider'],
  ],
  Electricity: [
    ['meterNumber', 'Meter Number'],
    ['provider', 'Service Provider'],
    ['name', 'Name'],
  ],
  Cabletv: [
    ['accountId', 'Account ID'],
    ['provider', 'Service Provider'],
    ['name', 'Name'],
  ],
};

const TransactionDetails: React.FC<TransactionDetailsProps> = ({
  transactionId,
  amount,
  type,
  date,
  status,
  details,
  onBackPress,
  isVisible,
}) => {
  const viewRef = useRef<View>(null);

  const statusColor =
    status === 'Successful' ? '#0B8F44' : status === 'Pending' ? '#FFA500' : '#FF0000';

  const getIcon = () => {
    if (status === 'Successful') return 'checkmark';
    if (status === 'Pending') return 'time';
    return 'close';
  };

  const copyToClipboard = async () => {
    await Clipboard.setStringAsync(transactionId);
    Alert.alert('Copied', 'Transaction ID copied to clipboard');
  };

  const handleExportImage = async () => {
    try {
      const uri = await captureRef(viewRef, {
        format: 'png',
        quality: 1,
      });
      await Sharing.shareAsync(uri);
    } catch (error) {
      Alert.alert('Error', 'Failed to export image');
    }
  };

  const handleExportPDF = async () => {
    const html = `
      <html>
        <body>
          <h2>Transaction Receipt</h2>
          <p><strong>Transaction Type:</strong> ${type}</p>
          <p><strong>Date:</strong> ${date}</p>
          <p><strong>Amount:</strong> ${amount}</p>
          <p><strong>Status:</strong> ${status}</p>
          ${FIELD_LABELS[type]
            .map(([key, label]) => `<p><strong>${label}:</strong> ${details[key] || '-'}</p>`)
            .join('')}
          <p><strong>Transaction ID:</strong> ${transactionId}</p>
        </body>
      </html>
    `;

    const { uri } = await Print.printToFileAsync({ html });

    const pdfUri = FileSystem.documentDirectory + 'transaction.pdf';
    await FileSystem.moveAsync({ from: uri, to: pdfUri });

    await Sharing.shareAsync(pdfUri);
  };

  return (
    <Modal isVisible={isVisible}>
      <ScrollView contentContainerStyle={styles.container}>
        <ViewShot ref={viewRef} options={{ format: 'png', quality: 1 }}>
          {/* Header */}
          <View style={styles.header}>
            <GoBack/>
            <Text style={styles.title}>Transaction Details</Text>
            <View style={{ width: 24 }} />
          </View>

          {/* Summary Card */}
          <View style={styles.card}>
            <Text style={styles.cardLabel}>{type}</Text>
            <Text style={styles.cardAmount}>{amount}</Text>
            <View style={styles.statusContainer}>
              <View style={[styles.statusIcon, { backgroundColor: statusColor }]}>
                <Ionicons name={getIcon()} size={10} color="white" />
              </View>
              <Text style={styles.statusText}>{status}</Text>
            </View>
          </View>

          {/* Dynamic Info Section */}
          <View style={styles.infoSection}>
            <View>
              <Text style={styles.label}>Transaction ID</Text>
              <TouchableOpacity style={styles.row} onPress={copyToClipboard}>
                <Text style={styles.boldText}>{transactionId}</Text>
                <Ionicons name="copy" size={16} color="#0B8F44" />
              </TouchableOpacity>
            </View>

            <View style={styles.rowBetween}>
              <Text style={styles.label}>Transaction Type</Text>
              <Text style={styles.boldText}>{type}</Text>
            </View>

            <View style={styles.rowBetween}>
              <Text style={styles.label}>Date</Text>
              <Text style={styles.boldText}>{date}</Text>
            </View>

            <View style={styles.rowBetween}>
              <Text style={styles.label}>Amount</Text>
              <Text style={styles.boldText}>{amount}</Text>
            </View>

            {FIELD_LABELS[type].map(([key, label]) => (
              details[key] ? (
                <View style={styles.rowBetween} key={key}>
                  <Text style={styles.label}>{label}</Text>
                  <Text style={styles.boldText}>{details[key]}</Text>
                </View>
              ) : null
            ))}
          </View>
        </ViewShot>

        {/* Buttons */}
        <View style={{ marginTop: 30, gap: 10 }}>
        <Button title="Share as Image" onPress={handleExportImage} />

          <Button title="Download as PDF" onPress={handleExportPDF} />
        </View>
      </ScrollView>
    </Modal>
  );
};




const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '500',
    color: '#000',
  },
  card: {
    backgroundColor: '#F8F8F8',
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    marginBottom: 30,
  },
  cardLabel: {
    fontSize: 16,
    color: '#333',
  },
  cardAmount: {
    fontSize: 24,
    fontWeight: '600',
    color: '#000',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  statusIcon: {
    width: 20,
    height: 20,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  statusText: {
    fontSize: 14,
    color: '#000',
  },
  infoSection: {
    gap: 20,
  },
  label: {
    fontSize: 14,
    color: '#666',
  },
  boldText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

export default TransactionDetails;
