import images from '@/assets/images/images';
import React from 'react';
import {
    Dimensions,
    Image,
    StyleSheet,
    Text,
    TextStyle,
    View,
    ViewStyle,
} from 'react-native';

interface AlertCardProps {
  title: string;
  message: string;
  icon?: React.ReactNode;
  style?: ViewStyle;
  titleStyle?: TextStyle;
  messageStyle?: TextStyle;
}

const { width } = Dimensions.get('window');

const CreditAlert: React.FC<AlertCardProps> = ({
  title,
  message,
  icon,
  style,
  titleStyle,
  messageStyle,
}) => {
  return (
    <View style={[styles.card, style]}>
      <View style={styles.contentWrapper}>
        <View style={styles.iconWrapper}>
          <DefaultIcon />
        </View>
        <View style={styles.textWrapper}>
          <Text style={[styles.title, titleStyle]}>{title}</Text>
          <Text style={[styles.message, messageStyle]}>{message}</Text>
        </View>
      </View>
    </View>
  );
};

const DefaultIcon = () => (
  <View style={styles.defaultIcon}>
    <Image style={{width: 17, height: 17, tintColor: "white"}} source={images.notificationIcon} />
  </View>
);

const styles = StyleSheet.create({
  card: {
    width: width * 0.85,
    padding: 24,
    backgroundColor: 'white',
    borderRadius: 24,
    alignSelf: 'center',
    overflow: 'hidden',
  },
  contentWrapper: {
    alignItems: 'center',
    gap: 24,
  },
  iconWrapper: {
    padding: 6,
    backgroundColor: '#047857',
    borderRadius: 100,
    borderWidth: 0.5,
    borderColor: '#047857',
    justifyContent: 'center',
    alignItems: 'center',
  },
  defaultIcon: {
    width: 20,
    height: 20,
  alignItems: 'center'
  },
  mailBox: {
    position: 'absolute',
    top: 4,
    left: 2,
    width: 16,
    height: 14,
    borderWidth: 1,
    borderColor: 'white',
  },
  mailLeg: {
    position: 'absolute',
    top: 16,
    left: 6.5,
    width: 6,
    height: 2.5,
    borderWidth: 1,
    borderColor: 'white',
  },
  textWrapper: {
    alignItems: 'center',
    gap: 6,
  },
  title: {
    fontSize: 20,
    fontWeight: '500',
    color: '#1E1E1E',
  },
  message: {
    fontSize: 16,
    color: '#1E1E1E',
    textAlign: 'center',
    lineHeight: 22,
  },
});

export default CreditAlert;
