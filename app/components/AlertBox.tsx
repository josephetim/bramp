import images from '@/assets/images/images';
import React, { useEffect } from 'react';
import { Animated, Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type AlertType = 'success' | 'error';

interface AlertBoxProps {
  type: AlertType;
  title?: string;
  message: string;
  onClose?: () => void;
}

const AlertBox: React.FC<AlertBoxProps> = ({
  type,
  title,
  message,
  onClose,
}) => {
  const isSuccess = type === 'success';
  const backgroundColor = isSuccess ? '#06c170' : '#ff3b3b';
  const titleColor = backgroundColor;
  
  // Animation for fade-in and fade-out
  const opacity = new Animated.Value(0);
  
  useEffect(() => {
    // Fade in when component mounts
    Animated.timing(opacity, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View style={[styles.alertWrapper, { opacity }]}>
      <View style={styles.container}>
        <View style={[styles.iconContainer, { backgroundColor }]}>
          {isSuccess ? (
            <View style={styles.tickWrapper}>
             <Image style={styles.icon} source={images.alertBoxGreenCheck}/> 
            </View>
          ) : (
            <Image 
              source={images.alertBoxRedCheck} 
              style={styles.icon} 
              resizeMode="contain"
            />
          )}
        </View>
        <View style={styles.textContainer}>
          <Text style={[styles.title, { color: titleColor }]}>
            {title || (isSuccess ? 'Success' : 'Error')}
          </Text>
          <Text style={styles.message}>{message}</Text>
        </View>
        {onClose && (
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeText}>×</Text>
          </TouchableOpacity>
        )}
      </View>
    </Animated.View>
  );
};

const screenWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
  alertWrapper: {
    position: 'absolute',
    top: 40,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 1000,
  },
  container: {
    width: screenWidth * 0.9,
    maxWidth: 342,
    backgroundColor: '#fff',
    borderRadius: 16,
    flexDirection: 'row',
    
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0.5 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  iconContainer: {

    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 48,
  },
  tickWrapper: {
    width: 24,
    height: 24,
    backgroundColor: '#fff',
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tickMark: {
    width: 14,
    height: 11,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: '#06c170',
    transform: [{ rotate: '-45deg' }],
  },
  icon: {
    width: 24,
    height: 24,
  },
  textContainer: {
    paddingHorizontal: 12,
    paddingVertical: 16,
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  message: {
    color: '#04080b',
    fontSize: 14,
    fontWeight: '300',
  },
  closeButton: {
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeText: {
    fontSize: 24,
    color: '#999',
  },
});

export default AlertBox;