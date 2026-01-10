import { Stack } from 'expo-router';
import React from 'react';

export default function HrmLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="reports" />
            <Stack.Screen name="employees" />
            <Stack.Screen name="salary" />
            <Stack.Screen name="leave" />
        </Stack>
    );
}
