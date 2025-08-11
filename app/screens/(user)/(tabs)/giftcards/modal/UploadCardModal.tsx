import { CloseIcon } from '@/app/components/Icons';
import images from '@/assets/images/images';
import React from 'react';
import {
    Dimensions, Image, StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import Modal from 'react-native-modal';

const { width } = Dimensions.get('window');

interface UploadCardModalProps {
  isVisible: boolean;
  onClose: () => void;
  onCameraPress: () => void;
  onGalleryPress: () => void;
}

const UploadCardModal: React.FC<UploadCardModalProps> = ({
  isVisible,
  onClose,
  onCameraPress,
  onGalleryPress,
}) => {
  return (
    <Modal isVisible={isVisible} onBackdropPress={onClose}>
      <View style={styles.modalContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>Upload card Image</Text>
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <CloseIcon />
          </TouchableOpacity>
        </View>

        <Text style={styles.subtitle}>You can upload multiple images at once</Text>

        <View style={styles.optionWrapper}>
          <TouchableOpacity style={styles.optionBox} onPress={onCameraPress}>
            <View style={styles.iconWrapper}>
              
              <Image source={images.camera} style={{width: 18, height: 18}} />
            </View>
            <Text style={styles.optionText}>Use Camera</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.optionBox} onPress={onGalleryPress}>
            <View style={styles.iconWrapper}>
              
               <Image source={images.upload} style={{width: 18, height: 18}} />
             
            </View>
            <Text style={styles.optionText}>Upload from gallery</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    width: width * 0.9,
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    alignSelf: 'center',
    position: "absolute",
    bottom: 40
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: '#1A1A1A', // Dark-Text
    fontSize: 18,
    fontWeight: '500',
    fontFamily: 'Geist',
  },
  closeBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#1A1A1A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeDot: {
    width: 6,
    height: 6,
    backgroundColor: '#1A1A1A',
    borderRadius: 3,
  },
  subtitle: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: '300',
    color: '#1A1A1A',
    fontFamily: 'Geist',
  },
  optionWrapper: {
    marginTop: 24,
    gap: 16,
  },
  optionBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5', // Light-Background
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 0.5,
    borderColor: '#D1D1D1', // Stroke
    gap: 12,
  },
  iconWrapper: {
    width: 32,
    height: 32,
    padding: 6,
    backgroundColor: '#007337', // Primary-Button
    borderRadius: 20,
    borderWidth: 0.16,
    borderColor: '#D1D1D1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraIcon: {
    width: 16,
    height: 16,
    position: 'relative',
  },
  camLine1: {
    position: 'absolute',
    width: 14,
    height: 6,
    borderWidth: 1,
    borderColor: '#FFFFFF',
    top: 6,
    left: 1,
  },
  camLine2: {
    position: 'absolute',
    width: 8,
    height: 12,
    borderWidth: 1,
    borderColor: '#FFFFFF',
    top: 1,
    left: 5,
  },
  galleryIcon: {
    width: 16,
    height: 16,
    position: 'relative',
  },
  gallerySquare: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderWidth: 1,
    borderColor: '#FFFFFF',
    top: 2,
    left: 2,
  },
  optionText: {
    fontSize: 16,
    fontWeight: '400',
    fontFamily: 'Geist',
    color: '#1A1A1A',
  },
});

export default UploadCardModal;
