import { Href, router } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type QuickLink = {
  name: string;
  icon: any; // You can replace `any` with `ImageSourcePropType` for better safety
  screen: Href;
};

type QuickLinksProps = {
  links: QuickLink[];
};

const WalletQuickLinks: React.FC<QuickLinksProps> = ({ links }) => {
  return (
    <View style={styles.container}>
      {links.map((link, index) => (
        <TouchableOpacity onPress={() => router.push(link.screen)} style={styles.item} key={index}>
          <View style={styles.iconBox}>
            <Image source={link.icon} style={styles.icon} />
          </View>
          <Text style={styles.label}>{link.name}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 24,
  },
  item: {
    width: 65,
    alignItems: 'center',
  },
  iconBox: {
    backgroundColor: '#007337',
    borderRadius: 50,
    padding: 12,
    marginBottom: 4,
    borderColor: '#cfd1d3',
    borderWidth: 0.2,
  },
  icon: {
    width: 24,
    height: 24,
  },
  label: {
    color: '#04080b',
    fontSize: 14,
  },
});

export default WalletQuickLinks;
