import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from "react";
import { AlertProvider } from "./context/AlertContext";
export default function RootLayout() {
    const [loaded, error] = useFonts({
        'Geist' : require('../assets/fonts/Geist-Regular.ttf'),
    })
    useEffect(() => {
        if (loaded || error) {
            SplashScreen.hideAsync();
        }
    },[loaded, error]);

    if (!loaded && !error) {
        return null;  // Loading screen while waiting for fonts to load.  // You can add a loading indicator here.  // If fonts load successfully, remove this return null line.  // Otherwise, display an error message.  // Note: If you use 'expo-font' package, you don't need to manually load fonts.  // They are automatically loaded by Expo.  // If you use 'react-native-vector-icons' package, you need to manually load fonts.  // You can find the list of font names here: https://github.com/oblador/react-native-vector-icons#installation-1.  // Example: SplashScreen.preventAutoHideAsync();  // To prevent the splash screen from hiding automatically when the app loads, add this line of code.  // If you want to customize the splash screen, you can create a custom SplashScreen component.  // You can find the documentation here:
    }
    return (
        <AlertProvider defaultTimeout={5000}>

<Stack
        
        screenOptions={{
            animation: 'fade',
            headerStyle: {
                backgroundColor: '#0F0F0F',
            },
            headerShown: false,
            headerTintColor: '#F2F2F2',
            headerTitleStyle: {
                fontWeight: '400',
            },
        }}
    >
       
        <Stack.Screen name="index" options={{headerShown: false }}  />
        <Stack.Screen name="screens/(Onboarding)/OnboardingI" options={{headerShown: false }}  />
        <Stack.Screen name="screens/(Onboarding)/OnboardingII" options={{headerShown: false }}  />
        <Stack.Screen name="screens/(Onboarding)/OnboardingIII" options={{headerShown: false }}  />
        <Stack.Screen name="screens/(Onboarding)/SetAvatar" options={{headerShown: false }}  />
        <Stack.Screen name="screens/(Onboarding)/OnboardingSuccessful" options={{headerShown: false }}  />



        <Stack.Screen name="screens/(auth)/SignUp" options={{headerShown: false }}  />
        <Stack.Screen name="screens/(auth)/PhoneVerification" options={{headerShown: false }}  />
        <Stack.Screen name="screens/(auth)/PinSetup" options={{headerShown: false }}  />
        <Stack.Screen name="screens/(auth)/ChooseUsername" options={{headerShown: false }}  />
        <Stack.Screen name="screens/(auth)/Login" options={{headerShown: false }}  />
        <Stack.Screen name="screens/(auth)/PinEntry" options={{headerShown: false }}  />

        <Stack.Screen name="screens/(user)" options={{headerShown: false }}  />



    </Stack>
        </AlertProvider>
        
    )
}

