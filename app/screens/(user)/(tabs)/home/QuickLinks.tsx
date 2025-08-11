import { GoBack } from '@/app/components/Icons';
import ModalFlowController from '@/app/components/ModalFlowController';
import images from '@/assets/images/images';
import { Href, router } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, FlatList, Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { responsiveFontSize as rf } from 'react-native-responsive-dimensions';

const { width } = Dimensions.get('window');

interface QuickLinkItemProps {
  label: string;
  icon: any;
  link?: Href;
  onPress?: () => void;
}

const quickLinks: QuickLinkItemProps[] = [
  { label: 'Deposit', icon: images.deposit,  },
  { label: 'Transfer', icon: images.transferIcon },
  { label: 'Buy Airtime', icon: images.airtime },
  { label: 'Buy Data', icon: images.data },
  { label: 'Betting', icon: images.betting },
  { label: 'Electricity', icon: images.electricity },
  { label: 'Cable TV', icon: images.cableTv },
  { label: 'Gift Card', icon: images.giftCard },
  { label: 'Settings', icon: images.settings },
];

const QuickLinks = () => {
    const [modalActionType, setModalActionType] = useState<string | null>(null);
    
  const openModalFlow = (actionType: string) => {
    setModalActionType(actionType);

  };
  
  const closeModalFlow = () => {
    setModalActionType(null);
  };
  const quickLinks: QuickLinkItemProps[] = [
    { label: 'Deposit', icon: images.deposit, onPress: () => openModalFlow('Deposit') },
    { label: 'Transfer', icon: images.transferIcon, onPress: () => openModalFlow('Transfer')},
    { label: 'Buy/Sell', icon: images.sell, onPress: () => {router.push("/screens/(user)/(tabs)/swap")} },

    { label: 'Airtime', icon: images.airtime, onPress: () => {router.push("/components/AirtimePurchase")} },
    { label: 'Data', icon: images.data, onPress: () => {router.push("/components/DataPurchase")}},
    { label: 'Betting', icon: images.betting, onPress: () => {router.push('/components/BettingUtilities')} },
    { label: 'Electricity', icon: images.electricity, onPress: () => {router.push("/components/ElectricityUtility")} },
    { label: 'Cable TV', icon: images.cableTv, onPress: () => router.push('/components/CableTvUtilities') },
    { label: 'Gift Card', icon: images.giftCard, onPress: () => {router.push} },
  ];
  
  
  return (
    <SafeAreaView style={styles.wrapper}>

    {/* Modal Flow For Deposits and Transfers */}
    {modalActionType && (
      <ModalFlowController
        actionType={modalActionType}
        visible={true}
        onClose={closeModalFlow}
        closeModalFlow={closeModalFlow}
    
      />
    )}

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <GoBack />
          <Text style={styles.heading}>Quick Links</Text>
        </View>
      </View>

      {/* Links Grid */}
      <FlatList
        data={quickLinks}
        numColumns={3}
        keyExtractor={(item, index) => `${item.label}-${index}`}
        contentContainerStyle={styles.gridContainer}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={item.onPress } style={styles.linkItem}>
            <View style={styles.iconContainer}>
              <Image source={item.icon} style={styles.iconStyle} />
            </View>
            <Text style={styles.linkLabel}>{item.label}</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    paddingTop: 20,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  header: {
    marginBottom: 20,
  },
  roundedOutline: {
    width: 24,
    height: 24,
    borderRadius: 999,
    borderColor: '#04080b',
    borderWidth: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-end',
    marginBottom: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  heading: {
    fontSize: rf(2.2),
    fontWeight: '600',
    color: '#04080b',
    fontFamily: 'Geist',
  },
  gridContainer: {
    paddingBottom: 32,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  linkItem: {
    width: (width - 64) / 3, // padding and gaps accounted
    alignItems: 'center',
    gap: 6,
  },
  iconContainer: {
    width: 48,
    height: 48,
    padding: 8,
    backgroundColor: '#007337',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    borderColor: '#cfd1d3',
    borderWidth: 0.2,
  },
  iconStyle: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  linkLabel: {
    fontSize: rf(1.6),
    fontWeight: '400',
    color: '#04080b',
    fontFamily: 'Geist',
  },
});

export default QuickLinks;
