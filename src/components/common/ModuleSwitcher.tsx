import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Modal, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';

const MODULES = [
    { id: '1', name: 'Trang chủ', icon: 'home', color: '#6B7280', route: '/' },
    { id: '2', name: 'Nhân sự', icon: 'people', color: '#3B82F6', route: '/hrm' },
    { id: '3', name: 'Tài sản', icon: 'cube', color: '#10B981', route: '/assets' },
    { id: '4', name: 'Văn phòng', icon: 'document-text', color: '#8B5CF6', route: '/e-office' },
];

interface ModuleSwitcherProps {
    visible: boolean;
    onClose: () => void;
}

export const ModuleSwitcher = ({ visible, onClose }: ModuleSwitcherProps) => {
    const router = useRouter();

    const handleNavigate = (route: string) => {
        onClose();
        router.replace(route as any);
    };

    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="fade"
            onRequestClose={onClose}
        >
            <TouchableWithoutFeedback onPress={onClose}>
                <View className="flex-1 bg-black/50 items-end pr-4 pt-14">
                    <TouchableWithoutFeedback>
                        <View className="bg-white dark:bg-zinc-800 rounded-xl p-4 w-64 shadow-xl">
                            <Text className="text-sm font-bold text-gray-500 uppercase mb-3">Chuyển ứng dụng</Text>
                            <View className="flex-row flex-wrap justify-between">
                                {MODULES.map((mod) => (
                                    <TouchableOpacity
                                        key={mod.id}
                                        className="w-[48%] items-center mb-4 p-2 rounded-lg active:bg-gray-100 dark:active:bg-zinc-700"
                                        onPress={() => handleNavigate(mod.route)}
                                    >
                                        <View className={`w-10 h-10 rounded-full items-center justify-center mb-2 bg-opacity-10`} style={{ backgroundColor: `${mod.color}20` }}>
                                            <Ionicons name={mod.icon as any} size={20} color={mod.color} />
                                        </View>
                                        <Text className="text-xs font-medium text-gray-900 dark:text-gray-200">{mod.name}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
};
