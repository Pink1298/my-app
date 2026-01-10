import { Stack } from 'expo-router';
import React from 'react';

export default function AssetsLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="[id]" />
            <Stack.Screen name="scan" options={{ presentation: 'modal' }} />
        </Stack>
    );
}
