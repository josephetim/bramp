import { useGradientStore } from '@/app/store/useGradientStore';
import images from "@/assets/images/images";
import { useNavigationState } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Tabs } from "expo-router";
import { useEffect, useState } from 'react';
import { Image, StatusBar, StyleSheet } from "react-native";


export default function TabLayout() {


const state = useNavigationState((state) => state);
  const currentRoute = state?.routes?.[state.index]?.name;
  const routeIndex =  state?.routes?.[0].state?.index;
  const [currentRouteName, setCurrentRouteName] = useState<"home" | "assetWallet">('home')

  const homeGradient = useGradientStore((state) => state.gradients.home);
  const assetWalletGradient = useGradientStore((state) => state.gradients.assetWallet);
  const setGradient = useGradientStore((state) => state.setGradientForScreen);

  useEffect(() => {
    if (routeIndex === 0) {
        setCurrentRouteName("home");
      setGradient('home', homeGradient);
    } else if (routeIndex === 3) {
        setCurrentRouteName("assetWallet")
      setGradient('assetWallet',assetWalletGradient);
    }
  }, [routeIndex]);

    return (
        <>
            <StatusBar  backgroundColor="black" barStyle="light-content" />

                    <Tabs 
                    
            screenOptions={{ tabBarActiveTintColor: '#007337', 
            tabBarLabelStyle:{
                fontSize: 14,
                fontFamily: 'KumbhSans',
                },
            tabBarStyle: {
                backgroundColor: '#FFFFFF',
                height: 57,
                borderBlockColor: '#141414',

            },
            
            }
            
            }

            
>
    
    <Tabs.Screen
        name="home"
        options={{
            headerShown: false,
            title: 'Home',
            tabBarIcon: ({ focused }) => (
                <Image
                    source={images.homeIcon} // graph icon in your local assets
                    style={[
                        styles.icon,
                        { tintColor: focused ? '#007337' : '#353F46' },
                    ]}
                    resizeMode="contain"
                />
            )
        }}
    />



<Tabs.Screen
        name="giftcards"
        options={{
            headerShown: false,
            title: 'Giftcards',
        
            tabBarIcon: ({ focused }) => (
                <Image
                    source={images.giftCard} // graph icon in your local assets
                    style={[

                        styles.icon,
                        { tintColor: focused ? '#007337' : '#353F46' }
                    ]}
                    resizeMode="contain"
                />
            ),
                tabBarStyle: { display: 'none' },

        }}
    />

<Tabs.Screen
  name="swap"
  options={{
    headerShown: false,
    title: '',
    tabBarIcon: () => {
      const gradient = useGradientStore((state) => state.gradients[currentRouteName]);

      return (
        <LinearGradient
          colors={gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            width: 56,
            height: 56,
            borderRadius: 34,
            marginBottom: 30,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Image
            source={images.navFab}
            style={{ width: 62, height: 62, borderRadius: 34, tintColor: '#fff' }}
            resizeMode="contain"
          />
        </LinearGradient>
      );
    },
    tabBarStyle: { display: 'none' },
  }}
/>



<Tabs.Screen
        name="wallet/index"
        options={{
            headerShown: false,
            title: 'Wallet',
            tabBarIcon: ({ focused }) => (
                <Image
                    source={images.walletIcon} // graph icon in your local assets
                    style={[
                        styles.icon,
                        { tintColor: focused ? '#007337' : '#353F46' },
                    ]}
                    resizeMode="contain"
                />
            )
        }}
    />


<Tabs.Screen
        name="profile"
        options={{
            headerShown: false,
            title: 'Profile',
            tabBarIcon: ({ focused }) => (
                <Image
                    source={images.profileIcon} // graph icon in your local assets
                    style={[
                        styles.icon,
                        { tintColor: focused ? '#007337' : '#353F46' },
                    ]}
                    resizeMode="contain"
                />
            )
        }}
    />

   
</Tabs>
        </>

    )
}

const styles = StyleSheet.create({
    icon: {
        width: 24,
        height: 24,
    },
});