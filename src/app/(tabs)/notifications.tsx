import { Card } from '@/components/ui/Card';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';

const NOTIFICATIONS = [
    {
        id: '1',
        title: 'New Login Detected',
        message: 'A new login occurred from Windows PC.',
        time: '2 mins ago',
        type: 'security',
        read: false,
    },
    {
        id: '2',
        title: 'Project Update',
        message: 'Your project "React Native App" has been approved.',
        time: '1 hour ago',
        type: 'success',
        read: true,
    },
    {
        id: '3',
        title: 'System Maintenance',
        message: 'Scheduled maintenance will start at midnight.',
        time: '5 hours ago',
        type: 'info',
        read: true,
    },
    {
        id: '4',
        title: 'Payment Received',
        message: 'You received a payment of $500.00.',
        time: '1 day ago',
        type: 'success',
        read: true,
    },
];

export default function NotificationScreen() {
    const router = useRouter();

    const getIcon = (type: string) => {
        switch (type) {
            case 'security': return { name: 'shield-checkmark', color: '#F59E0B' }; // Amber
            case 'success': return { name: 'checkmark-circle', color: '#10B981' }; // Emerald
            case 'info': return { name: 'information-circle', color: '#3B82F6' }; // Blue
            default: return { name: 'notifications', color: '#6B7280' }; // Gray
        }
    };

    return (
        <ScreenWrapper className="bg-gray-50 dark:bg-black">
            {/* Header */}
            <View className="px-4 py-4 flex-row items-center justify-between bg-white dark:bg-zinc-900 border-b border-gray-100 dark:border-zinc-800">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <Ionicons name="arrow-back" size={24} color="#6B7280" />
                </TouchableOpacity>
                <Text className="text-lg font-bold text-gray-900 dark:text-white">Notifications</Text>
                <TouchableOpacity className="p-2 -mr-2">
                    <Ionicons name="settings-outline" size={24} color="#6B7280" />
                </TouchableOpacity>
            </View>

            <FlatList
                data={NOTIFICATIONS}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ padding: 16 }}
                ListEmptyComponent={
                    <View className="flex-1 items-center justify-center py-20">
                        <Ionicons name="notifications-off-outline" size={48} color="#9CA3AF" />
                        <Text className="mt-4 text-gray-500">No notifications yet</Text>
                    </View>
                }
                renderItem={({ item }) => {
                    const icon = getIcon(item.type);
                    return (
                        <Card
                            variant={item.read ? 'flat' : 'elevated'}
                            className={`mb-4 p-4 border-l-4 ${item.read ? 'border-l-transparent' : 'border-l-blue-500'}`}
                        >
                            <View className="flex-row">
                                <View className={`h-10 w-10 rounded-full items-center justify-center bg-gray-100 dark:bg-zinc-800 mr-3`}>
                                    <Ionicons name={icon.name as any} size={20} color={icon.color} />
                                </View>
                                <View className="flex-1">
                                    <View className="flex-row justify-between items-start">
                                        <Text className={`text-base font-semibold ${item.read ? 'text-gray-700 dark:text-gray-300' : 'text-gray-900 dark:text-white'}`}>
                                            {item.title}
                                        </Text>
                                        <Text className="text-xs text-gray-500">{item.time}</Text>
                                    </View>
                                    <Text className="mt-1 text-sm text-gray-500 dark:text-gray-400 leading-5">
                                        {item.message}
                                    </Text>
                                </View>
                            </View>
                        </Card>
                    );
                }}
            />
        </ScreenWrapper>
    );
}
