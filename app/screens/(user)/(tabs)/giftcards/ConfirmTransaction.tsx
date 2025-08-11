import { calculateRate, submitGiftCard } from '@/app/api/services/giftcardService';
import { GoBack } from '@/app/components/Icons';
import { useAlert } from '@/app/context/AlertContext';
import { useImageStore } from '@/app/store/useImageStore';
import images from '@/assets/images/images';
import { Ionicons } from '@expo/vector-icons';
import * as FileSystem from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import UploadCardModal from './modal/UploadCardModal';

const { width } = Dimensions.get('window');



interface UploadedImage {
  uri: string;
  name: string;
  type: string;
  id: string;
}

const ConfirmTransaction = () => {
  const { 
    headerTitle, 
    headerImage, 
    range, 
    amount, 
    rate, 
    nairaValue, 
    currency, 
    countryImage, 
    currencySign, 
    countryName,
    route,
    ecode,
    selectedImageUri,
    selectedImageName,
    selectedImageType
} = useLocalSearchParams<{ 
    headerTitle: string; 
    headerImage: string, 
    range: string, 
    amount: string,  
    rate: string, 
    nairaValue: string, 
    countryImage: string, 
    currency: string, 
    currencySign: string, 
    countryName: string,
    selectedImageUri?: string;
    selectedImageName?: string;
    selectedImageType?: string;
    route: string;
    ecode: string
}>();

//   const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
  const {uploadedImages, setUploadedImages, removeUploadedImage} = useImageStore()
  const [isModalVisible, setIsModalVisible] = useState(false);
  const {showAlert} =useAlert();
  const [cashValue, setCashValue] = useState("Calculating...");
  const [loading, setLoading] = useState(false)

  const calculateCashValue = async () => {
    try {
      const dataToSend = {
        amount: +amount,
        giftcard: headerTitle.toUpperCase(),
        country: countryName ,
        cardFormat: route === 'upload' ? "PHYSICAL" : "ECODE",
      }
      console.log(dataToSend)
      const response = await calculateRate(dataToSend);
      if (response.success) {
        console.log(response)
        setCashValue(response.data.amountToReceive);
        
      } else {
        console.log()
        showAlert('error', response.message, 'Calculation Error');
      }
    } 
    catch (error) {
      console.log(error)
      showAlert('error', 'An error occurred while calculating cash value.', 'Calculation Error');
      return;
    }
  }

  useEffect(() => {
    calculateCashValue();
  }, []);
  const handleOnCameraPress = async () => {
    setIsModalVisible(false);
  
    // Just route to your custom camera screen
    router.push({
      pathname: '/screens/giftcards/GiftCardCamera',
      params: {
        headerTitle,
        headerImage,
        range,
        amount,
        rate,
        nairaValue,
        currency,
        countryImage,
        currencySign,
        countryName,

      }
    });
  };

  
const handleOnGalleryPress = async () => {
    setIsModalVisible(false);
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    await new Promise(resolve => setTimeout(resolve, 100));
   
  if (!permissionResult.granted) {
    alert('Permission to access gallery is required!');
    return;
  }

    const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes:  'images',
    allowsEditing: false,
    quality: 0.8,
  });

  if (!result.canceled) {
    const selectedAsset = result.assets[0];
    console.log(selectedAsset.uri)
    setUploadedImages({
        uri: selectedAsset.uri,
        name: selectedAsset?.fileName,
        type: selectedAsset?.type,
        id: Date.now().toString()


    })
    router.push({
      pathname: '/screens/giftcards/ConfirmTransaction',
      params: {
        headerTitle,
        headerImage,
        range,
        amount,
        rate,
        nairaValue,
        currency,
        countryImage,
        currencySign,
        countryName,
      },
    });
  }
};

