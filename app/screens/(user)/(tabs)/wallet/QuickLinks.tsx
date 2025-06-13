import { GoBack } from '@/app/components/Icons';
import images from '@/assets/images/images';
import React, { JSX } from 'react';
import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';
import { responsiveFontSize as rf } from 'react-native-responsive-dimensions';

interface QuickLinkItemProps {
  label: string;
  renderIcon: () => JSX.Element;
}

const {width, height} = Dimensions.get("screen")
const QuickLinkItem: React.FC<QuickLinkItemProps> = ({ label, renderIcon }) => (
  <View style={styles.linkItem}>
    <View style={styles.iconContainer}>
      {renderIcon()}
    </View>
    <Text style={styles.linkLabel}>{label}</Text>
  </View>
);

const QuickLinks: React.FC = () => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.roundedOutline}>
        <View style={styles.innerDotContainer}>
          <Image 
          source={images.caretDown}
          />
        </View>
      </View>

      <View style={styles.linksGroup}>
        <View style={{flexDirection: 'row', width: '60%', alignItems: "center", justifyContent: "space-between"}}>
        <GoBack />
            <Text style={styles.heading}>Quick Links</Text>
           
        </View>
        
        {/* Row 1 */}
        <View style={styles.row}>
          <QuickLinkItem label="Deposit" renderIcon={() => (
            <Image 
                source={images.deposit}
                style={styles.iconStyle}
            />
          )} />
          <QuickLinkItem label="Transfer" renderIcon={() => (
            <Image 
            source={images.transferIcon}
            style={styles.iconStyle}
        />
          )} />
          <QuickLinkItem label="Buy" renderIcon={() => (
            <Image 
            source={images.buy}
            style={styles.iconStyle}
        />
          )} />
        </View>

        {/* Row 2 */}
        <View style={styles.row}>
          <QuickLinkItem label="Sell" renderIcon={() => (
           <Image 
           source={images.sell}
           style={styles.iconStyle}
       />
          )} />
          <QuickLinkItem label="Buy Airtime" renderIcon={() => (
            <Image 
            source={images.airtime}
            style={styles.iconStyle}
        />
          )} />
          <QuickLinkItem label="Buy Data" renderIcon={() => (
            <Image 
            source={images.data}
            style={styles.iconStyle}
        />
          )} />
        </View>

        {/* Row 3 */}
        <View style={styles.row}>
          <QuickLinkItem label="Betting" renderIcon={() => (
            <Image 
            source={images.betting}
            style={styles.iconStyle}
        />
          )} />
          <QuickLinkItem label="Electricity" renderIcon={() => (
            <Image 
            source={images.electricity}
            style={styles.iconStyle}
        />
          )} />
          <QuickLinkItem label="Cable TV" renderIcon={() => (
            <Image 
            source={images.cableTv}
            style={styles.iconStyle}
        />
          )} />

          
        </View>
        {/* Row 4 */}
        <View style={styles.row}>
          <QuickLinkItem label="Education" renderIcon={() => (
            <Image 
            source={images.education}
            style={styles.iconStyle}
        />
          )} />
          <QuickLinkItem label="Gift Card" renderIcon={() => (
            <Image 
            source={images.giftCard}
            style={styles.iconStyle}
        />
          )} />
          <QuickLinkItem label="Settings" renderIcon={() => (
            <Image 
            source={images.settings}
            style={styles.iconStyle}
        />
          )} />

          {/* Add additional icons as needed */}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignSelf: 'stretch',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: 24,
    paddingHorizontal: 12
   
  },
  roundedOutline: {
    width: 24,
    height: 24,
    borderRadius: 500,
    borderColor: '#04080b',
    borderWidth: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerDotContainer: {
    width: 16,
    height: 16,
    position: 'relative',
  },
  innerDotOutline: {
    position: 'absolute',
    top: 4.5,
    left: 4.51,
    width: 7,
    height: 7,
    borderColor: '#0a0712',
    borderWidth: 1,
  },
  linksGroup: {
    alignSelf: 'stretch',
    flexDirection: 'column',
    gap: 31,
  },
  heading: {
    fontSize: rf(2.2),
    fontWeight: '600',
    color: '#04080b',
    fontFamily: 'Geist',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 24,
  },
  linkItem: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    gap: 4,
  },
  iconContainer: {
    width: 48,
    height: 48,
    padding: 8,
    backgroundColor: '#007337',
    borderRadius: 50,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    borderColor: '#cfd1d3',
    borderWidth: 0.2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  linkLabel: {
    fontSize: rf(1.6),
    fontWeight: '400',
    color: '#04080b',
    fontFamily: 'Geist',
  },
  iconStyle: {
    width: 24,
    height: 24
  }
});

export default QuickLinks;
