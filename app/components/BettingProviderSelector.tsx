import images from '@/assets/images/images';
import React from 'react';
import {
    Image, ScrollView, StyleSheet,
    Text,
    TextInput, TouchableOpacity,
    View
} from 'react-native';
import { CloseIcon } from './Icons';

const providers = [
  { name: 'Bet9ja', color: '#ffffff', logo: images.bet9ja, outline: true },
  { name: '1XBet', color: '#0c4a6e', logo: images.onexbet },
  { name: 'Betway', color: '#262626', logo: images.betway },
  { name: 'Merrybet', color: '#000000', logo: images.merrybet },
  { name: 'Livescorebet', color: '#ea580c', logo: images.livescorebet },
  { name: 'BetKing', color: '#ffffff', logo: images.betking },
  { name: 'NaijaBet', color: '#ffffff', logo: images.naijabet },
  { name: 'BangBet', color: '#f5f5f5', logo: images.bangbet },
  { name: 'Betland', color: '#ffffff', logo: images.betland },
  { name: 'NairaBet', color: '#ffffff', logo: images.nairabet },
  { name: 'CloudBet', color: '#1c1917', logo: images.cloudbet },
  { name: 'SupaBet', color: '#facc15', logo: images.avatar },
  { name: 'BetLion', color: '#eab308', logo: images.avatar }
];

const ProviderSelector = ({ onSelect, onClose }) => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 20 }}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Select Provider</Text>
        <TouchableOpacity onPress={onClose}>
        <CloseIcon />
        </TouchableOpacity>
       
      </View>

      <View style={styles.searchBox}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search provider"
          placeholderTextColor="#9ca3af"
        />
      </View>

      <Text style={styles.trendingText}>Trending</Text>
      <View style={styles.trendingRow}>
        {providers.slice(0, 3).map((p, index) => (
          <TouchableOpacity key={index} style={styles.trendingItem} onPress={() => onSelect?.(p)}>
            <View style={[styles.iconCircle, { backgroundColor: p.color, borderWidth: p.outline ? 1 : 0 }]}>
              <Image source={p.logo} style={styles.iconImage} />
            </View>
            <Text style={styles.providerLabel}>{p.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {providers.slice(3).map((p, index) => (
        <TouchableOpacity key={index + 3} style={styles.providerRow} onPress={() => onSelect?.(p)}>
          <View style={styles.providerRowContent}>
            <View style={[styles.listIconCircle, { backgroundColor: p.color }]}>
              <Image source={p.logo} style={styles.listIconImage} />
            </View>
            <Text style={styles.providerLabel}>{p.name}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 24,
    paddingTop: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: '100%'
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  headerText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937'
  },
  closeButtonOuter: {
    width: 24,
    height: 24,
    borderRadius: 999,
    borderWidth: 0.5,
    borderColor: '#1f2937',
    justifyContent: 'center',
    alignItems: 'center'
  },
  closeButtonInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#1f2937'
  },
  searchBox: {
    borderWidth: 0.5,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    marginBottom: 24
  },
  searchInput: {
    fontSize: 16,
    color: '#6b7280'
  },
  trendingText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#9ca3af',
    marginBottom: 12
  },
  trendingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24
  },
  trendingItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconImage: {
    width: 28,
    height: 28,
    resizeMode: 'contain'
  },
  providerLabel: {
    fontSize: 12,
    color: '#1f2937',
    marginTop: 4
  },
  providerRow: {
    borderBottomWidth: 0.2,
    borderColor: '#d1d5db',
    paddingVertical: 12
  },
  providerRowContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  listIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center'
  },
  listIconImage: {
    width: 22,
    height: 22,
    resizeMode: 'contain'
  }
});

export default ProviderSelector;
