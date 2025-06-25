import { setProfileUsername } from '@/app/api/services/authService';
import { dummyApiCall } from '@/app/api/services/dummyApiCall';
import checkUsernameAvailabilityApi from '@/app/api/services/usernameAvailability';
import LoadingButton from '@/app/components/PrimaryButton';
import { useAlert } from '@/app/context/AlertContext';
import images from '@/assets/images/images';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';

const ChooseUsername = () => {
  const { width, height } = useWindowDimensions();

  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const [apiResponse, setApiResponse] = useState();
  const [isButtonEnabled, setIsButtonenabled] = useState(false);
  const [statusMessage, setStatusMessage] = useState('')

  const usernameRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]+$/;

  const isAcceptable = usernameRegex.test(username);
  const { showAlert } = useAlert();

  async function handleBasicApiCall() {

    const response = await dummyApiCall(
      setLoading,
      showAlert,
      {
        delay: 3000,
        successMessage: 'Your Username has been added successfully',
        successTitle: 'Username Added',
        errorTitle: 'Error',
        errorMessage: 'There was a problem updating your username',
        onSuccess: () => {
          router.push({
             pathname: "/screens/(auth)/PinSetup",
          });
        }
      }
    );
    
    if (response.success) {
      console.log('API call succeeded:', response.data);
    }
  }

  //LIVE API 

  const handleCheckUsernameAvailability = async (username: string) => {
    if (username !== "") {
      try {
        setLoading(true);
        const response = await checkUsernameAvailabilityApi(username);
        console.log(response);
  
        setIsButtonenabled(response.available);
  
        if (response.available) {
          setUsername(username);
          setStatusMessage(`✅ @${username} is available`);
        } else {
          // Format suggestions (if any) nicely
          const suggestions = response.suggestions?.length
            ? `❌ @${username} is taken. Try: ${response.suggestions.map(s => `@${s}`).join(", ")}`
            : "❌ Username not available.";
  
          setStatusMessage(suggestions);
        }
      } catch (error: any) {
        showAlert('error', error.message || 'An unexpected error occurred', 'Verification Failed');
      } finally {
        setLoading(false);
      }
    }
  };
  

    const handleSetUsername = async (username: string) => {
      const dataToSend = {
       username: username
      }
        try {
          setLoading(true);
           await setProfileUsername(dataToSend);
           router.push("/screens/(auth)/PinSetup")
        } catch (error: any) {
          showAlert('error', error.message || 'An unexpected error occurred', 'Username not Set');
        } finally {
          setLoading(false);
        }
    };

  
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mainSection}>
        {/* Step Progress */}
        <View style={styles.progressContainer}>
          <TouchableOpacity onPress={() => router}>
          <View style={styles.circle}>
            <Image
              source={images.caretLeft}
              style={styles.icon}
              resizeMode="contain"
            />
          </View>
          </TouchableOpacity>
          
          <View style={styles.progressBars}>
            <View style={styles.barFilled} />
            <View style={styles.barFilled} />
            <View style={styles.barLong} />
            <View style={styles.barEmpty} />
            <View style={styles.barEmpty} />
          </View>
          <View style={styles.circle}>
            <Image
            source={images.questionMark}        
            style={styles.icon}
              resizeMode="contain"
            />
          </View>
        </View>

        {/* Header Text */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Choose your Username</Text>
          <Text style={styles.subtitle}>
            Choose a username that others can use to find and transact with you on Bramp.
          </Text>
        </View>

        {/* Input Field */}
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Username</Text>
          <View style={styles.inputWrapper}>
          <TextInput 
          
          onChangeText={handleCheckUsernameAvailability}
            placeholder='Enter your username'
            placeholderTextColor={"#cfd1d3"}
          />
            <Text style={styles.atSymbol}>@</Text>
          </View>
           {/* <Text style={isButtonEnabled ? {color: "#06c170"}:{color: "#ff3b3b"}}>{isButtonEnabled === true ? `@${username.toLocaleLowerCase()} is available` : 'This username is not available'}</Text>  */}

           <Text style={isButtonEnabled ? {color: "#06c170"}:{color: "#ff3b3b"}}>{statusMessage}</Text> 
        

        </View>
        

        {/* Disabled Button */}
        {/* <TouchableOpacity style={styles.button}
        onPress={() => router.push("/screens/(auth)/PinSetup")}
        
        >
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity> */}

        <LoadingButton 
          loading={loading}
          onPress={() => handleSetUsername(username)}
          title="Continue"
        isEnabled={isButtonEnabled}
        />
      </View>
    </SafeAreaView>
  );
};

export default ChooseUsername;
const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#ffffff',
      paddingHorizontal: 24,
    },
    mainSection: {
      flex: 1,
      paddingTop: 55,
      paddingBottom: Platform.OS === 'ios' ? 40 : 20,
    },
    progressContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 16,
      marginBottom: 24,
    },
    circle: {
      width: 28,
      height: 28,
      borderRadius: 14,
      borderWidth: 0.5,
      borderColor: '#04080b',
      justifyContent: 'center',
      alignItems: 'center',
    },
    icon: {
      width: 16,
      height: 16,
    },
    progressBars: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    barFilled: {
      flex: 1,
      height: 4,
      backgroundColor: '#00aa55',
      borderRadius: 80,
    },
    barLong: {
      width: '20%',
      height: 4,
      backgroundColor: '#00aa55',
      borderRadius: 80,
    },
    barEmpty: {
      flex: 1,
      height: 4,
      backgroundColor: '#d9f3e3',
      borderRadius: 80,
    },
    textContainer: {
      marginBottom: 32,
    },
    title: {
      fontSize: 24,
      fontWeight: '600',
      color: '#04080b',
      marginBottom: 8,
    },
    subtitle: {
      fontSize: 16,
      color: '#04080b',
      lineHeight: 22,
    },
    inputContainer: {
      marginBottom: 24,
    },
    inputLabel: {
      fontSize: 14,
      color: '#04080b',
      marginBottom: 4,
    },
    inputWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 51,
      paddingHorizontal: 16,
      borderColor: '#868b90',
      borderWidth: 0.5,
      borderRadius: 8,
      backgroundColor: '#fff',
    },

    placeholder: {
      color: '#cfd1d3',
      fontSize: 16,
    },
    atSymbol: {
      color: '#04080b',
      fontSize: 16,
    },
    button: {
      backgroundColor: '#868b90',
      paddingVertical: 14,
      borderRadius: 8,
      alignItems: 'center',
      marginTop: 32,
    },
    buttonText: {
      color: '#fff',
      fontSize: 16,
    },
    bottomBarWrapper: {
      alignItems: 'center',
      marginVertical: 8,
    },

  });
  