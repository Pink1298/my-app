import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { useAuthStore } from '@/features/auth/store/authStore';
import { useAppStore } from '@/store/useAppStore';
import { Ionicons } from '@expo/vector-icons';
import * as LocalAuthentication from 'expo-local-authentication';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, Switch, Text, TouchableOpacity, View, useColorScheme } from 'react-native';

export default function ProfileScreen() {
    const { user, logout } = useAuthStore();
    const { theme, setTheme, biometricsEnabled, setBiometricsEnabled } = useAppStore();
    const router = useRouter();

    const [notifications, setNotifications] = useState(true);

    const toggleBiometrics = async (value: boolean) => {
        if (value) {
            const hasHardware = await LocalAuthentication.hasHardwareAsync();
            if (hasHardware) {
                const result = await LocalAuthentication.authenticateAsync({
                    promptMessage: 'Confirm Biometrics',
                });
                if (result.success) {
                    setBiometricsEnabled(true);
                }
            } else {
                alert('Biometrics not supported on this device.');
            }
        } else {
            setBiometricsEnabled(false);
        }
    };

    const SettingItem = ({
        icon,
        label,
        value,
        onToggle,
        type = 'switch',
        onPress
    }: {
        icon: any,
        label: string,
        value?: boolean | string,
        onToggle?: (val: boolean) => void,
        type?: 'switch' | 'arrow' | 'text',
        onPress?: () => void
    }) => (
        <TouchableOpacity
            onPress={onPress}
            disabled={type === 'switch'}
            className="flex-row items-center justify-between py-4 border-b border-gray-100 dark:border-gray-800 last:border-0"
        >
            <View className="flex-row items-center">
                <View className="bg-gray-100 dark:bg-gray-700 p-2 rounded-lg mr-3">
                    <Ionicons name={icon} size={20} color={useColorScheme() === 'dark' ? '#E5E7EB' : '#4B5563'} />
                </View>
                <Text className="text-base text-gray-900 dark:text-gray-100">{label}</Text>
            </View>

            {type === 'switch' && (
                <Switch
                    value={value as boolean}
                    onValueChange={onToggle}
                    trackColor={{ false: '#767577', true: '#3b82f6' }}
                />
            )}
            {type === 'arrow' && <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />}
            {type === 'text' && <Text className="text-gray-500">{value as string}</Text>}
        </TouchableOpacity>
    );

    return (
        <ScreenWrapper bg="bg-gray-50 dark:bg-black">
            <ScrollView>
                {/* Profile Header */}
                <View className="items-center py-8">
                    <Avatar initials={user?.name?.[0]} size="xl" />
                    <Text className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">{user?.name}</Text>
                    <Text className="text-gray-500">{user?.email}</Text>
                    <View className="flex-row mt-4 space-x-3">
                        <Button title="Edit Profile" size="sm" variant="outline" onPress={() => { }} />
                        <Button title="Share" size="sm" variant="secondary" onPress={() => { }} />
                    </View>
                </View>

                {/* Settings Sections */}
                <View className="px-4 pb-8 space-y-6">

                    <View>
                        <Text className="mb-2 ml-1 text-sm font-bold text-gray-500 uppercase">Preferences</Text>
                        <Card className="px-4 py-1">
                            <SettingItem
                                icon="moon"
                                label="Dark Mode"
                                type="switch"
                                value={theme === 'dark'}
                                onToggle={(val) => setTheme(val ? 'dark' : 'light')}
                            />
                            <SettingItem
                                icon="notifications"
                                label="Notifications"
                                value={notifications}
                                onToggle={setNotifications}
                                type="arrow" // Changed to arrow to navigate
                                onPress={() => router.push('/notifications')}
                            />
                            <SettingItem
                                icon="language"
                                label="Language"
                                type="text"
                                value="English"
                            />
                        </Card>
                    </View>

                    <View>
                        <Text className="mb-2 ml-1 text-sm font-bold text-gray-500 uppercase">Security</Text>
                        <Card className="px-4 py-1">
                            <SettingItem
                                icon="finger-print"
                                label="Biometric Login"
                                value={biometricsEnabled}
                                onToggle={toggleBiometrics}
                            />
                            <SettingItem
                                icon="key"
                                label="Change Password"
                                type="arrow"
                                onPress={() => { }}
                            />
                        </Card>
                    </View>

                    <View>
                        <Text className="mb-2 ml-1 text-sm font-bold text-gray-500 uppercase">Support</Text>
                        <Card className="px-4 py-1">
                            <SettingItem icon="help-circle" label="Help Center" type="arrow" onPress={() => { }} />
                            <SettingItem icon="mail" label="Contact Us" type="arrow" onPress={() => { }} />
                        </Card>
                    </View>

                    <Button
                        title="Log Out"
                        variant="ghost"
                        onPress={logout}
                        className="mt-4 border border-red-200 bg-red-50 active:bg-red-100"
                    />
                    <Text className="text-center text-gray-400 text-xs mt-4">Version 1.0.0 (Build 50)</Text>

                </View>
            </ScrollView>
        </ScreenWrapper>
    );
}
