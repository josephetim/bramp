import images from '@/assets/images/images';
import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Modal from 'react-native-modal';
import { CloseIcon } from './Icons';

type ProviderOption = {
  name: string;
  icon: ImageSourcePropType;
};

type Props = {
  isVisible: boolean;
  onClose: () => void;
  onSelect: (provider: string) => void;
};

const providers: ProviderOption[] = [
  { name: 'DStv', icon: images.dstv },
  { name: 'GOtv', icon: images.gotv },
  { name: 'StarTimes', icon: images.startimes },
  { name: 'Showmax', icon: images.showmax },
];

const CableTvProviderModal: React.FC<Props> = ({ isVisible, onClose, onSelect }) => {
  return (
    <Modal isVisible={isVisible} onBackdropPress={onClose}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Select Provider</Text>
          <TouchableOpacity onPress={onClose}>
            <CloseIcon />
          </TouchableOpacity>
        </View>

        {/* Provider List */}
        {providers.map((provider) => (
          <TouchableOpacity
            key={provider.name}
            style={styles.itemWrapper}
            onPress={() => {
              onSelect(provider.name);
              onClose();
            }}
          >
            <View style={styles.itemInner}>
              <View style={styles.iconCircle}>
                <Image
                  source={provider.icon }
                  style={styles.iconImage}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.itemText}>{provider.name}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </Modal>
  );
};

export default CableTvProviderModal;

const styles = StyleSheet.create({
  container: {
    width: '90%',
    alignSelf: 'center',
    padding: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    position: 'absolute',
    bottom: 30
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A', // text-Dark-Text
  },
  closeCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderColor: '#1A1A1A',
    borderWidth: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeDot: {
    width: 6,
    height: 6,
    borderColor: '#1A1A1A',
    borderWidth: 1,
    borderRadius: 3,
  },
  itemWrapper: {
    borderBottomColor: '#E5E5E5',
    borderBottomWidth: 0.5,
    paddingVertical: 12,
  },
  itemInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderColor: '#E5E5E5',
    borderWidth: 0.5,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  iconImage: {
    width: 32,
    height: 32,
  },
  itemText: {
    fontSize: 14,
    color: '#1A1A1A',
  },
});
