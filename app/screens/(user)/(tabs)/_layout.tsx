import images from "@/assets/images/images";
import { Tabs } from "expo-router";
import { Image, StyleSheet } from "react-native";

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
        name="wallet"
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
        name="giftcards/index"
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
            )
        }}
    />

<Tabs.Screen
        name="swap"
        options={{
            headerShown: false,
            title: '',
            tabBarIcon: ({ focused }) => (
                <Image
                    source={images.navFab} // graph icon in your local assets
                    style={[

                        styles.icon,
                       {width: 56, height: 56, marginBottom: 30}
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
    )
}

const styles = StyleSheet.create({
    icon: {
        width: 24,
        height: 24,
    },
});