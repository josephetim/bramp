import MarketRates from '@/app/components/MarketRates';
import RecentTransactions from '@/app/components/RecentTransactions';
import Images from '@/assets/images/images';
import { router } from 'expo-router';
import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { responsiveWidth as rw, responsiveFontSize as rf } from 'react-native-responsive-dimensions';



const ProfileCard = () => {

  const images = {
    deposit: Images.deposit,
    withdraw: Images.withdraw,
    buy:Images.buy,
    sell: Images.sell,
  };
  
  const QuickLinks = [
    { name: "Deposit", image: images.deposit, index: '1' },
    { name: "Withdraw", image: images.withdraw, index: '2' },
    { name: "Buy", image: images.buy, index: '3' },
    { name: "Sell", image: images.sell, index: '4' },
  ];
  return (
    
    <ScrollView contentContainerStyle={styles.container}>
     
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.profileInfo}>
          <Image
            source={Images.avatar}
            style={styles.avatar}
          />
          <View>
            <Text style={styles.greeting}>
              Hello, <Text style={styles.name}>Adebayo</Text>
            </Text>
            <Text style={styles.username}>@adeby78</Text>
          </View>
        </View>
        <View style={styles.iconContainer}>
        <Image
            source={Images.notificationIcon}
            style={{width: 24, height: 24}}
          />
        </View>
      </View>

      {/* Balance Card */}
      <View style={styles.balanceCard}>
        <View style={styles.balanceRow}>
          <View style={styles.balanceIconWrapper}>
            <Image 
            style={{width: 32, height: 32}}
              source={Images.dollarSign}
            />
          </View>
          <Text style={styles.balanceText}>0.00</Text>
          <View style={styles.balanceSideIcon}>
          <Image 
            style={{width: 24, height: 24}}
              source={Images.hide}
            />
          </View>
        </View>
        <Text style={styles.balanceLabel}>Total Portfolio Balance</Text>
      </View>

      {/* Quick Links */}
      <View style={styles.quickLinks}>
        <View style={styles.linksHeader}>
          <Text style={styles.linksTitle}>Quick Links</Text>
          <View style={styles.viewMore}>
            <Text style={styles.viewMoreText}>View more</Text>
            <View style={styles.arrow}>
            <Image
            source={Images.viewMoreArrow}
            style={{width: 16, height: 16}}
          />
            </View>
          </View>
        </View>

        <View style={styles.actionsRow}>
          {QuickLinks.map((link) => (
            <View key={link.index} style={styles.actionColumn}>
              <View style={styles.actionIconWrapper}>
              <Image 
            style={{width: 24, height: 24}}
              source={link.image}
            />
              </View>
              <Text style={styles.actionLabel}>{link.name}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* KYC Alert */}
      <TouchableOpacity onPress={() => router.push("/screens/(user)/(tabs)/home/VerifyIdentity")}>
      <View style={styles.kycCard}>
        <View style={styles.kycTop}>
          <View style={styles.kycTextBox}>
            <Text style={styles.kycTitle}>Account Setup: 40% complete</Text>
            <Text style={styles.kycSubtitle}>
              Complete your KYC to activate your account
            </Text>
          </View>
          <View style={styles.arrow}>
          <Image
            source={Images.caretRightRegular}
            style={{width: 16, height: 16}}
          />
          </View>
        </View>
        <View style={styles.progressBar}>
          <View style={styles.progressFill} />
        </View>
      </View>
      </TouchableOpacity>
      
      
      <MarketRates />
      <RecentTransactions />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: rw(5),
    paddingTop: 60
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: rw(5),
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: rw(2),
  },
  avatar: {
    width: rw(8),
    height: rw(8),
    borderRadius: rw(50),
  },
  greeting: {
    fontSize: rf(2),
    color: '#04080b',
  },
  name: {
    fontWeight: 'bold',
  },
  username: {
    fontSize: rf(1.5),
    color: '#04080b',
  },
  iconContainer: {
    width: rw(6),
    height: rw(6),
    position: 'relative',
  },
  rectIcon: {
    width: rw(5),
    height: rw(4),
    borderWidth: 1,
    borderColor: '#0a0712',
    position: 'absolute',
    left: rw(0.5),
    top: rw(0.5),
  },
  lineIcon: {
    width: rw(2),
    height: rw(0.8),
    borderWidth: 1,
    borderColor: '#0a0712',
    position: 'absolute',
    left: rw(2),
    top: rw(5),
  },
  balanceCard: {
    borderRadius: 12,
    borderColor: '#0a0712',
    borderWidth: 0.5,
    padding: rw(4),
    alignItems: 'center',
    marginBottom: rw(5),
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: rw(3),
    marginBottom: rw(2),
  },
  balanceIconWrapper: {
    width: rw(8),
    height: rw(8),
    justifyContent: 'center',
    alignItems: 'center',
  },
  verticalBar: {
    width: rw(3),
    height: rw(7),
    backgroundColor: '#0a0712',
  },
  balanceText: {
    fontSize: rf(5),
    color: '#04080b',
  },
  balanceSideIcon: {
    width: rw(6),
    height: rw(6),
    justifyContent: 'center',
    alignItems: 'center',
  },
  balanceSideIconBox: {
    width: rw(5),
    height: rw(4),
    backgroundColor: '#04080b',
  },
  balanceLabel: {
    fontSize: rf(2),
    color: '#04080b',
  },
  quickLinks: {
    marginBottom: rw(5),
  },
  linksHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: rw(3),
  },
  linksTitle: {
    fontSize: rf(2.2),
    fontWeight: '600',
    color: '#04080b',
  },
  viewMore: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewMoreText: {
    fontSize: rf(1.8),
    color: '#007337',
    marginRight: 4,
  },
  arrow: {
    width: rw(4),
    height: rw(4),
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowLine: {
    width: rw(1),
    height: rw(3),
    backgroundColor: '#007337',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionColumn: {
    width: rw(15),
    alignItems: 'center',
  },
  actionIconWrapper: {
    padding: rw(2),
    backgroundColor: '#fafffc',
    borderRadius: rw(50),
    borderWidth: 0.2,
    borderColor: '#cfd1d3',
    marginBottom: rw(1),
  },
  actionIcon: {
    width: rw(6),
    height: rw(6),
    backgroundColor: '#007337',
  },
  actionLabel: {
    fontSize: rf(1.8),
    color: '#04080b',
  },
  kycCard: {
    padding: rw(4),
    backgroundColor: '#faf4ed',
    borderRadius: rw(4),
    borderColor: '#ff6700',
    borderWidth: 0.2,
  },
  kycTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: rw(2),
  },
  kycTextBox: {
    flex: 1,
    marginRight: rw(3),
  },
  kycTitle: {
    fontSize: rf(2),
    fontWeight: '600',
    color: '#04080b',
  },
  kycSubtitle: {
    fontSize: rf(1.6),
    color: '#04080b',
  },
  progressBar: {
    height: rw(2.5),
    backgroundColor: '#fff',
    borderRadius: rw(2),
    borderColor: '#cfd1d3',
    borderWidth: 0.5,
    overflow: 'hidden',
  },
  progressFill: {
    width: '40%',
    height: '100%',
    backgroundColor: '#ff6700',
  },
});

export default ProfileCard;
