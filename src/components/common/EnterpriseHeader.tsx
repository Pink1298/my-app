import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { ModuleSwitcher } from './ModuleSwitcher';

interface EnterpriseHeaderProps {
    title: string;
    showBack?: boolean;
    rightAction?: React.ReactNode;
}

export const EnterpriseHeader = ({ title, showBack = true, rightAction }: EnterpriseHeaderProps) => {
    const router = useRouter();
    const [switcherVisible, setSwitcherVisible] = useState(false);

    return (
        <View className="px-4 py-3 flex-row items-center justify-between bg-white dark:bg-zinc-900 border-b border-gray-100 dark:border-zinc-800">
            <View className="flex-row items-center">
                {showBack && (
                    <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2 mr-1">
                        <Ionicons name="arrow-back" size={24} color="#6B7280" />
                    </TouchableOpacity>
                )}
                <Text className="text-lg font-bold text-gray-900 dark:text-white">{title}</Text>
            </View>

            <View className="flex-row items-center">
                {rightAction}
                <TouchableOpacity
                    onPress={() => setSwitcherVisible(true)}
                    className="p-2 ml-1"
                >
                    <Ionicons name="apps" size={24} color="#6B7280" />
                </TouchableOpacity>
            </View>

            <ModuleSwitcher visible={switcherVisible} onClose={() => setSwitcherVisible(false)} />
        </View>
    );
};
