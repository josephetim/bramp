import { GoBack, QuestionMark } from '@/app/components/Icons';
import images from '@/assets/images/images';
import React from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

const DepositFiat: React.FC = () => {
  const details = [
    { label: 'Account Number', value: '3458972938', copy: true },
    { label: 'Bank Name', value: 'United Bank of Africa', copy: true },
    { label: 'Account Name', value: 'Bp/Moises Alvaro Caicedo', copy: true },
    { label: 'Transaction Fee', value: '₦100', copy: false },
    { label: 'Maximum daily deposit', value: '₦5,000,000', copy: false },
  ];

  const limits = {
    label: 'Deposit limit',
    range: ['₦1,000', '₦3,000,000'],
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.headerActions}>
        <GoBack />
        <QuestionMark />
      </View>

      <View style={styles.contentWrapper}>
        <Text style={styles.title}>Deposit NGNB</Text>
        <Text style={styles.subtitle}>Make a transfer to your account details below</Text>

        {details.map((item, index) => (
          <View key={index} style={styles.detailBlock}>
            <Text style={styles.label}>{item.label}</Text>
            <View style={styles.valueRow}>
              <Text style={styles.value}>{item.value}</Text>
              {item.copy && <Image style={{width: 16, height: 16}} source={images.copy}/>}
            </View>
          </View>
        ))}

        <View style={styles.detailBlock}>
          <Text style={styles.label}>{limits.label}</Text>
          <View style={styles.limitRow}>
            <Text style={styles.value}>{limits.range[0]}</Text>
            <Text style={styles.separator}> - </Text>
            <Text style={styles.value}>{limits.range[1]}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.button}>
         <Image source={images.share} style={{width: 20, height: 20}} />
          <Text style={styles.buttonText}>Share Details</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    paddingTop: 114,
    paddingHorizontal: 24,
  },
  contentWrapper: {
    gap: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '500',
    color: '#04080b',
    fontFamily: 'Geist',
  },
  subtitle: {
    fontSize: 14,
    color: '#04080b',
    fontFamily: 'Geist',
    lineHeight: 17,
  },
  detailBlock: {
    borderBottomWidth: 0.5,
    borderBottomColor: '#cfd1d3',
    paddingBottom: 12,
    marginBottom: 16,
  },
  label: {
    fontSize: 12,
    color: '#04080b',
    marginBottom: 4,
    fontFamily: 'Geist',
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  value: {
    fontSize: 16,
    color: '#04080b',
    fontWeight: '500',
    fontFamily: 'Geist',
  },
  copyIcon: {
    width: 16,
    height: 16,
    borderWidth: 1,
    borderColor: '#007337',
  },
  limitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  separator: {
    fontSize: 14,
    color: '#04080b',
    fontFamily: 'Geist',
  },
  button: {
    height: 48,
    backgroundColor: '#007337',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  shareIcon: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: 'white',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontFamily: 'Geist',
  },
  headerActions: {
    position: 'absolute',
    top: 66,
    left: 24,
    width: width - 48,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  iconWrapper: {
    width: 24,
    height: 24,
    borderRadius: 50,
    borderWidth: 0.5,
    borderColor: '#04080b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconLine: {
    width: 6,
    height: 11,
    backgroundColor: '#04080b',
  },
  iconLineThick: {
    width: 8,
    height: 11.5,
    backgroundColor: '#04080b',
  },
});

export default DepositFiat;
