import { getUserDetails } from '@/app/api/services/userService';
import AssetList from '@/app/components/AssetList';
import GradientCard from '@/app/components/GradientCard';
import { DollarSign, RightArrow } from '@/app/components/Icons';
import ModalFlowController from '@/app/components/ModalFlowController';
import images from '@/assets/images/images';
import { useFocusEffect } from '@react-navigation/native';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator, FlatList, Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { responsiveFontSize as rf, responsiveWidth as rw } from 'react-native-responsive-dimensions';

const ProfileCard = () => {

  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isBalanceHidden, setIsBalanceHidden] = useState(false)
  const [modalActionType, setModalActionType] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const profile = dashboardData?.profile;
  const portfolio = dashboardData?.portfolio;
  const kyc = dashboardData?.kyc;


  const onRefresh = async () => {
    setRefreshing(true);
    await fetchDashboardData();
    setRefreshing(false);
  };


  const openModalFlow = (actionType: string) => {
    setModalActionType(actionType);

  };
  
  const closeModalFlow = () => {
    setModalActionType(null);
  };

  const fetchDashboardData = async () => {
    const tokenToSend = {
      token: "093306"
    }
    try {
      const response = await getUserDetails();
     if(response) {
        setDashboardData(response.data);
      }

    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const QuickLinks = [
    { name: "Deposit", image: images.deposit, onPress: () => openModalFlow("Deposit"), index: '1' },
    { name: "Transfer", image: images.transferIcon, onPress: () => openModalFlow("Transfer"), index: '2' },
    { name: "Buy/Sell", image: images.sell, onPress: () => router.push('/screens/(user)/(tabs)/swap'), index: '3' },
    { name: "Utilities", image: images.utilities, onPress: () => router.push("/components/Utilities"), index: '4' },
  ];

  useEffect(() => {
    fetchDashboardData();
  }, []);

  
      useFocusEffect(
          React.useCallback(() => {
            // Reset or reinitialize modal states here
           closeModalFlow()
          }, [])
        );
  

  if (loading) return <ActivityIndicator style={{alignSelf: "center", justifyContent: 'center', marginVertical: '50%'}} size="large" color="#007337" />;

  return (

    <FlatList
  data={dashboardData?.portfolio?.balances ? Object.keys(dashboardData.portfolio.balances) : []}
  keyExtractor={(item) => item}
  renderItem={null} // we won't render items here, just use the AssetList below

  ListHeaderComponent={
    <>
      {/* Everything you currently have inside the ScrollView */}
      {/* Move all that content (profile card, balance, etc.) into this fragment */}
    
      <View style={styles.container}>
      {modalActionType && (
      <ModalFlowController
        actionType={modalActionType}
        visible={true}
        onClose={closeModalFlow}
        closeModalFlow={closeModalFlow}
        
      />
    )}
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.profileInfo}>
          <Image
            source={profile?.avatarUrl ? {uri: profile.avatarUrl} : images.avatar}
            style={styles.avatar}
          />
          <View>
          <Text style={styles.greeting}>
            Hello, <Text style={styles.name}>{profile?.firstname}</Text>
          </Text>
          <Text style={styles.username}>@{profile?.username}</Text>
          </View>
        </View>
        <View style={styles.iconContainer}>
        <Image
            source={images.notificationIcon}
            style={{width: 24, height: 24}}
          />
        </View>
      </View>
    
      {/* Balance Card */}
      <GradientCard screen='home' backgroundImage={true}>
      <View style={styles.balanceCard}>
        <View style={[styles.balanceRow, {gap: rw(3), marginBottom: 5}]}>
          <Text style={styles.balanceLabel}>Total Portfolio Balance</Text>
            <TouchableOpacity onPress={() => setIsBalanceHidden(!isBalanceHidden)} style={styles.balanceSideIcon}>
              <Image 
                style={{width: 18, height: 18, tintColor:"white"}}
                source={images.hide}
                />
            </TouchableOpacity>
        </View>
        <View style={styles.balanceRow}>
         <View style={styles.balanceIconWrapper}>
          <DollarSign color='white'  small={false} />
         </View>
        
          <Text style={styles.balanceText}>
            {isBalanceHidden ? "*****" : portfolio?.totalPortfolioBalance?.toLocaleString('en-NG', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})}
          </Text> 
        </View>
        
      </View>
      </GradientCard>
      
      

      {/* Quick Links */}
      <View style={styles.quickLinks}>
        <View style={styles.linksHeader}>
          <Text style={styles.linksTitle}>Quick Links</Text>
          <TouchableOpacity onPress={() => router.push('/screens/home/QuickLinks')} style={styles.viewMore}>
            <Text style={styles.viewMoreText}>View more</Text>
            <View style={styles.arrow}>
            <Image
            source={images.viewMoreArrow}
            style={{width: 16, height: 16}}
          />
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.actionsRow}>
          {QuickLinks.map((link) => (
            <TouchableOpacity onPress={link.onPress} key={link.index} style={styles.actionColumn}>
              <View style={styles.actionIconWrapper}>
              <Image 
            style={{width: 24, height: 24}}
              source={link.image}
            />
              </View>
              <Text style={styles.actionLabel}>{link.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* KYC Alert */}
      <TouchableOpacity onPress={() => router.push("/screens/home/VerifyIdentity")}>
      <View style={styles.kycCard}>
        <View style={styles.kycTop}>
          <View style={styles.kycTextBox}>
          <Text style={styles.kycTitle}>Account Setup: {kyc?.completionPercentage || 40}% complete</Text>
          <Text style={styles.kycSubtitle}>
              Complete your KYC to activate your account
            </Text>



          </View>
          <View style={styles.arrow}>
          <RightArrow />
          </View>
        </View>
        <View style={styles.progressBar}>
          <View style={styles.progressFill} />
        </View>
      </View>
      </TouchableOpacity>
      
      

{/* 

          <View style={{height: '47%'}}>

          <AssetList 
  balances={dashboardData?.portfolio?.balances} 
  prices={dashboardData?.market?.prices}
/>
          </View> */}
       


    
    </View>
  
    
    </>
  }

  ListFooterComponent={
    <View style={{paddingHorizontal: 10}}>
      <AssetList 
      balances={dashboardData?.portfolio?.balances} 
      prices={dashboardData?.market?.prices}
    />
    </View>
    
  }

  refreshing={refreshing}
  onRefresh={onRefresh}
/>

 
  );
};

const styles = StyleSheet.create({
  container: {
    padding: rw(5),
    fontFamily: 'Geist',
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
    alignItems: 'flex-start',
  },
  balanceRow: {
    marginTop: 4,
    justifyContent:"flex-start",
    flexDirection: 'row',
    alignItems: 'center',
  },

  balanceIconWrapper: {
    alignContent: 'flex-start',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    marginLeft: -8
  },
  verticalBar: {
    width: rw(3),
    height: rw(7),
    backgroundColor: '#0a0712',
  },
  balanceText: {
    fontSize: 32,
    fontWeight: "bold",
    color: '#FFFFFF',
    lineHeight: 44.8,
    letterSpacing: -0.64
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
    color: 'white',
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
    padding: rw(3),
    backgroundColor: '#007337',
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
