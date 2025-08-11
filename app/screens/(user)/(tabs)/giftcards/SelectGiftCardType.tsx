import { GoBack, RightArrow } from "@/app/components/Icons";
import { useImageStore } from "@/app/store/useImageStore";
import images from "@/assets/images/images";
import * as ImagePicker from 'expo-image-picker';
import { MediaType } from "expo-image-picker";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
    Dimensions,
    Image,
    PermissionsAndroid, Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { ImagePickerResponse } from 'react-native-image-picker';
import UploadCardModal from "./modal/UploadCardModal";


export const requestCameraPermission = async () => {
  if (Platform.OS === 'android') {
    const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA);
    return granted === PermissionsAndroid.RESULTS.GRANTED;
  }
  return true;
};

export const requestGalleryPermission = async () => {
  if (Platform.OS === 'android') {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES || PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE
    );
    return granted === PermissionsAndroid.RESULTS.GRANTED;
  }
  return true;
};


const { width } = Dimensions.get("window");

const SelectGiftCardType = () => {
  const { headerTitle, headerImage, range, amount, rate, nairaValue, currency, countryImage, currencySign, countryName} = useLocalSearchParams<{ headerTitle: string; headerImage: string, range: string, amount: string,  rate: string, nairaValue: string, countryImage: string, currency: string, currencySign: string, countryName: string }>();
    
  const [isModalVisible, setIsModalVisible] = useState(false);

      const imagePickerOptions = {
        mediaType: 'photo' as MediaType,
        includeBase64: false,
        maxHeight: 2000,
        maxWidth: 2000,
        quality: 0.8,
    };
    const {setUploadedImages} = useImageStore();

    const handleImagePickerResponse = (response: ImagePickerResponse) => {
        if (response.didCancel || response.errorMessage) {
            return;
        }

        if (response.assets && response.assets[0]) {
            const selectedImage = response.assets[0];
            
            // Navigate to confirm transaction page with the selected image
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
                    selectedImageUri: selectedImage.uri,
                    selectedImageName: selectedImage.fileName || 'image.jpg',
                    selectedImageType: selectedImage.type || 'image/jpeg',
                }
            });
        }
    };

 const handleEcodeRoute = () => {
        router.push({
      pathname: '/screens/giftcards/GiftCardEcode',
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
        route: 'upload'
      },
    });
  }
};


  return (
    <ScrollView contentContainerStyle={styles.container}>
        
      {/* Top header row */}
      <View style={styles.topRow}>
        <GoBack />

        <View style={styles.brand}>
          <Image
            source={headerImage}
            style={styles.brandImage}
            resizeMode="cover"
          />
          <Text style={styles.brandTitle}>{headerTitle}</Text>
        </View>

        <View style={{ width: 24, height: 24 }} />
      </View>

        <UploadCardModal 
        onGalleryPress={handleOnGalleryPress} 
        onCameraPress={handleOnCameraPress} 
        isVisible={isModalVisible} 
        onClose={() => setIsModalVisible(false)} 
    />

      {/* Progress bar */}
      <View style={styles.progressBar}>
        <View style={styles.progressSegment} />
        <View style={styles.progressSegment} />
        <View style={styles.progressSegment} />
        <View style={[styles.progressSegment, { width: 80 }]} />
        <View style={[styles.progressSegment, { backgroundColor: "#DCFCE7" }]} />
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.infoTitle}>Card Type</Text>
        <Text style={styles.infoDesc}>Select the gift card's type</Text>
      </View>

      {/* Card Options */}
      <TouchableOpacity onPress={() => setIsModalVisible(true)} style={styles.cardOption}>
        <View style={styles.optionLeft}>

          <Image source={images.gift} style={{width: 18, height: 18}} />
          <Text style={styles.optionText}>Physical Card</Text>
        </View>
        <RightArrow />
      </TouchableOpacity>

      <TouchableOpacity onPress={handleEcodeRoute} style={styles.cardOption}>
        <View style={styles.optionLeft}>

        <Image source={images.smscode} style={{width: 18, height: 18}} />

          <Text style={styles.optionText}>E-Code</Text>
        </View>
                <RightArrow />

      </TouchableOpacity>
    </ScrollView>
  );
};

export default SelectGiftCardType;
const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 64,
    width: width,
    gap: 24,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  circleOutline: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: "#1A1A1A",
    justifyContent: "center",
    alignItems: "center",
  },
  circleInner: {
    width: 6,
    height: 10,
    backgroundColor: "#1A1A1A",
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  brandImage: {
    width: 36,
    height: 24,
    borderRadius: 4,
    borderWidth: 0.2,
    borderColor: "#D1D5DB",
  },
  brandTitle: {
    fontSize: 18,
    color: "#1A1A1A",
    fontWeight: "500",
  },
  progressBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  progressSegment: {
    flex: 1,
    height: 2,
    borderRadius: 40,
    backgroundColor: "#0A5", // Tailwind 'Primary-Hover'
  },
  info: {
    gap: 4,
  },
  infoTitle: {
    fontSize: 20,
    color: "#1A1A1A",
    fontWeight: "500",
  },
  infoDesc: {
    fontSize: 16,
    color: "#1A1A1A",
    fontWeight: "400",
  },
  cardOption: {
    width: "100%",
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: "#FAFAFA",
    borderColor: "#D1D5DB",
    borderWidth: 0.5,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 1,
  },
  optionLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  radioOuter: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#1A1A1A",
    justifyContent: "center",
    alignItems: "center",
  },
  radioInner: {
    width: 12,
    height: 12,
  },
  optionText: {
    fontSize: 16,
    color: "#1A1A1A",
  },
  selectionIcon: {
    width: 16,
    height: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  selectionDot: {
    width: 6,
    height: 10,
    backgroundColor: "#F59E0B", // Secondary button color
  },
});
