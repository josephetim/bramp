import images from '@/assets/images/images';
import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';

const DocumentUploadScreen = () => {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.innerContainer}>
        {/* Top Icons Row */}
        <View style={styles.topRow}>
          <View style={styles.circleIcon}>
             <Image style={{width: 16, height: 16}} source={images.caretLeft} />
          </View>
          <View style={styles.boxIcon}>
            <Image style={{width: 24, height: 24}} source={images.notificationIcon} />
          </View>
        </View>

        {/* Title and Description */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Document Upload</Text>
          <Text style={styles.subtext}>
            Please, read this information before starting the verification process.
          </Text>
        </View>

        {/* Requirements */}
        <View style={styles.requirementsContainer}>
          <Text style={styles.subtext}>You will need to:</Text>
          <Text style={styles.requirements}>
            • Provide a government issued ID{'\n'}
            • Record a short selfie video
          </Text>
        </View>

        {/* Note Section */}
        <View style={styles.noteBox}>
          <Text style={styles.noteTitle}>PLEASE NOTE</Text>
          <Text style={styles.noteText}>
            • All documents must be original with no alterations{'\n'}
            • Use a clear picture with no exposure{'\n'}
            • Respect the corners of the document{'\n'}
            • Use a background with adequate brightness
          </Text>
        </View>

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.primaryButton}>
            <Text style={styles.primaryText}>Verify my Identity</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.textButton}>
            <Text style={styles.textButtonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default DocumentUploadScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    fontFamily: 'Geist',
  },
  innerContainer: {
    paddingHorizontal: wp('6%'),
    paddingTop: hp('8%'),
    paddingBottom: hp('4%'),
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp('5%'),
  },
  circleIcon: {
    width: 24,
    height: 24,
    borderRadius: 500,
    borderWidth: 0.5,
    borderColor: '#04080b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerVerticalLine: {
    width: 6,
    height: 11,
    backgroundColor: '#04080b',
  },
  boxIcon: {
    width: 24,
    height: 24,
    position: 'relative',
  },
  boxOutline: {
    width: 19,
    height: 17,
    borderWidth: 1,
    borderColor: '#0a0712',
    position: 'absolute',
    top: 2,
    left: 2.5,
  },
  boxLine: {
    width: 8,
    height: 3,
    borderWidth: 1,
    borderColor: '#0a0712',
    position: 'absolute',
    top: 19,
    left: 8,
  },
  titleContainer: {
    marginBottom: hp('4%'),
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#04080b',
    marginBottom: 4,
  },
  subtext: {
    fontSize: 14,
    color: '#04080b',
  },
  requirementsContainer: {
    marginBottom: hp('3%'),
  },
  requirements: {
    fontSize: 13,
    color: '#04080b',
    lineHeight: 18,
  },
  noteBox: {
    backgroundColor: 'rgba(220, 204, 255, 0.3)',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginBottom: hp('4%'),
  },
  noteTitle: {
    fontWeight: '600',
    fontSize: 13,
    color: '#04080b',
    marginBottom: 4,
  },
  noteText: {
    fontSize: 13,
    color: '#04080b',
    lineHeight: 18,
  },
  buttonContainer: {
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#007337',
    borderRadius: 8,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryText: {
    color: '#fff',
    fontSize: 16,
  },
  textButton: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 48,
  },
  textButtonText: {
    fontSize: 16,
    color: '#04080b',
  },
});
