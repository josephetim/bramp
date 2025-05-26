import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from "react";

export default function RootLayout() {
    
    // const [loaded, error] = useFonts({
    //     'KumbhSans' : require('../../assets/fonts/KumbhSans.ttf'),
    // })
    // useEffect(() => {
    //     if (loaded || error) {
    //         SplashScreen.hideAsync();
    //     }
    // },[loaded, error]);

    // if (!loaded && !error) {
    //     return null;  // Loading screen while waiting for fonts to load.  // You can add a loading indicator here.  // If fonts load successfully, remove this return null line.  // Otherwise, display an error message.  // Note: If you use 'expo-font' package, you don't need to manually load fonts.  // They are automatically loaded by Expo.  // If you use 'react-native-vector-icons' package, you need to manually load fonts.  // You can find the list of font names here: https://github.com/oblador/react-native-vector-icons#installation-1.  // Example: SplashScreen.preventAutoHideAsync();  // To prevent the splash screen from hiding automatically when the app loads, add this line of code.  // If you want to customize the splash screen, you can create a custom SplashScreen component.  // You can find the documentation here:
    // }


    return (
        <Stack
            screenOptions={{
                headerStyle: {
                    backgroundColor: '#0F0F0F',
                },
                headerTintColor: '#F2F2F2',
                headerTitleStyle: {
                    fontWeight: '400',
                },
            }}
        >
         

{/* Account Routes */}
            <Stack.Screen name="index"  options={{headerShown: false }}  />
            <Stack.Screen name="(tabs)"  options={{headerShown: false }}  />
           



        </Stack>
    )
}

