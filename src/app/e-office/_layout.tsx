import { Stack } from 'expo-router';
import React from 'react';

export default function EOfficeLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="incoming/index" />
            <Stack.Screen name="incoming/[id]" />
            <Stack.Screen name="outgoing/index" />
            <Stack.Screen name="outgoing/[id]" />
            <Stack.Screen name="search" />
        </Stack>
    );
}
