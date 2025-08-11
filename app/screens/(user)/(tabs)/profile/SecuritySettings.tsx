import { set2FA, verify2FA } from '@/app/api/services/authService';
import GoogleAuthModal from '@/app/components/GoogleAuthModal';
import { GoBack, RightArrow } from '@/app/components/Icons';
import { useAlert } from '@/app/context/AlertContext';
import * as Clipboard from 'expo-clipboard';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Modal from 'react-native-modal';

const { width } = Dimensions.get('window');

const SecuritySettings: React.FC = () => {
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);
  const [isBiometricsEnabled, setIsBiometricsEnabled] = useState(false);
  const [qrCodeDataURL, setQrCodeDataURL] = useState('');
  const [manualEntryKey, setManualEntryKey] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [show2FAModal, setShow2FAModal] = useState(false);

  const { showAlert } = useAlert();

  const fetch2FASetup = async () => {
    try {
      setIsLoading(true);
      const response = await set2FA();
      setQrCodeDataURL(response.qrCodeDataURL);
      setManualEntryKey(response.manualEntryKey);
      setShow2FAModal(true); // Show QR modal
    } catch (error) {
      showAlert('error', 'Failed to load 2FA details.', 'Error');
      setIs2FAEnabled(false); // Reset switch
    } finally {
      setIsLoading(false);
    }
  };

  const verifyTwoFactorAuth = async (otp: string) => {
    try {
      const response = await verify2FA({ token: otp });

      if (response.verified) {
        showAlert('success', '2FA verified and enabled successfully!');
        setShowOtpModal(false);
        setShow2FAModal(false);
        setIs2FAEnabled(true);
      } else {
        showAlert('error', response.message || 'Invalid OTP');
        setIs2FAEnabled(false);
      }
    } catch (error) {
      showAlert('error', 'Verification failed.');
      setIs2FAEnabled(false);
    }
  };

  const handleToggle2FA = (value: boolean) => {
    if (value) {
      setIs2FAEnabled(true); // Temporarily show modal
      fetch2FASetup();
    } else {
      setIs2FAEnabled(false);
      // Optional: hit backend to disable 2FA if needed
    }
  };

  const handleCopy = async (text: string, label = 'Copied') => {
    await Clipboard.setStringAsync(text);
    Alert.alert(label, `${label} to clipboard`);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* QR Setup Modal */}
      <Modal isVisible={show2FAModal}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>
            Scan QR Code or enter Key in Authenticator App
          </Text>

          {isLoading ? (
            <ActivityIndicator size="large" color="#0B8F44" />
          ) : (
            <>
              {qrCodeDataURL ? (
                <Image
                  source={{ uri: qrCodeDataURL }}
                  style={styles.qrImage}
                  resizeMode="contain"
                />
              ) : null}

              {manualEntryKey ? (
                <TouchableOpacity onPress={() => handleCopy(manualEntryKey, 'Manual Key')}>
                  <Text style={styles.manualKey}>
                    {manualEntryKey}{' '}
                    <Text style={[styles.copyText]}>[Tap to Copy]</Text>
                  </Text>
                </TouchableOpacity>
              ) : null}

              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => {
                  setShow2FAModal(false);
                  setShowOtpModal(true); // Proceed to OTP input
                }}
              >
                <Text style={styles.closeText}>Continue</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </Modal>

      {/* OTP Modal */}
      <GoogleAuthModal
        visible={showOtpModal}
        onClose={() => {
          setShowOtpModal(false);
          setIs2FAEnabled(false);
        }}
        onAuthorize={verifyTwoFactorAuth}
      />

      {/* Settings UI */}
      <View style={styles.header}>
        <View style={styles.backButton}>
          <GoBack />
        </View>
        <Text style={styles.title}>Security Settings</Text>
        <View style={{ width: 24, height: 24 }} />
      </View>

      <View style={styles.section}>
        <SettingItem title="Password" subtitle="Manage your password" />
        <SettingItem
          title="Transaction Pin"
          subtitle="Manage your 4-digit transaction pin"
        />
        <SettingItem
          title="Two-Factor Authentication (2FA)"
          subtitle="Secure your assets from theft with 2FA"
          switchValue={is2FAEnabled}
          onToggle={() => handleToggle2FA(!is2FAEnabled)}
        />
        <SettingItem
          title="Turn on Biometrics"
          subtitle="Login with your face ID or fingerprint"
          switchValue={isBiometricsEnabled}
          onToggle={() => setIsBiometricsEnabled(!isBiometricsEnabled)}
        />
        <TouchableOpacity style={styles.deleteContainer}>
          <Text style={styles.deleteText}>Delete Account</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

interface SettingItemProps {
  title: string;
  subtitle: string;
  switchValue?: boolean;
  onToggle?: () => void;
}

const SettingItem: React.FC<SettingItemProps> = ({
  title,
  subtitle,
  switchValue,
  onToggle,
}) => (
  <View style={styles.itemContainer}>
    <View style={styles.textContainer}>
      <Text style={styles.itemTitle}>{title}</Text>
      <Text style={styles.itemSubtitle}>{subtitle}</Text>
    </View>
    {typeof switchValue === 'boolean' ? (
      <Switch
        value={switchValue}
        onValueChange={onToggle}
        trackColor={{ false: '#d7d8da', true: '#4CAF50' }}
        thumbColor={switchValue ? '#4CAF50' : '#fff'}
      />
    ) : (
      <View style={styles.arrowBox}>
        <RightArrow />
      </View>
    )}
  </View>
);

const styles = StyleSheet.create({
  container: {
    paddingVertical: 22,
    paddingHorizontal: 24,
    backgroundColor: '#fff',
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  backButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#04080b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
    color: '#04080b',
  },
  section: {
    gap: 24,
  },
  itemContainer: {
    borderBottomWidth: 0.5,
    borderBottomColor: '#cfd1d3',
    paddingBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textContainer: {
    gap: 4,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#04080b',
  },
  itemSubtitle: {
    fontSize: 14,
    fontWeight: '400',
    color: '#04080b',
  },
  arrowBox: {
    width: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteContainer: {
    alignItems: 'flex-end',
  },
  deleteText: {
    color: '#ff3b3b',
    fontSize: 16,
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 14,
    alignItems: 'center',
    gap: 20,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    color: '#000',
  },
  qrImage: {
    width: 200,
    height: 200,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  manualKey: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
  copyText: {
    color: '#0B8F44',
    fontSize: 14,
  },
  closeButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#0B8F44',
    borderRadius: 8,
  },
  closeText: {
    color: '#fff',
    fontWeight: '500',
  },
});

export default SecuritySettings;
