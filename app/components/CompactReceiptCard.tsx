import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface CompactReceiptCardProps {
  transactionType: string;
  date: string;
  amount: string;
  status: string;
  transactionId: string;
  supportEmail?: string;
  // Dynamic fields for different transaction types
  networkProvider?: string;
  phoneNumber?: string;
  dataPlan?: string;
  userId?: string;
  provider?: string;
  meterNumber?: string;
  accountId?: string;
  name?: string;
  [key: string]: any; // Allow for additional dynamic fields
}

export const CompactReceiptCard: React.FC<CompactReceiptCardProps> = ({
  transactionType,
  date,
  amount,
  status,
  transactionId,
  supportEmail = 'support@bramp.io',
  ...dynamicFields
}) => {
  const renderRow = (label: string, value: string) => (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );

  // Function to get relevant fields based on transaction type
  const getRelevantFields = () => {
    const fields = [];
    
    // Always show these core fields
    fields.push({ label: 'Transaction Type', value: transactionType });
    fields.push({ label: 'Date', value: date });
    fields.push({ label: 'Amount', value: amount });
    
    // Add transaction-specific fields
    if (dynamicFields.networkProvider) {
      fields.push({ label: 'Network Provider', value: dynamicFields.networkProvider });
    }
    
    if (dynamicFields.phoneNumber) {
      fields.push({ label: 'Phone Number', value: dynamicFields.phoneNumber });
    }
    
    if (dynamicFields.dataPlan) {
      fields.push({ label: 'Data Plan', value: dynamicFields.dataPlan });
    }
    
    if (dynamicFields.provider) {
      fields.push({ label: 'Provider', value: dynamicFields.provider });
    }
    
    if (dynamicFields.meterNumber) {
      fields.push({ label: 'Meter Number', value: dynamicFields.meterNumber });
    }
    
    if (dynamicFields.accountId) {
      fields.push({ label: 'Account ID', value: dynamicFields.accountId });
    }
    
    if (dynamicFields.userId) {
      fields.push({ label: 'User ID', value: dynamicFields.userId });
    }
    
    if (dynamicFields.name) {
      fields.push({ label: 'Name', value: dynamicFields.name });
    }
    
    // Add any other dynamic fields that weren't explicitly handled
    Object.entries(dynamicFields).forEach(([key, value]) => {
      if (value && typeof value === 'string' && 
          !['networkProvider', 'phoneNumber', 'dataPlan', 'provider', 
            'meterNumber', 'accountId', 'userId', 'name'].includes(key)) {
        // Convert camelCase to Title Case for display
        const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
        fields.push({ label, value });
      }
    });
    
    // Always show status and transaction ID at the end
    fields.push({ label: 'Status', value: status });
    fields.push({ label: 'Transaction ID', value: transactionId });
    
    return fields;
  };

  return (
    <View style={styles.container}>
      {/* Brand */}
      <View style={styles.brand}>
        <View style={styles.brandIconWrapper}>
          <View style={styles.brandIconBox} />
        </View>
        <Text style={styles.brandText}>bramp</Text>
      </View>

      {/* Title */}
      <View style={styles.section}>
        <Text style={styles.title}>Transaction Receipt</Text>

        <View style={styles.rowContainer}>
          {getRelevantFields().map((field, index) => (
            <View key={index} style={styles.row}>
              <Text style={styles.rowLabel}>{field.label}</Text>
              <Text style={styles.rowValue}>{field.value}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          If you have any questions or would like more information, contact support{' '}
          <Text style={styles.email}>{supportEmail}</Text>
        </Text>
        <View style={styles.footerThanks}>
          <Text style={styles.thankText}>Thanks for choosing Bramp.</Text>
          <View style={styles.footerIconContainer}>
            <View style={styles.footerIconDark} />
            <View style={styles.footerIconBright} />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 32,
    borderRadius: 16,
    alignItems: 'center',
    gap: 48,
    width: '100%',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 32,
  },
  brandIconWrapper: {
    width: 32,
    height: 32,
    backgroundColor: '#3B82F6', // Primary Button
    borderRadius: 8,
    padding: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandIconBox: {
    width: 24,
    height: 20,
    backgroundColor: '#fff',
    borderWidth: 0.5,
    borderColor: '#fff',
  },
  brandText: {
    fontSize: 24,
    color: '#3B82F6',
    fontWeight: '600',
    letterSpacing: 1,
  },
  section: {
    width: '100%',
    alignItems: 'center',
    gap: 24,
  },
  title: {
    fontSize: 20,
    color: '#111827',
    fontWeight: '500',
  },
  rowContainer: {
    width: '100%',
    gap: 4,
  },
  row: {
    borderBottomWidth: 0.5,
    borderBottomColor: '#E5E7EB',
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rowLabel: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '500',
  },
  rowValue: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '400',
  },
  footer: {
    width: '100%',
    gap: 16,
  },
  footerText: {
    fontSize: 12,
    color: '#4B5563',
  },
  email: {
    color: '#3B82F6',
  },
  footerThanks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  thankText: {
    fontSize: 12,
    color: '#4B5563',
  },
  footerIconContainer: {
    width: 14,
    height: 14,
    position: 'relative',
  },
  footerIconDark: {
    width: 14,
    height: 12,
    backgroundColor: '#312E81',
    borderWidth: 0.5,
    borderColor: '#312E81',
    position: 'absolute',
    top: 1,
    left: 0.3,
  },
  footerIconBright: {
    width: 14,
    height: 12,
    backgroundColor: '#A3E635',
    borderWidth: 0.5,
    borderColor: '#312E81',
    position: 'absolute',
    top: 1,
    left: 0.3,
  },
});