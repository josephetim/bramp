import { CloseIcon, RightArrow } from '@/app/components/Icons';
import images from '@/assets/images/images';
import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Modal from 'react-native-modal';
import { getDepositAddress } from '../api/services/walletService';
import { useAlert } from '../context/AlertContext';

const { width } = Dimensions.get('window');

const networkOptions = {
  BTC: [{ name: 'Bitcoin', network: 'BTC' }],
  ETH: [{ name: 'Ethereum ERC20', network: 'ETH' }],
  USDT: [
    { name: 'Ethereum ERC20', network: 'ETH' },
    { name: 'Tron TRC20', network: 'TRX' },
    { name: 'BSC (BEP20)', network: 'BSC' },
  ],
  USDC: [
    { name: 'Ethereum ERC20', network: 'ETH' },
    { name: 'BSC (BEP20)', network: 'BSC' },
  ],
  SOL: [{ name: 'Solana (SOL)', network: 'SOL' }],
  BNB: [{name: 'Ethereum ERC20', network: 'ETH' }, {name: 'BSC (BEP20)', network: 'BSC'}],
  TRC: [{name: 'Tron TRC20', network: 'TRX' }],
  MATIC: [{name: 'Ethereum ERC20', network: 'ETH'}],
  AVAX: [{name: 'BSC (BEP20)', network: 'BSC'}]



};

type TokenType =
  | { code: keyof typeof networkOptions; symbol?: never }
  | { symbol: keyof typeof networkOptions; code?: never };

interface SelectNetworkProps {
  isVisibleProps: boolean;
  handleCloseModal: () => void;
  token?:{ code: keyof typeof networkOptions };
  isAssetFlow: boolean;
}

const SelectNetwork: React.FC<SelectNetworkProps> = ({ isVisibleProps, token, handleCloseModal, isAssetFlow }) => {
  const { showAlert } = useAlert();
  const [loadingNetwork, setLoadingNetwork] = useState<string | null>(null);

  const availableNetworks = useMemo(() => {
    return token?.code ? networkOptions[token.code] || [] : [];
  }, [token, isAssetFlow]);

  const handleSelectNetwork = async (network: string) => {

    setLoadingNetwork(network);
    const dataToSend = {
      tokenSymbol: token?.code,
      network: network
    }
    try {
      const response = await getDepositAddress(dataToSend);
      
      if (response) {
        console.log("response Address", response.data.address, "network", network)
        router.push({
          pathname: '/components/DepositCrypto',
          params: { walletAddress: response.data.address, network, qrCode: response.data.qrCode.dataUrl, name: token?.name },
        });
      }
    } catch (error: any) {
      showAlert('error', error?.message || 'Something went wrong', 'Error');
    } finally {
      setLoadingNetwork(null);
      handleCloseModal();
    }
  };

  return (
    <Modal isVisible={isVisibleProps} onBackdropPress={handleCloseModal}>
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

            {/* Info */}
            <View style={styles.infoBox}>
              <View style={styles.infoRow}>
                <Image source={images.warningIcon} style={{ width: 24, height: 24 }} />
                <Text style={styles.infoText}>
                  Please ensure the network you select here matches the network of the sender’s wallet.
                </Text>
              </View>
            </View>

            {/* Networks */}
            <Text style={styles.networkLabel}>Networks</Text>
            <View style={styles.networkList}>
              {availableNetworks.map((item) => (
                <TouchableOpacity
                  key={item.network}
                  style={styles.networkItem}
                  onPress={() => handleSelectNetwork(item.network)}
                  disabled={loadingNetwork !== null}
                >
                  <Text style={styles.networkText}>{item.name}</Text>
                  <View style={styles.arrowIcon}>
                    {loadingNetwork === item.network ? (
                      <ActivityIndicator size="small" color="grey" />
                    ) : (
                      <RightArrow />
                    )}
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
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SelectNetwork;
