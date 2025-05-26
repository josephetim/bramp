// ProfileScreen.tsx

import React, { useState } from 'react';
import {
    Dimensions,
    Image,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const { width } = Dimensions.get('window');

const Profile = () => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  const handleToggle = () => setNotificationsEnabled(prev => !prev);

  const settings = [
    { label: 'Security Settings' },
    { label: 'Payment Methods' },
    { label: 'Verification' },
    { label: 'Beneficiaries' },
    { label: 'Theme' },
    { label: 'Help and Support' },
    { label: 'Notifications', isSwitch: true },
    { label: 'App Icon' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.contentWrapper}>
        <View style={styles.header}>
          <Image
            source={{ uri: 'https://placehold.co/40x40' }}
            style={styles.avatar}
          />
          <View style={styles.headerTextContainer}>
            <Text style={styles.title}>Profile</Text>
            <Text style={styles.subtitle}>Manage your Bramp account</Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>SETTINGS</Text>

        {settings.map((item, index) => (
          <View key={index} style={styles.settingItem}>
            <View style={styles.settingLabelContainer}>
              <View style={styles.iconPlaceholder} />
              <Text style={styles.settingLabel}>{item.label}</Text>
            </View>
            {item.isSwitch ? (
              <Switch
                value={notificationsEnabled}
                onValueChange={handleToggle}
                thumbColor="#fff"
                trackColor={{ false: '#d7d8da', true: '#007337' }}
              />
            ) : (
              <TouchableOpacity style={styles.arrowBox}>
                <View style={styles.arrow} />
              </TouchableOpacity>
            )}
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentWrapper: {
    padding: 24,
    paddingTop: 66,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingBottom: 16,
    borderBottomWidth: 0.5,
    borderColor: '#cfd1d3',
    marginBottom: 24,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#007337',
  },
  headerTextContainer: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    color: '#04080b',
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 14,
    color: '#04080b',
    fontWeight: '500',
  },
  sectionLabel: {
    fontSize: 12,
    color: '#868b90',
    fontWeight: '500',
    marginBottom: 12,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 48,
    marginBottom: 16,
  },
  settingLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconPlaceholder: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: '#e1e1e1',
  },
  settingLabel: {
    fontSize: 16,
    color: '#04080b',
    fontWeight: '500',
  },
  arrowBox: {
    width: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrow: {
    width: 6,
    height: 11,
    backgroundColor: '#04080b',
  },
});
