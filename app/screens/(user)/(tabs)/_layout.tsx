import images from "@/assets/images/images";
import { Tabs } from "expo-router";
import { Image } from "react-native";
import { StyleSheet } from "react-native";

export default function TabLayout() {
    return (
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
            }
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
        name="trade/index"
        options={{
            headerShown: false,
            title: 'Trade',
            tabBarIcon: ({ focused }) => (
                <Image
                    source={images.tradeIcon} // graph icon in your local assets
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
        name="activity/index"
        options={{
            headerShown: false,
            title: 'Activity',
            tabBarIcon: ({ focused }) => (
                <Image
                    source={images.activityIcon} // graph icon in your local assets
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
        name="profile/index"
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
    )
}

const styles = StyleSheet.create({
    icon: {
        width: 24,
        height: 24,
    },
});