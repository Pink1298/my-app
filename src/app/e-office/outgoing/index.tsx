import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';

const OUT_DOCS = [
    { id: '1', title: 'Tờ trình phê duyệt kinh phí mua sắm TB', drafter: 'Phòng Kỹ thuật', date: '08/01/2026', status: 'draft' },
    { id: '2', title: 'Công văn trả lời Sở KHĐT', drafter: 'Phòng KHĐT', date: '07/01/2026', status: 'pending' },
];

export default function OutgoingDocsScreen() {
    const router = useRouter();

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'draft': return 'default'; // Dự thảo
            case 'pending': return 'warning'; // Chờ duyệt
            case 'published': return 'success'; // Đã phát hành
            default: return 'default';
        }
    };

    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'draft': return 'Dự thảo';
            case 'pending': return 'Chờ duyệt';
            case 'published': return 'Đã phát hành';
            default: return status;
        }
    };

    return (
        <ScreenWrapper bg="bg-gray-50 dark:bg-black">
            <EnterpriseHeader
                title="Văn bản Đi"
                rightAction={
                    <TouchableOpacity className="bg-blue-600 px-3 py-1.5 rounded-full flex-row items-center">
                        <Ionicons name="add" size={16} color="white" />
                        <Text className="text-white font-medium ml-1 text-xs">Tạo mới</Text>
                    </TouchableOpacity>
                }
            />

            <FlatList
                data={OUT_DOCS}
                keyExtractor={item => item.id}
                contentContainerStyle={{ padding: 16 }}
                renderItem={({ item }) => (
                    <TouchableOpacity>
                        <Card className="mb-3 p-4">
                            <View className="flex-row justify-between items-start mb-2">
                                <Badge label={getStatusLabel(item.status)} variant={getStatusColor(item.status) as any} />
                                <Text className="text-xs text-gray-400">{item.date}</Text>
                            </View>
                            <Text className="text-base font-semibold text-gray-900 dark:text-white mb-2">{item.title}</Text>
                            <View className="flex-row items-center">
                                <Ionicons name="person-outline" size={14} color="#6B7280" />
                                <Text className="text-sm text-gray-600 dark:text-gray-400 ml-2">Soạn thảo: {item.drafter}</Text>
                            </View>
                        </Card>
                    </TouchableOpacity>
                )}
                ListEmptyComponent={
                    <View className="items-center justify-center py-10">
                        <Text className="text-gray-500">Chưa có văn bản đi nào.</Text>
                    </View>
                }
            />
        </ScreenWrapper>
    );
}
