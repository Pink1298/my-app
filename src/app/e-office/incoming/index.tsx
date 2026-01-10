import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, ScrollView, Text, TouchableOpacity, View } from 'react-native';

const DOCS = [
    { id: '1', number: '123/UBND', title: 'V/v hướng dẫn triển khai kế hoạch năm 2026', sender: 'UBND Thành phố', date: '08/01/2026', status: 'pending', deadline: '15/01/2026' },
    { id: '2', number: '45/KH-SCT', title: 'Kế hoạch xúc tiến thương mại quý 1/2026', sender: 'Sở Công Thương', date: '07/01/2026', status: 'processing', deadline: '20/01/2026' },
    { id: '3', number: '89/TB-Cty', title: 'Thông báo nghỉ tết Nguyên Đán 2026', sender: 'Văn phòng Công ty', date: '06/01/2026', status: 'completed', deadline: null },
    { id: '4', number: '12/GM-UB', title: 'Giấy mời họp tổng kết thi đua', sender: 'UBND Quận', date: '05/01/2026', status: 'overdue', deadline: '06/01/2026' },
];

export default function IncomingDocsScreen() {
    const router = useRouter();
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pending': return 'warning'; // Chờ xử lý
            case 'processing': return 'info'; // Đang xử lý
            case 'completed': return 'success'; // Hoàn thành
            case 'overdue': return 'error'; // Trễ hạn
            default: return 'default';
        }
    };

    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'pending': return 'Chờ xử lý';
            case 'processing': return 'Đang xử lý';
            case 'completed': return 'Đã xong';
            case 'overdue': return 'Trễ hạn';
            default: return status;
        }
    };

    return (
        <ScreenWrapper bg="bg-gray-50 dark:bg-black">
            <EnterpriseHeader title="Văn bản Đến" />

            <View className="p-4 bg-white dark:bg-zinc-900">
                <Input
                    placeholder="Tìm theo số hiệu, trích yếu..."
                    value={search}
                    onChangeText={setSearch}
                    className="mb-3"
                    containerClassName="mb-0"
                />
                <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row mt-2">
                    {['all', 'pending', 'processing', 'overdue'].map(f => (
                        <TouchableOpacity
                            key={f}
                            onPress={() => setFilter(f)}
                            className={`px-3 py-1.5 rounded-full border mr-2 ${filter === f ? 'bg-gray-900 border-gray-900 dark:bg-white dark:border-white' : 'bg-transparent border-gray-300 dark:border-gray-700'}`}
                        >
                            <Text className={`text-xs capitalize ${filter === f ? 'text-white dark:text-gray-900' : 'text-gray-500 dark:text-gray-400'}`}>
                                {f === 'all' ? 'Tất cả' : getStatusLabel(f)}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            <FlatList
                data={DOCS}
                keyExtractor={item => item.id}
                contentContainerStyle={{ padding: 16 }}
                renderItem={({ item }) => (
                    <TouchableOpacity onPress={() => router.push(`/e-office/incoming/${item.id}` as any)}>
                        <Card className="mb-3 p-4">
                            <View className="flex-row justify-between items-start mb-2">
                                <Text className="text-xs font-bold text-blue-600 bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded">{item.number}</Text>
                                <Badge label={getStatusLabel(item.status)} variant={getStatusColor(item.status) as any} />
                            </View>

                            <Text className="text-base font-semibold text-gray-900 dark:text-white mb-2 leading-6">{item.title}</Text>

                            <View className="space-y-1">
                                <View className="flex-row items-center">
                                    <Ionicons name="business" size={14} color="#6B7280" />
                                    <Text className="text-sm text-gray-600 dark:text-gray-400 ml-2">{item.sender}</Text>
                                </View>
                                <View className="flex-row justify-between mt-1">
                                    <View className="flex-row items-center">
                                        <Ionicons name="calendar-outline" size={14} color="#6B7280" />
                                        <Text className="text-xs text-gray-500 ml-2">Đến: {item.date}</Text>
                                    </View>
                                    {item.deadline && (
                                        <View className="flex-row items-center">
                                            <Ionicons name="alarm-outline" size={14} color={item.status === 'overdue' ? '#EF4444' : '#F59E0B'} />
                                            <Text className={`text-xs ml-2 ${item.status === 'overdue' ? 'text-red-500 font-bold' : 'text-orange-600'}`}>
                                                Hạn: {item.deadline}
                                            </Text>
                                        </View>
                                    )}
                                </View>
                            </View>
                        </Card>
                    </TouchableOpacity>
                )}
            />
        </ScreenWrapper>
    );
}

