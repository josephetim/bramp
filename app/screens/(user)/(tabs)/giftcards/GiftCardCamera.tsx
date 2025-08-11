// app/screens/giftcards/CameraScreen.tsx
import { useImageStore } from '@/app/store/useImageStore';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Button, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
const GiftCardCamera = () =>  {
  const [permission, requestPermission] = useCameraPermissions();
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [torchlightMode, setTorchlightMode] = useState<boolean>(false)
  const [torchlightModeIcon, setTorchlightModeIcon] = useState<'flashlight-off' | 'flashlight'>('flashlight-off')
  const [flashMode, setFlashMode] = useState<'off' | 'on'>('off')
  const [flashIcon, setFlashIcon] = useState<'flash-off-outline' | 'flash-outline'>('flash-off-outline')
  const cameraRef = useRef<CameraView>(null);
  const router = useRouter();
  const [facing, setFacing] = useState<CameraType>('back');
  const [isFunctionButtonHidden, setIsFunctionButtonHidden] = useState(false);

  const params = useLocalSearchParams();

  const {setUploadedImages} = useImageStore()

  useEffect(() => {
    if (!permission || !permission.granted) {
      requestPermission();
    }
  }, []);

    if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    )
}

  function toggleCameraFacing() {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  }

  const toggleTorchlight =  () => {
    setTorchlightMode(current => (!current));
    setTorchlightModeIcon(current => (current === 'flashlight-off' ? 'flashlight' : 'flashlight-off'));
  }

  const toggleFlashMode = () => {
    setFlashMode(current => (current === 'off' ? 'on' : 'off'));
    setFlashIcon(current => (current === 'flash-off-outline' ? 'flash-outline' : 'flash-off-outline'));
  }

  const takePicture = async () => {
    setIsFunctionButtonHidden(true);
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.8 });
      setPhotoUri(photo.uri);
    }
        setIsFunctionButtonHidden(false);

  };

  const confirmPhoto = () => {

    console.log(photoUri);
    setUploadedImages({
        uri: photoUri,
        name: 'photo.jpg',
        type: 'image/jpeg',
        id: Date.now().toString()
    })
        router.replace({
        pathname: '/screens/giftcards/ConfirmTransaction',
        params: {
            ...params,
            selectedImageUri: photoUri,
            selectedImageName: 'photo.jpg',
            selectedImageType: 'image/jpeg',
            route: 'upload'
        },
        });
    

  };



  if (!permission?.granted) {
    return <Text>Waiting for camera permission...</Text>;
  }

  return (
    <View style={{ flex: 1 }}>
      {photoUri ? (
        <>
          <Image source={{ uri: photoUri }} style={{ flex: 1 }} />
          <View style={styles.actionButtonContainer}>
                  <TouchableOpacity onPress={confirmPhoto} style={styles.actionButton1}><Text style={{fontSize: 16, fontFamily:'Geist', color: "white"}}> Use Photo</Text></TouchableOpacity>
          <TouchableOpacity onPress={() => setPhotoUri(null)} style={styles.actionButton2}><Text style={{fontSize: 16, fontFamily:'Geist', color: "#007337"}}> Retake</Text></TouchableOpacity>
    
          </View>
        </>
      ) : (
        <>

            <View style={styles.container}>
      <CameraView enableTorch={torchlightMode} flash={flashMode} ref ={cameraRef} style={styles.camera} facing={facing}>
        <TouchableOpacity style={[styles.bubbleButton, {    marginLeft: 20,marginTop: 50,transform: [{ rotate: '30deg' }],}]} onPress={toggleTorchlight}>
            <MaterialCommunityIcons name={torchlightModeIcon} size={24} color="white" />
        </TouchableOpacity>
        {!isFunctionButtonHidden && <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.bubbleButton} onPress={toggleCameraFacing}>
            <MaterialIcons name="flip-camera-ios" size={30} color="white" />
          </TouchableOpacity>
        <TouchableOpacity onPress={takePicture} style={styles.snapButton}>
            {/* <Image source={images.camera} /> */}
            <View style={styles.pipeContainer}>
                <View style={styles.pipe}/>
            </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={toggleFlashMode} style={styles.bubbleButton}>
            <Ionicons name={flashIcon} size={24} color="white" />
        </TouchableOpacity>
        </View>}
      </CameraView>
    </View>
        </>
      )}
    </View>
  );
}

export default GiftCardCamera

const styles = StyleSheet.create({
  snapButton: {
    height: 68,
    width: 68,
    borderRadius: 200,
    alignItems: 'center',
    justifyContent: 'center',

  },
  bubbleButton: {
    width: 60,
    backgroundColor:'rgba(0, 115, 55, 0.5)',
    height: 60,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center'

  },
    container: {
    flex: 1,
    justifyContent: 'center',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  },
  actionButton1: {
    bottom: 30,
    height: 48,
    padding: 12,
    alignItems: 'center',
    borderRadius: 200,
    width: '80%',
    backgroundColor: "#007337"
  },
  actionButtonContainer: {
    display: 'flex',
    flexDirection: 'column',
    position: 'absolute',
    justifyContent: 'space-between',
    bottom: 0,
    gap: 20,
    width: '100%',
alignItems: "center"    

  },
    actionButton2: {
    bottom: 30,
    height: 48,
    backgroundColor: "#FFFFFF",
    padding: 12,
    alignItems: 'center',
    borderRadius: 200,
    width: '80%',

  },
  button: {
    flex: 1,
    alignSelf: 'flex-end',
    alignItems: 'center',
  },

    camera: {
    flex: 1,
  },
  buttonContainer: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,

    backgroundColor:'rgba(0, 115, 55, 0.5)',
    margin: 64,
    position: 'absolute',
    display: 'flex',
    bottom: 0,
    height: 80,
    width: '80%',
    alignSelf: 'center',
    borderRadius: 50
  },
    text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  pipeContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 50,
    width: 60,
    height: 60,
    alignSelf: 'baseline',
    
  },
  pipe: {
     width: 50,
        height: 50,
        borderRadius: 75, // makes it a circle
        borderWidth: 2,
        borderColor: '#007337',
        backgroundColor: 'transparent',
        justifyContent: 'center',
        alignItems: 'center',
  }
});
