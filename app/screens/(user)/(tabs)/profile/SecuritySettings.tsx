import { GoBack, RightArrow } from '@/app/components/Icons';
import React from 'react';
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');

const SecuritySettings: React.FC = () => {
  const [is2FAEnabled, setIs2FAEnabled] = React.useState(false);
  const [isBiometricsEnabled, setIsBiometricsEnabled] = React.useState(false);

  return (
    <ScrollView contentContainerStyle={styles.container}>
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
          onToggle={() => setIs2FAEnabled(!is2FAEnabled)}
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
}) => {
  return (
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
          thumbColor={switchValue ? '#fff' : '#fff'}
        />
      ) : (
        <View style={styles.arrowBox}>
          <RightArrow />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 30,
    paddingTop: 55,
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
  arrow: {
    width: 6,
    height: 11,
    backgroundColor: '#04080b',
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
});

export default SecuritySettings;
