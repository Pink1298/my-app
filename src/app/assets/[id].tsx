import { EnterpriseHeader } from '@/components/common/EnterpriseHeader';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function AssetDetailScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams();

    // Mock Data
    const asset = {
        id,
        name: 'Laptop Dell XPS 15',
        code: 'TS-001',
        unit: 'Phòng Kỹ thuật',
        status: 'active',
        condition: 'Tốt',
        category: 'Máy tính xách tay',
        dateBought: '10/01/2024',
        price: '35,000,000 ₫',
        warrantyExpire: '10/01/2026',
        spec: 'Core i7, 32GB RAM, 1TB SSD, 4K Display',
        history: [
            { date: '10/01/2024', action: 'Mua mới', actor: 'Phòng Mua sắm' },
            { date: '12/01/2024', action: 'Bàn giao', actor: 'Nguyễn Văn A' },
            { date: '15/06/2024', action: 'Bảo trì định kỳ', actor: 'IT Support' },
        ],
        maintenance: [
            { date: '20/12/2025', type: 'Kiểm tra pin', status: 'pending' }
        ]
    };

    return (
        <ScreenWrapper bg="bg-gray-50 dark:bg-black">
            <EnterpriseHeader title="Chi tiết Tài sản" />
            <ScrollView contentContainerStyle={{ padding: 16 }}>
                {/* Header Card */}
                <Card className="p-6 mb-6">
                    <View className="items-center mb-4">
                        <View className="w-20 h-20 bg-gray-100 dark:bg-zinc-800 rounded-2xl items-center justify-center mb-3">
                            <Ionicons name="laptop-outline" size={40} color="#4B5563" />
                        </View>
                        <Text className="text-xl font-bold text-gray-900 dark:text-white text-center">{asset.name}</Text>
                        <Text className="text-gray-500">{asset.code}</Text>
                        <View className="mt-2">
                            <Badge label="Đang sử dụng" variant="success" />
                        </View>
                    </View>

                    <View className="flex-row justify-between border-t border-gray-100 dark:border-zinc-800 pt-4">
                        <View className="items-center flex-1">
                            <Text className="text-xs text-gray-500 uppercase font-bold">Giá trị</Text>
                            <Text className="text-sm font-medium text-gray-900 dark:text-white mt-1">{asset.price}</Text>
                        </View>
                        <View className="items-center flex-1 border-l border-gray-100 dark:border-zinc-800">
                            <Text className="text-xs text-gray-500 uppercase font-bold">Ngày mua</Text>
                            <Text className="text-sm font-medium text-gray-900 dark:text-white mt-1">{asset.dateBought}</Text>
                        </View>
                        <View className="items-center flex-1 border-l border-gray-100 dark:border-zinc-800">
                            <Text className="text-xs text-gray-500 uppercase font-bold">Bảo hành</Text>
                            <Text className="text-sm font-medium text-gray-900 dark:text-white mt-1">{asset.warrantyExpire}</Text>
                        </View>
                    </View>
                </Card>

                {/* Info Section */}
                <View className="mb-6">
                    <Text className="text-sm font-bold text-gray-500 uppercase mb-3 ml-1">Thông tin chi tiết</Text>
                    <Card className="p-4 space-y-3">
                        <View className="flex-row justify-between">
                            <Text className="text-gray-500">Đơn vị quản lý</Text>
                            <Text className="text-gray-900 dark:text-white font-medium">{asset.unit}</Text>
                        </View>
                        <View className="flex-row justify-between">
                            <Text className="text-gray-500">Loại tài sản</Text>
                            <Text className="text-gray-900 dark:text-white font-medium">{asset.category}</Text>
                        </View>
                        <View className="flex-row justify-between">
                            <Text className="text-gray-500">Tình trạng</Text>
                            <Text className="text-gray-900 dark:text-white font-medium">{asset.condition}</Text>
                        </View>
                        <View className="pt-2 border-t border-gray-100 dark:border-zinc-800">
                            <Text className="text-gray-500 mb-1">Cấu hình / Thông số:</Text>
                            <Text className="text-gray-900 dark:text-white leading-5">{asset.spec}</Text>
                        </View>
                    </Card>
                </View>

                {/* Maintenance Warnings */}
                <View className="mb-6">
                    <Text className="text-sm font-bold text-gray-500 uppercase mb-3 ml-1">Bảo trì sắp tới</Text>
                    {asset.maintenance.map((m, i) => (
                        <Card key={i} className="p-4 border-l-4 border-l-yellow-500 flex-row items-center justify-between">
                            <View>
                                <Text className="font-bold text-gray-900 dark:text-white">{m.type}</Text>
                                <Text className="text-xs text-orange-600 mt-1">Hạn chót: {m.date}</Text>
                            </View>
                            <TouchableOpacity className="bg-blue-50 dark:bg-blue-900/30 px-3 py-1.5 rounded-lg">
                                <Text className="text-blue-600 dark:text-blue-400 text-xs font-bold">Thực hiện</Text>
                            </TouchableOpacity>
                        </Card>
                    ))}
                </View>

                {/* History */}
                <View className="mb-6">
                    <Text className="text-sm font-bold text-gray-500 uppercase mb-3 ml-1">Lịch sử sử dụng</Text>
                    <Card className="p-0 overflow-hidden">
                        {asset.history.map((h, i) => (
                            <View key={i} className={`p-4 flex-row items-center ${i < asset.history.length - 1 ? 'border-b border-gray-100 dark:border-zinc-800' : ''}`}>
                                <View className="w-2 h-2 rounded-full bg-gray-300 mr-4" />
                                <View className="flex-1">
                                    <Text className="text-sm font-medium text-gray-900 dark:text-white">{h.action}</Text>
                                    <Text className="text-xs text-gray-500">Bởi: {h.actor}</Text>
                                </View>
                                <Text className="text-xs text-gray-400">{h.date}</Text>
                            </View>
                        ))}
                    </Card>
                </View>

            </ScrollView>
        </ScreenWrapper>
    );
}
