import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

const SALARY_SECTIONS = [
    {
        title: 'Chấm công',
        items: [
            { label: 'Chấm công Hành chính', icon: 'time' },
            { label: 'Chấm công Bảo vệ', icon: 'shield' },
            { label: 'Chấm công Tài xế', icon: 'car' },
            { label: 'Phòng chống thất thoát', icon: 'eye' },
            { label: 'Duyệt chấm công', icon: 'checkmark-done-circle', highlight: true },
        ]
    },
    {
        title: 'Bảng lương & Thu nhập',
        items: [
            { label: 'Bảng lương chi tiết', icon: 'document-text' },
            { label: 'Phiếu lương tạm ứng', icon: 'cash' },
            { label: 'Lương năng suất/khoán', icon: 'stats-chart' },
            { label: 'Bảng đóng BHXH', icon: 'medkit' },
        ]
    },
    {
        title: 'Thông tin khác',
        items: [
            { label: 'Tài khoản ATM', icon: 'card' },
            { label: 'Mã số thuế & Giảm trừ', icon: 'calculator' },
        ]
    }
];

export default function SalaryScreen() {
    const router = useRouter();

    return (
        <ScreenWrapper bg="bg-gray-50 dark:bg-black">
            <EnterpriseHeader title="Lương & Chấm công" />

            <ScrollView contentContainerStyle={{ padding: 16 }}>
                {/* Net Income Card - Premium Look */}
                <View className="mb-6">
                    <View className="bg-blue-600 dark:bg-blue-800 rounded-2xl p-6 shadow-lg shadow-blue-500/30 overflow-hidden relative">
                        {/* Background Decor */}
                        <View className="absolute -right-10 -top-10 w-40 h-40 bg-blue-500/30 rounded-full" />
                        <View className="absolute -left-10 -bottom-10 w-40 h-40 bg-blue-400/20 rounded-full" />

                        <View className="flex-row justify-between items-start">
                            <View>
                                <Text className="text-blue-100 font-medium text-sm uppercase tracking-wider mb-1">Thực lãnh tháng 10/2025</Text>
                                <Text className="text-3xl font-extrabold text-white">15,450,000 ₫</Text>
                            </View>
                            <View className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                                <Ionicons name="wallet-outline" size={24} color="white" />
                            </View>
                        </View>

                        <View className="mt-6 flex-row items-center justify-between">
                            <View>
                                <Text className="text-blue-100 text-xs mb-1">Công chuẩn</Text>
                                <Text className="text-white font-bold text-base">26.0</Text>
                            </View>
                            <View className="h-8 w-[1px] bg-blue-400/50" />
                            <View>
                                <Text className="text-blue-100 text-xs mb-1">Thực tế</Text>
                                <Text className="text-white font-bold text-base">25.5</Text>
                            </View>
                            <View className="h-8 w-[1px] bg-blue-400/50" />
                            <View>
                                <Text className="text-blue-100 text-xs mb-1">OT</Text>
                                <Text className="text-white font-bold text-base">2.0</Text>
                            </View>
                        </View>

                        <TouchableOpacity className="mt-5 flex-row items-center justify-center bg-white/20 py-2.5 rounded-xl border border-white/10 active:bg-white/30">
                            <Text className="text-white font-bold text-sm mr-2">Xem phiếu lương chi tiết</Text>
                            <Ionicons name="arrow-forward" size={16} color="white" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Timesheet Quick View */}
                <View className="mb-6 bg-white dark:bg-zinc-900 p-4 rounded-xl border border-gray-100 dark:border-zinc-800">
                    <View className="flex-row justify-between items-center mb-3">
                        <Text className="text-gray-900 dark:text-white font-bold text-lg">Tiến độ chấm công</Text>
                        <Text className="text-blue-600 dark:text-blue-400 font-bold text-xs">Tháng 10/2025</Text>
                    </View>
                    <View className="h-3 bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden mb-2">
                        <View className="h-full bg-green-500 w-[85%]" />
                    </View>
                    <Text className="text-xs text-gray-500 dark:text-gray-400 text-right">Đã chấm 22/26 công</Text>
                </View>

                {SALARY_SECTIONS.map((section, index) => (
                    <View key={index} className="mb-6">
                        <Text className="text-sm font-bold text-gray-500 uppercase mb-3 ml-1">{section.title}</Text>
                        <View className="flex-row flex-wrap justify-between">
                            {section.items.map((item, idx) => (
                                <TouchableOpacity key={idx} className="w-[48%] mb-3">
                                    <View className={`p-4 rounded-xl items-center justify-center min-h-[110px] border ${item.highlight ? 'bg-indigo-50 dark:bg-indigo-900/10 border-indigo-100 dark:border-indigo-500/30' : 'bg-white dark:bg-zinc-900 border-gray-100 dark:border-zinc-800 shadow-sm'}`}>
                                        <View className={`w-12 h-12 rounded-2xl items-center justify-center mb-3 ${item.highlight ? 'bg-indigo-100 dark:bg-indigo-900/50' : 'bg-gray-50 dark:bg-zinc-800'}`}>
                                            <Ionicons name={item.icon as any} size={24} color={item.highlight ? '#4F46E5' : '#6B7280'} />
                                        </View>
                                        <Text className="text-center text-sm font-bold text-gray-800 dark:text-gray-200">{item.label}</Text>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                ))}
            </ScrollView>
        </ScreenWrapper>
    );
}
