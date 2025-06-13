import images from '@/assets/images/images';
import React from 'react';
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

const { width, height } = Dimensions.get('window');

const BVNVerification: React.FC = () => {
  const handleVerify = () => {
    // Handle BVN verification logic here
    console.log('Verify BVN');
  };

  const handleCancel = () => {
    // Handle cancellation logic here
    console.log('Cancelled');
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.innerContainer}>
        {/* Header Icons */}
        <View style={styles.headerIcons}>
          <View style={styles.circleOutline}>
            <Image style={{width: 16, height: 16}} source={images.caretLeft} />
          </View>
          <View style={styles.boxIcon}>
          <Image style={{width: 24, height: 24}} source={images.notificationIcon} />
          </View>
        </View>

        {/* Headings */}
        <View style={styles.section}>
          <Text style={styles.title}>BVN Verification</Text>
          <Text style={styles.description}>
            Please, read this information before starting the verification process.
          </Text>
        </View>

        {/* Instructions */}
        <View style={styles.section}>
          <Text style={styles.subheading}>You will need to:</Text>
          <Text style={styles.listText}>
            • Provide your BVN{'\n'}
            • Provide your full name as it appears in your BVN{'\n'}
            • Take an instant selfie or face scan
          </Text>
        </View>

        {/* Note */}
        <View style={styles.noteBox}>
          <Text style={styles.noteTitle}>PLEASE NOTE</Text>
          <Text style={styles.noteText}>
            Get your camera ready and make sure you are in a well-lit environment for better visibility
          </Text>
        </View>

        {/* Buttons */}
        <View style={styles.buttonGroup}>
          <TouchableOpacity style={styles.verifyButton} onPress={handleVerify}>
            <Text style={styles.verifyText}>Verify my BVN</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default BVNVerification;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    fontFamily: 'Geist',
  },
  innerContainer: {
    paddingHorizontal: 24,
    paddingTop: 66,
    paddingBottom: 24,
    justifyContent: 'space-between',
  },
  headerIcons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  circleOutline: {
    width: 24,
    height: 24,
    borderRadius: 100,
    borderWidth: 0.5,
    borderColor: '#04080b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleLine: {
    width: 6,
    height: 11,
    backgroundColor: '#04080b',
  },
  boxIcon: {
    width: 24,
    height: 24,
  },
  boxSquare: {
    position: 'absolute',
    top: 2,
    left: 2.5,
    width: 19,
    height: 17,
    borderWidth: 1,
    borderColor: '#0a0712',
  },
  boxLine: {
    position: 'absolute',
    top: 19,
    left: 8,
    width: 8,
    height: 3,
    borderWidth: 1,
    borderColor: '#0a0712',
  },
  section: {
    marginBottom: 24,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#04080b',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: '#04080b',
  },
  subheading: {
    fontSize: 16,
    color: '#04080b',
    marginBottom: 4,
  },
  listText: {
    fontSize: 14,
    color: '#04080b',
    lineHeight: 20,
  },
  noteBox: {
    backgroundColor: 'rgba(220, 204, 255, 0.3)',
    borderRadius: 8,
    padding: 12,
    marginBottom: 24,
  },
  noteTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#04080b',
    marginBottom: 6,
  },
  noteText: {
    fontSize: 14,
    color: '#04080b',
    lineHeight: 20,
  },
  buttonGroup: {
    gap: 12,
  },
  verifyButton: {
    backgroundColor: '#007337',
    borderRadius: 8,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  verifyText: {
    color: '#fff',
    fontSize: 16,
  },
  cancelButton: {
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelText: {
    fontSize: 16,
    color: '#04080b',
  },
});
