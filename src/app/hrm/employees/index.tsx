import { Avatar } from '@/components/ui/Avatar';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';

const MOCK_EMPLOYEES = [
    { id: '1', name: 'Nguyễn Văn A', position: 'Trưởng phòng IT', department: 'Phòng Kỹ thuật', idCode: 'NV001' },
    { id: '2', name: 'Trần Thị B', position: 'Nhân viên Kế toán', department: 'Phòng Tài chính', idCode: 'NV002' },
    { id: '3', name: 'Lê Văn C', position: 'Nhân viên Kinh doanh', department: 'Phòng Kinh doanh', idCode: 'NV003' },
    { id: '4', name: 'Phạm Thị D', position: 'TP. Nhân sự', department: 'Phòng HCNS', idCode: 'NV004' },
    { id: '5', name: 'Hoàng Văn E', position: 'Lập trình viên', department: 'Phòng Kỹ thuật', idCode: 'NV005' },
];

export default function EmployeeListScreen() {
    const router = useRouter();
    const [search, setSearch] = useState('');

    const filtered = MOCK_EMPLOYEES.filter(e =>
        e.name.toLowerCase().includes(search.toLowerCase()) ||
        e.idCode.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <ScreenWrapper bg="bg-gray-50 dark:bg-black">
            <EnterpriseHeader
                title="Hồ sơ Nhân viên"
                rightAction={
                    <TouchableOpacity className="p-2">
                        <Ionicons name="filter" size={24} color="#6B7280" />
                    </TouchableOpacity>
                }
            />

            <View className="p-4 bg-white dark:bg-zinc-900 border-b border-gray-100 dark:border-zinc-800">
                <Input
                    placeholder="Tìm theo tên, mã NV..."
                    value={search}
                    onChangeText={setSearch}
                    className="mb-0"
                    containerClassName="mb-0"
                />
            </View>

            <FlatList
                data={filtered}
                keyExtractor={item => item.id}
                contentContainerStyle={{ padding: 16 }}
                renderItem={({ item }) => (
                    <TouchableOpacity onPress={() => router.push(`/hrm/employees/${item.id}`)}>
                        <Card className="mb-3 flex-row items-center p-4">
                            <Avatar initials={item.name[0]} size="md" />
                            <View className="ml-4 flex-1">
                                <Text className="text-base font-semibold text-gray-900 dark:text-white">{item.name}</Text>
                                <Text className="text-sm text-gray-500 dark:text-gray-400">{item.position}</Text>
                                <View className="flex-row items-center mt-1">
                                    <View className="bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded text-xs mr-2">
                                        <Text className="text-xs text-gray-600 dark:text-gray-300">{item.idCode}</Text>
                                    </View>
                                    <Text className="text-xs text-gray-400">{item.department}</Text>
                                </View>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                        </Card>
                    </TouchableOpacity>
                )}
            />
        </ScreenWrapper>
    );
}
