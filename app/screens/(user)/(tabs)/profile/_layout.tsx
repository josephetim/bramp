// app/(tabs)/wallet/_layout.tsx
import { Stack } from "expo-router";

export default function HomeLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="SecurityQuestion" options={{ headerShown: false }} />
            <Stack.Screen name="SecuritySettings" options={{ headerShown: false }} />

            
        </Stack>
    );
}