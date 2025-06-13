// app/(tabs)/wallet/_layout.tsx
import { Stack } from "expo-router";

export default function HomeLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="VerifyIdentity" options={{ 
                headerShown: false
            }} />
            <Stack.Screen name="LinkBank" options={{ headerShown: false  }} />
            <Stack.Screen name="BvnVerification" options={{  headerShown: false }} />
            <Stack.Screen name="DocumentUpload" options={{ headerShown: false }} />
            <Stack.Screen name="QuickLinks" options={{ headerShown: false }} />

        </Stack>
    );
}