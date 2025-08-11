import { shareAsync } from 'expo-sharing';
import React, { useRef } from 'react';
import { Alert, Button, StyleSheet, View } from 'react-native';
import ViewShot, { captureRef } from 'react-native-view-shot';
import { CompactReceiptCard } from './CompactReceiptCard';

interface ReceiptData {
  transactionType: string;
  date: string;
  amount: string;
  status: 'Successful' | 'Pending' | 'Failed';
  transactionId: string;
  // Dynamic fields based on transaction type
  networkProvider?: string;
  phoneNumber?: string;
  dataPlan?: string;
  userId?: string;
  provider?: string;
  meterNumber?: string;
  accountId?: string;
  name?: string;
  [key: string]: any; // Allow for additional dynamic fields
}

interface ReceiptToImageProps {
  data: ReceiptData;
  onImageShared?: (uri: string) => void;
  onError?: (error: Error) => void;
  showButton?: boolean;
  buttonTitle?: string;
  style?: any;
  imageFormat?: 'png' | 'jpg';
  imageQuality?: number;
}

const ReceiptToImage: React.FC<ReceiptToImageProps> = ({
  data,
  onImageShared,
  onError,
  showButton = true,
  buttonTitle = 'Share Receipt as Image',
  style,
  imageFormat = 'png',
  imageQuality = 1,
}) => {
  const viewRef = useRef<View>(null);

  const captureAndShareImage = async () => {
    try {
      const uri = await captureRef(viewRef, {
        format: imageFormat,
        quality: imageQuality,
        result: 'tmpfile',
      });

      console.log('📸 Image saved at:', uri);

      await shareAsync(uri, {
        mimeType: `image/${imageFormat}`,
        dialogTitle: 'Share Transaction Receipt'
      });

      if (onImageShared) {
        onImageShared(uri);
      }
    } catch (error) {
      console.error('Error capturing/sharing image:', error);
      
      const errorMessage = error instanceof Error ? error : new Error('Failed to capture image');
      
      if (onError) {
        onError(errorMessage);
      } else {
        Alert.alert('Error', 'Failed to share image. Please try again.');
      }
    }
  };

  const {
    transactionType,
    date,
    amount,
    status,
    transactionId,
    ...dynamicFields
  } = data;

  return (
    <View style={[styles.container, style]}>
      <ViewShot ref={viewRef} options={{ format: imageFormat, quality: imageQuality }}>
        <CompactReceiptCard
          transactionType={transactionType}
          date={date}
          amount={amount}
          status={status}
          transactionId={transactionId}
          // Pass dynamic fields
          {...dynamicFields}
        />
      </ViewShot>

      {showButton && (
        <View style={styles.buttonContainer}>
          <Button title={buttonTitle} onPress={captureAndShareImage} />
        </View>
      )}
    </View>
  );
};

// Method to capture image without sharing (for programmatic use)
export const captureReceiptImage = async (
  viewRef: React.RefObject<View>,
  options?: {
    format?: 'png' | 'jpg';
    quality?: number;
  }
): Promise<string> => {
  try {
    const uri = await captureRef(viewRef, {
      format: options?.format || 'png',
      quality: options?.quality || 1,
      result: 'tmpfile',
    });

    return uri;
  } catch (error) {
    console.error('Error capturing image:', error);
    throw new Error('Failed to capture receipt image');
  }
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 20,
  },
  buttonContainer: {
    marginTop: 20,
    width: '100%',
  },
});

export default ReceiptToImage;