import { GoBack } from '@/app/components/Icons';
import StyledInput from '@/app/components/TextInputField';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

const GiftCardEcode: React.FC = () => {
  const { headerTitle, headerImage, ...params } = useLocalSearchParams<{
    headerTitle: string;
    headerImage: any;
  }>();

  const [ecode, setEcode] = useState('')
  const handleProcessEcode = () => {
    console.log(params)
    router.push({
        pathname: "/screens/giftcards/ConfirmTransaction",
        params: {
            ...params,
            headerImage,
            headerTitle,
            ecode,
            route: "ecode"
        }
    })
  }

  const isDisabled = ecode.length < 1
  return (
    <View style={styles.container}>
      <View style={styles.topSection}>
        
        {/* Header */}
        <View style={styles.header}>
          {/* Back Icon */}
          
          <GoBack />

          {/* Brand Info */}
          <View style={styles.brandInfo}>
            <Image
              source={headerImage}
              style={styles.brandImage}
              resizeMode="cover"
            />
            <Text style={styles.brandText}>{headerTitle}</Text>
          </View>

            <View/>
        </View>

        {/* Input Label */}
        <View>
            <Text style={styles.label}>E-Code</Text>

        {/* Input Box */}
        {/* <View style={styles.inputBox}>
          <Text style={styles.inputText}>Enter E-Code</Text>
        </View> */}

        <StyledInput 
            placeholder='Enter E-Code'
            keyboardType='numeric'
            onChangeText={setEcode}
        />
        </View>

      </View>

      {/* Continue Button */}
      <TouchableOpacity onPress={handleProcessEcode} style={[styles.continueButton, isDisabled ? {backgroundColor: "#ccc"} : {backgroundColor: "#007337"}]} disabled={isDisabled}>
        <Text style={styles.continueText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
};

export default GiftCardEcode;

const styles = StyleSheet.create({
  container: {
    width: width,
    paddingTop: 30,
    height: '90%',
    paddingHorizontal: 24,
    justifyContent: 'space-between',
    alignItems: 'center',
    alignSelf: 'center',
  },
  topSection: {
    alignSelf: 'stretch',
    justifyContent: 'flex-start',
    gap:40
  },
  header: {
    height: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    
  },
  backCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#333', // Dark-Text
    justifyContent: 'center',
    alignItems: 'center',
  },
  backBar: {
    width: 6,
    height: 10,
    backgroundColor: '#333',
  },
  brandInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandImage: {
    width: 36,
    height: 24,
    borderRadius: 4,
    borderWidth: 0.2,
    borderColor: '#ccc', // Stroke
  },
  brandText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#333', // Dark-Text
  },
  label: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4
  },
  inputBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: '#ccc', // Disabled-Button
  },
  inputText: {
    color: '#ccc',
    fontSize: 16,
  },
  continueButton: {
    height: 48,
    alignSelf: 'stretch',
    backgroundColor: '#007337', // Primary-Button
    borderRadius: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  continueText: {
    color: '#fff',
    fontSize: 16,
  },
});
