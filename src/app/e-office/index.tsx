import { EnterpriseHeader } from '@/components/common/EnterpriseHeader';
import { Card } from '@/components/ui/Card';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

const STATS = [
    { label: 'VB Đến', value: '12', color: 'blue', icon: 'arrow-down-circle' },
    { label: 'VB Đi', value: '5', color: 'green', icon: 'arrow-up-circle' },
    { label: 'Chờ xử lý', value: '8', color: 'orange', icon: 'time' },
    { label: 'Trễ hạn', value: '2', color: 'red', icon: 'alert-circle' },
];

export default function EOfficeDashboard() {
    const router = useRouter();

    return (
        <ScreenWrapper bg="bg-gray-50 dark:bg-black">
            <EnterpriseHeader
                title="Văn phòng điện tử"
                rightAction={
                    <TouchableOpacity onPress={() => router.push('/e-office/search' as any)} className="p-2 mr-2">
                        <Ionicons name="search" size={24} color="#6B7280" />
                    </TouchableOpacity>
                }
            />

            <ScrollView contentContainerStyle={{ padding: 16 }}>
                {/* Stats Grid */}
                <View className="flex-row flex-wrap justify-between mb-6">
                    {STATS.map((stat, index) => (
                        <Card key={index} className="w-[48%] mb-4 p-4 items-center border-t-4" style={{ borderTopColor: stat.color }}>
                            <Ionicons name={stat.icon as any} size={24} color={stat.color} />
                            <Text className="text-2xl font-bold text-gray-900 dark:text-white mt-2">{stat.value}</Text>
                            <Text className="text-sm text-gray-500">{stat.label}</Text>
                        </Card>
                    ))}
                </View>

                {/* Action Menu */}
                <Text className="text-lg font-bold text-gray-900 dark:text-white mb-4">Chức năng</Text>

                <TouchableOpacity onPress={() => router.push('/e-office/incoming' as any)}>
                    <Card className="flex-row items-center p-4 mb-4 active:bg-blue-50 dark:active:bg-blue-900/10">
                        <View className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 items-center justify-center mr-4">
                            <Ionicons name="documents" size={24} color="#3B82F6" />
                        </View>
                        <View className="flex-1">
                            <Text className="text-base font-bold text-gray-900 dark:text-white">Văn bản Đến</Text>
                            <Text className="text-sm text-gray-500">Tiếp nhận, Phân công, Xử lý</Text>
                        </View>
                        <View className="bg-red-100 px-2 py-1 rounded-full">
                            <Text className="text-xs font-bold text-red-600">3 Mới</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#9CA3AF" className="ml-2" />
                    </Card>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => router.push('/e-office/outgoing' as any)}>
                    <Card className="flex-row items-center p-4 mb-4 active:bg-green-50 dark:active:bg-green-900/10">
                        <View className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 items-center justify-center mr-4">
                            <Ionicons name="paper-plane" size={24} color="#10B981" />
                        </View>
                        <View className="flex-1">
                            <Text className="text-base font-bold text-gray-900 dark:text-white">Văn bản Đi</Text>
                            <Text className="text-sm text-gray-500">Dự thảo, Duyệt, Phát hành</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                    </Card>
                </TouchableOpacity>

                {/* Recent Documents */}
                <Text className="text-lg font-bold text-gray-900 dark:text-white mb-4 mt-2">Văn bản mới nhất</Text>
                <Card className="p-0 overflow-hidden">
                    {[1, 2, 3].map((i) => (
                        <View key={i} className={`p-4 ${i < 3 ? 'border-b border-gray-100 dark:border-zinc-800' : ''}`}>
                            <View className="flex-row justify-between mb-1">
                                <Text className="text-xs font-bold text-blue-600">CV-123/2025</Text>
                                <Text className="text-xs text-gray-400">08:30 AM</Text>
                            </View>
                            <Text className="text-sm font-medium text-gray-900 dark:text-white" numberOfLines={2}>
                                V/v hướng dẫn triển khai kế hoạch năm 2026 cho toàn thể nhân viên
                            </Text>
                            <View className="flex-row items-center mt-2">
                                <View className="bg-orange-100 dark:bg-orange-900/30 px-2 py-0.5 rounded">
                                    <Text className="text-[10px] text-orange-700 dark:text-orange-400 font-bold">CHỜ XỬ LÝ</Text>
                                </View>
                                <Text className="text-xs text-gray-500 ml-3">Nơi gửi: UBND Thành phố</Text>
                            </View>
                        </View>
                    ))}
                </Card>

            </ScrollView>
        </ScreenWrapper>
    );
}
