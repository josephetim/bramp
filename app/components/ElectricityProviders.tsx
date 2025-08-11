import images from '@/assets/images/images';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CloseIcon } from './Icons';

const providers = [
  { name: 'Ikeja Electric', image: images.ikejaElectric },
  { name: 'Eko Electric', image: images.ekoElectric },
  { name: 'Port Harcourt Electric', image: images.portHacourtElectric },
  { name: 'Jos Electric', image: images.josElectric },
  { name: 'Ibadan Electric', image: images.ibadanElectric },
  { name: 'Kaduna Electric', image: images.kadunaElectric },
  { name: 'Abuja Electric', image: images.abujaElectric },
  { name: 'Enugu Electric', image: images.enuguElectric },
  { name: 'Benin Electric', image: images.beninElectric },
  { name: 'Aba Electric', image: images.abaElectric },
];

const ElectricityProviderList = ({ onSelect, onClose }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Select Provider</Text>
        <TouchableOpacity onPress={onClose}>
          <CloseIcon />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.listContainer}>
        {providers.map((provider, index) => (
          <TouchableOpacity
            key={index}
            style={styles.listItem}
            onPress={() => onSelect && onSelect(provider)}
          >
            <View style={styles.providerItem}>
              <View style={styles.imageWrapper}>
                <Image source={provider.image} style={styles.image} />
              </View>
              <Text style={styles.providerName}>{provider.name}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    padding: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    position: "absolute",
    bottom:0
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
  },
  listContainer: {
    paddingBottom: 20,
  },
  listItem: {
    paddingVertical: 12,
    borderBottomWidth: 0.2,
    borderBottomColor: '#dcdcdc',
  },
  providerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  imageWrapper: {
    width: 32,
    height: 32,
    borderRadius: 999,
    borderWidth: 0.2,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  image: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  providerName: {
    fontSize: 14,
    color: '#000000',
  },
});

export default ElectricityProviderList;
