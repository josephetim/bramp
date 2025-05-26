import React, { useState } from 'react';
import { Dimensions, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

const SecuritySettings: React.FC = () => {
  const [isBiometricEnabled, setIsBiometricEnabled] = useState(false);

  const toggleBiometric = () => setIsBiometricEnabled(previous => !previous);

  return (
    <View style={styles.container}>
      <View style={styles.contentWrapper}>
        <View style={styles.header}>
          <View style={styles.circleIcon}>
            <View style={styles.arrowIcon} />
          </View>
          <Text style={styles.headerText}>Security Settings</Text>
          <View style={{ width: 24, height: 24 }} />
        </View>

        <View style={styles.settingsSection}>
          {settings.map(({ title, subtitle }, index) => (
            <TouchableOpacity
              key={index}
              style={styles.settingRow}
              activeOpacity={0.7}
            >
              <View style={styles.textBlock}>
                <Text style={styles.settingTitle}>{title}</Text>
                <Text style={styles.settingSubtitle}>{subtitle}</Text>
              </View>
              <View style={styles.arrowSmall}>
                <View style={styles.arrowLine} />
              </View>
            </TouchableOpacity>
          ))}

          <View style={styles.settingRow}>
            <View style={styles.textBlock}>
              <Text style={styles.settingTitle}>Turn on Biometrics</Text>
              <Text style={styles.settingSubtitle}>Login with your face ID or fingerprint</Text>
            </View>
            <Switch
              value={isBiometricEnabled}
              onValueChange={toggleBiometric}
              trackColor={{ false: '#D7D9DA', true: '#4CAF50' }}
              thumbColor={isBiometricEnabled ? '#fff' : '#fff'}
            />
          </View>

          <TouchableOpacity style={styles.deleteAccount}>
            <Text style={styles.deleteText}>Delete Account</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const settings = [
  {
    title: 'Password',
    subtitle: 'Manage your password',
  },
  {
    title: 'Transaction Pin',
    subtitle: 'Manage your 4-digit transaction pin',
  },
  {
    title: 'Security Question',
    subtitle: 'Manage your security question',
  },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentWrapper: {
    paddingHorizontal: 24,
    paddingTop: 66,
    gap: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  circleIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#04080B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowIcon: {
    width: 6,
    height: 11,
    backgroundColor: '#04080B',
  },
  headerText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#04080B',
  },
  settingsSection: {
    gap: 24,
  },
  settingRow: {
    borderBottomWidth: 0.5,
    borderBottomColor: '#CFD1D3',
    paddingBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  textBlock: {
    gap: 4,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#04080B',
  },
  settingSubtitle: {
    fontSize: 14,
    fontWeight: '400',
    color: '#04080B',
  },
  arrowSmall: {
    width: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowLine: {
    width: 6,
    height: 11,
    backgroundColor: '#04080B',
  },
  deleteAccount: {
    paddingBottom: 12,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  deleteText: {
    fontSize: 16,
    color: '#FF3B3B',
  },
});

export default SecuritySettings;