async function convertImagesToBase64(cardImages: { uri: string }[]) {
  const results = [];

  for (const image of cardImages) {
    const uri = image.uri;
    // Guess file type from extension
    const ext = uri.split('.').pop().toLowerCase();
    const mimeType = ext === 'png' ? 'image/png' : 'image/jpeg';

    // Read file as Base64
    const base64 = await FileSystem.readAsStringAsync(uri, {
      encoding: FileSystem.EncodingType.Base64,
    });

    results.push(`data:${mimeType};base64,${base64}`);
  }

  return results;
}

const handleGiftCardSubmit = async () => {
  if (loading) return;
  setLoading(true)
  if (route === 'upload' && uploadedImages.length === 0) {
    showAlert('error', 'Please upload at least one image before submitting.', 'No images uploaded');
    return;
  }

  const formData = new FormData();
  formData.append('cardType', headerTitle.toUpperCase());
  formData.append('cardFormat', 'PHYSICAL');
  formData.append('cardRange', range);
  formData.append('cardValue', String(amount)); 
  formData.append('currency', currency);
  formData.append('country', countryName);
  formData.append('description', 'Selling physical card');

  // If it's an e-code card
  if (ecode && route === 'ecode') {
    formData.append('eCode', ecode);
  }

  // If it's a physical card, append all uploaded images
  if (route === 'upload') {
    uploadedImages.forEach((img, index) => {
      formData.append('cardImages', {
        uri: img.uri, 
        name: img.name || `image_${index}.jpg`,
        type: img.type || 'image/jpeg',
      } as any);
    });
  }
  console.log(formData)

  try {
    const response = await submitGiftCard(formData);
    console.log(response)
    if (response.success) {
      showAlert('success', 'Gift card submitted successfully!', 'Submission Successful');
      router.push('/screens/giftcards/GiftCardTransactionSuccessful');
      
    }
  } catch (error) {
    console.error(error);
    showAlert('error', 'An error occurred while submitting the gift card.', 'Submission Error');
  } finally{
    setLoading(false)
  }
};

    const showImagePickerOptions = () => {
        setIsModalVisible(true)
  };

  const removeImage = (imageId: string) => {
    removeUploadedImage(imageId)
  };

  function formatDate(date: Date) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", 
                  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "pm" : "am";
  hours = hours % 12 || 12; // convert to 12-hour format

  const formatted = `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()} ${hours}:${minutes}${ampm}`;
  return formatted;
}


  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.headerSection}>
                <UploadCardModal 
        onGalleryPress={handleOnGalleryPress} 
        onCameraPress={handleOnCameraPress} 
        isVisible={isModalVisible} 
        onClose={() => setIsModalVisible(false)} 
    />
        <View style={styles.topRow}>
            <GoBack />
          <Text style={styles.headerText}>Confirm Transaction</Text>
          <View style={{ width: 24, height: 24 }} />
        </View>

        <View style={styles.progressBarRow}>
          {[...Array(4)].map((_, idx) => (
            <View key={idx} style={styles.progressBar} />
          ))}
          <View style={styles.lastProgressBar} />
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.cardContainer}>
          <Image
            source={headerImage}
            style={styles.cardImage}
          />
          <Text style={styles.brandText}>{headerTitle}</Text>
        </View>

        <View style={styles.rowBetween}>
          <View style={styles.countryInfo}>
            <Image source={countryImage} style={styles.flag} />
            <Text style={styles.countryText}>{countryName}</Text>
          </View>

          <View style={styles.cardRange}>
            <Text style={styles.cardRangeText}>{range}</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.rowBetween}>
          <Text style={styles.label}>Date</Text>
          <Text style={styles.value}>{formatDate(new Date())}</Text>
        </View>
        <View style={styles.rowBetween}>
          <Text style={styles.label}>Amount on Card</Text>
          <Text style={styles.value}>{amount}</Text>
        </View>
        <View style={styles.rowBetween}>
          <Text style={styles.label}>Rate</Text>
          <Text style={styles.value}>{rate}</Text>
        </View>
        <View style={styles.rowBetween}>
          <Text style={styles.label}>Cash Value</Text>
          <Text style={styles.value}>{cashValue} NGNB</Text>
        </View>
      </View>

      {route === "upload" && <View style={styles.section}>
        <Text style={styles.uploadLabel}>Uploads</Text>
        <Text style={styles.uploadHint}>You can upload up to 20 images ({uploadedImages.length}/20)</Text>

        <View style={styles.uploadImagesContainer}>
          {uploadedImages.map((image) => (
            <View key={image.id} style={styles.uploadedImageContainer}>
              <Image
                source={{ uri: image.uri }}
                style={styles.uploadedImage}
              />
              <TouchableOpacity 
                style={styles.removeIcon}
                onPress={() => removeImage(image.id)}
              >
                <Ionicons name="close" size={12} color="white" />
              </TouchableOpacity>
            </View>
          ))}

          {uploadedImages.length < 20 && (
            <TouchableOpacity 
              style={styles.uploadPlaceholder}
              onPress={showImagePickerOptions}
            >
                <Image source={images.upload} style={{width: 24, height: 24, tintColor:"#007337", }} />
              {/* <Ionicons name="add" size={24} color="#007337" /> */}
            </TouchableOpacity>
          )}
        </View>
      </View>}


      {route === "ecode" && <View style={styles.section}>
        <Text style={{fontFamily: 'Geist', fontSize: 14, fontWeight: 500}}>E-Code</Text>
        <Text style={{fontFamily: 'Geist', fontSize: 20, fontWeight: 800, }}>{ecode}</Text>
      </View>}

      <TouchableOpacity onPress={handleGiftCardSubmit} style={[styles.confirmButton, loading ? {backgroundColor: '#ccc'}:{backgroundColor:'#007337'}]}>
        <Text disabled={loading} style={[styles.confirmButtonText ]}>{loading ? "Submitting..." : "Confirm"}</Text>
      </TouchableOpacity>

      
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 50,
    width: width ,
    alignSelf: 'center',
    
    backgroundColor: 'white',
    borderRadius: 24,
    gap: 24,
  },
  headerSection: { gap: 24 },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  circleIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
  },
  headerText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  progressBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  progressBar: {
    flex: 1,
    height: 2,
    borderRadius: 4,
    backgroundColor: '#0A5',
  },
  lastProgressBar: {
    width: 80,
    height: 2,
    borderRadius: 4,
    backgroundColor: '#0A5',
  },
  section: { gap: 16 },
  cardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardImage: {
    width: 54,
    height: 36,
    borderRadius: 6,
    borderWidth: 0.5,
    borderColor: '#E5E7EB',
  },
  brandText: { fontSize: 18, fontWeight: '500', color: '#1F2937' },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  countryInfo: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  flag: {
    width: 20,
    height: 16,
    backgroundColor: 'blue',
    borderRadius: 2,
  },
  countryText: { fontSize: 16, color: '#1F2937' },
  cardRange: { flexDirection: 'row', gap: 4 },
  cardRangeText: { fontSize: 16, color: '#1F2937' },
  label: { fontSize: 14, color: '#4B5563' },
  value: { fontSize: 14, fontWeight: '500', color: '#1F2937' },
  uploadLabel: { fontSize: 14, fontWeight: '500', color: '#1F2937' },
  uploadHint: { fontSize: 14, color: '#6B7280' },
  uploadImagesRow: {
    flexDirection: 'row',
    gap: 12,
  },
  uploadedImageContainer: {
    width: 96,
    height: 96,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
    position: 'relative',
  },
  uploadedImage: {
    width: '100%',
    height: '100%',
  },
  removeIcon: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: 'red',
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadPlaceholder: {
    width: 96,
    height: 96,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor:'#007337',
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmButton: {
    height: 48,
    borderRadius: 999,
    backgroundColor: '#007337',
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmButtonText: {
    fontSize: 16,
    color: 'white',
  },
  uploadImagesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,

  },

});

export default ConfirmTransaction;
