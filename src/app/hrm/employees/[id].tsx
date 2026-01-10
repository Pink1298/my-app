import { Avatar } from '@/components/ui/Avatar';
import { Card } from '@/components/ui/Card';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function EmployeeDetailScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams();

    // Mock data fetching based on ID
    const employee = {
        id,
        name: 'Nguyễn Văn A',
        position: 'Trưởng phòng IT',
        department: 'Phòng Kỹ thuật',
        idCode: 'NV001',
        dob: '01/01/1990',
        email: 'nguyen.a@company.com',
        phone: '0909 123 456',
        joinDate: '15/05/2020',
        contractType: 'Hợp đồng không xác định thời hạn'
    };

    const SECTIONS = [
        { title: 'Thông tin chung', icon: 'person', items: [{ label: 'Mã NV', value: employee.idCode }, { label: 'Ngày sinh', value: employee.dob }, { label: 'Email', value: employee.email }, { label: 'SĐT', value: employee.phone }] },
        { title: 'Công tác', icon: 'briefcase', items: [{ label: 'Đơn vị', value: employee.department }, { label: 'Chức danh', value: employee.position }, { label: 'Ngày vào làm', value: employee.joinDate }, { label: 'Loại HĐ', value: employee.contractType }] },
        { title: 'Khác', icon: 'folder-open', items: [{ label: 'Lý lịch', value: 'Chi tiết' }, { label: 'Hợp đồng', value: 'Xem DS' }, { label: 'Nhân thân', value: 'Xem DS' }, { label: 'Đào tạo', value: 'Quá trình' }] }
    ];

    return (
        <ScreenWrapper bg="bg-gray-50 dark:bg-black">
            <EnterpriseHeader title="Thông tin Nhân viên" />

            <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
                {/* Profile Header */}
                <View className="bg-white dark:bg-zinc-900 p-6 items-center border-b border-gray-100 dark:border-zinc-800">
                    <Avatar initials={employee.name[0]} size="xl" />
                    <Text className="mt-4 text-xl font-bold text-gray-900 dark:text-white">{employee.name}</Text>
                    <Text className="text-blue-600 font-medium">{employee.position}</Text>
                    <Text className="text-gray-500 text-sm mt-1">{employee.department}</Text>

                    <View className="flex-row mt-6 space-x-4">
                        <TouchableOpacity className="items-center">
                            <View className="w-10 h-10 rounded-full bg-green-100 items-center justify-center mb-1">
                                <Ionicons name="call" size={20} color="#10B981" />
                            </View>
                            <Text className="text-xs text-gray-500">Gọi điện</Text>
                        </TouchableOpacity>
                        <TouchableOpacity className="items-center">
                            <View className="w-10 h-10 rounded-full bg-blue-100 items-center justify-center mb-1">
                                <Ionicons name="mail" size={20} color="#3B82F6" />
                            </View>
                            <Text className="text-xs text-gray-500">Gửi mail</Text>
                        </TouchableOpacity>
                        <TouchableOpacity className="items-center">
                            <View className="w-10 h-10 rounded-full bg-orange-100 items-center justify-center mb-1">
                                <Ionicons name="chatbubble" size={20} color="#F59E0B" />
                            </View>
                            <Text className="text-xs text-gray-500">Nhắn tin</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Details */}
                <View className="p-4 space-y-4">
                    {SECTIONS.map((section, idx) => (
                        <View key={idx}>
                            <Text className="mb-2 text-sm font-bold text-gray-500 uppercase ml-1">{section.title}</Text>
                            <Card className="p-4">
                                {section.items.map((item, i) => (
                                    <View key={i} className={`flex-row justify-between py-3 ${i < section.items.length - 1 ? 'border-b border-gray-100 dark:border-gray-800' : ''}`}>
                                        <Text className="text-gray-500 dark:text-gray-400">{item.label}</Text>
                                        <Text className="font-medium text-gray-900 dark:text-white text-right flex-1 ml-4">{item.value}</Text>
                                    </View>
                                ))}
                            </Card>
                        </View>
                    ))}
                </View>

            </ScrollView>
        </ScreenWrapper>
    );
}
