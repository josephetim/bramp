import React from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, TouchableOpacity, Image } from 'react-native';
import images from '@/assets/images/images';
import { Href, router } from 'expo-router';

const VerifyIdentity: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.headerIcons}>
        <View style={styles.circleIcon}>
          <Image style={styles.iconSize} source={images.caretLeft} />
        </View>
        <View style={styles.menuIcon}>
          <Image style={styles.menuIcon} source={images.notificationIcon} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.badgeSection}>
          <View style={styles.tierBadge}>
            <Text style={styles.tierText}>Tier 1</Text>
          </View>
          <Text style={styles.descText}>Withdraw and transfer up to $500 worth of crypto</Text>
          <Text style={styles.descText}>Fiat deposit and withdrawal are not yet available to you.</Text>
        </View>

        <View style={styles.verifySection}>
          <Text style={styles.verifyHeader}>Verify your identity</Text>
          <View style={styles.progressContainer}>
            <View style={styles.progressBarBackground}>
              <View style={styles.progressBarFill} />
            </View>
            <Text style={styles.progressText}>40% complete</Text>
          </View>
        </View>

        {/* Card List */}
        <Card
          title="Add your Bank Account"
          completed={false}
          linked={"/screens/(user)/(tabs)/home/LinkBank"}
          buttonLabel="Add now"
          description="Please add your bank account details for seamless fiat deposits & withdrawals."
        />
        <Card
          title="BVN Verification"
          linked={"/screens/(user)/(tabs)/home/BvnVerification"}
          completed={false}
          buttonLabel="Verify BVN"
          description="Your BVN helps us quickly verify your identity in Nigeria. This information is securely encrypted."
        />
        <Card
          title="Document Upload"
          linked={"/screens/(user)/(tabs)/home/DocumentUpload"}
          completed={false}
          buttonLabel="Upload Now"
          description="Please provide a valid government issued ID that matches your personal identity"
        />
        <Card
          title="Confirm Phone Number"
       
          completed={true}
          description="Please provide a valid government issued ID that matches your personal identity"
        />
        <Card
          title="Set Username"
         
          completed={true}
          description="Please provide a valid government issued ID that matches your personal identity"
        />
      </ScrollView>
    </View>
  );
};

interface CardProps {
  title: string;
  buttonLabel?: string;
  description: string;
  completed: boolean;
  linked?: Href;
}

const Card: React.FC<CardProps> = ({ title, completed, linked, buttonLabel, description }) => (
  <TouchableOpacity onPress={linked && (() => router.push(linked))}>

<View style={styles.card}>
    <View style={styles.cardHeader}>
      <View style={styles.cardTitleWrapper}>
        <Text style={styles.cardTitle}>{title}</Text>
        {!completed && <Image style={styles.warningIcon} source={images.warningIcon} />}
      </View>
      <TouchableOpacity  style={styles.cardButtonWrapper}>
        <Text style={styles.cardButton}>{buttonLabel || ''}</Text>
        <Image
          style={styles.iconSize}
          source={completed ? images.greenCheckMark : images.viewMoreArrow}
        />
      </TouchableOpacity>
    </View>
    <Text style={styles.cardDesc}>{description}</Text>
  </View>
  </TouchableOpacity>

);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: 24,
    paddingTop: 36,
  },
  scrollContent: {
    paddingBottom: 10,
  },
  headerIcons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  circleIcon: {
    width: 24,
    height: 24,
    borderRadius: 100,
    borderColor: '#04080b',
    borderWidth: 0.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIcon: {
    width: 24,
    height: 24,
  },
  iconSize: {
    width: 16,
    height: 16,
  },
  badgeSection: {
    marginBottom: 24,
  },
  tierBadge: {
    backgroundColor: '#2d7dee',
    padding: 8,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  tierText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  descText: {
    fontSize: 16,
    color: '#04080b',
    marginTop: 8,
  },
  verifySection: {
    marginBottom: 24,
  },
  verifyHeader: {
    fontSize: 18,
    fontWeight: '600',
    color: '#04080b',
    marginBottom: 8,
  },
  progressContainer: {
    borderColor: '#cfd1d3',
    borderWidth: 0.2,
    borderRadius: 12,
    padding: 4,
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: '#cfd1d3',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    width: '40%',
    backgroundColor: '#ff6700',
    borderRadius: 8,
  },
  progressText: {
    fontSize: 12,
    color: '#04080b',
    marginTop: 4,
  },
  card: {
    borderColor: '#cfd1d3',
    borderWidth: 0.5,
    borderRadius: 12,
    backgroundColor: 'white',
    padding: 12,
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  cardTitleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#04080b',
    marginRight: 8,
  },
  warningIcon: {
    width: 14,
    height: 14,
  },
  cardButtonWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardButton: {
    fontSize: 14,
    fontWeight: '500',
    color: '#007337',
    marginRight: 4,
  },
  cardDesc: {
    fontSize: 14,
    color: '#04080b',
  },
});

export default VerifyIdentity;
