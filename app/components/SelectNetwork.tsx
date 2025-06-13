import { CloseIcon, RightArrow } from '@/app/components/Icons';
import images from '@/assets/images/images';
import { router } from 'expo-router';
import React from 'react';
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Modal from 'react-native-modal';

const { width } = Dimensions.get('window');

const pushRouter = () => router.push("/screens/(user)/(tabs)/home/DepositCrypto")

const networks = ['Bitcoin', 'BSC (BEP20)', 'Bitcoin (Legacy)'];

interface SelectNetworkProps {
    isVisibleProps: boolean;
    handleCloseModal: () => void;
}

const SelectNetwork: React.FC<SelectNetworkProps> = ({isVisibleProps, handleCloseModal}) => {
  const handleSelectNetwork = (network: string) => {
    console.log(`Selected: ${network}`);
    handleCloseModal();
    router.push('/components/DepositCrypto')
  };

  return (
    <Modal isVisible={isVisibleProps} >
        <View>
            <ScrollView contentContainerStyle={styles.container}>
                <View style={styles.card}>
                    {/* Header */}
                    <View style={styles.headerRow}>
                        <Text style={styles.headerText}>Select Network</Text>
                        <TouchableOpacity onPress={handleCloseModal} style={styles.circleOutline}>
                            <CloseIcon />
                        </TouchableOpacity>
                    </View>

            {/* Info Box */}
            <View style={styles.infoBox}>
            <View style={styles.infoRow}>
                <Image source={images.warningIcon} style={{width:24, height:24, objectFit: 'contain'}} />
                <Text style={styles.infoText}>
                Please ensure the network you select here matches the network of
                the sender’s wallet
                </Text>
            </View>
            </View>

            {/* Networks List */}
            <Text style={styles.networkLabel}>Networks</Text>
            <View style={styles.networkList}>
            {networks.map((network) => (
                <TouchableOpacity
                key={network}
                style={styles.networkItem}
                onPress={() => handleSelectNetwork(network)}
                >
                <Text style={styles.networkText}>{network}</Text>
                <View style={styles.arrowIcon}>
                    <RightArrow />
                </View>
                </TouchableOpacity>
            ))}
            </View>
        </View>
        </ScrollView>
        </View>
    </Modal>
    
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  card: {
    width: width * 0.9,
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 20,
    gap: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 18,
    color: '#04080b',
    fontWeight: '500',
  },
  circleOutline: {
    width: 24,
    height: 24,
    borderRadius: 999,
    borderWidth: 0.5,
    borderColor: '#04080b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerCircle: {
    width: 7,
    height: 7,
    borderWidth: 1,
    borderColor: '#0a0712',
  },
  infoBox: {
    backgroundColor: '#faf4ed',
    borderRadius: 12,
    padding: 12,
    borderWidth: 0.2,
    borderColor: '#ff6700',
  },
  infoRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'flex-start',
  },
  orangeSquare: {
    width: 18,
    height: 18,
    backgroundColor: '#ff6700',
    marginTop: 3,
  },
  infoText: {
    color: '#04080b',
    fontSize: 14,
    flex: 1,
  },
  networkLabel: {
    color: '#04080b',
    fontSize: 16,
    fontWeight: '500',
  },
  networkList: {
    gap: 16,
  },
  networkItem: {
    backgroundColor: '#fafffc',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 0.5,
    borderColor: '#cfd1d3',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  networkText: {
    fontSize: 14,
    color: '#04080b',
  },
  arrowIcon: {
    width: 16,
    height: 16,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowInner: {
    width: 6,
    height: 10,
    backgroundColor: '#04080b',
  },
});

export default SelectNetwork;
