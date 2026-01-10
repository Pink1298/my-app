import { EnterpriseHeader } from '@/components/common/EnterpriseHeader';
import { Card } from '@/components/ui/Card';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

const HRM_MODULES = [
    {
        id: 'reports',
        title: 'Báo cáo Thống kê',
        icon: 'bar-chart',
        color: '#3B82F6',
        route: '/hrm/reports',
        desc: 'Nhân sự, Đoàn, Đảng, Lương...',
    },
    {
        id: 'employees',
        title: 'Hồ sơ Nhân viên',
        icon: 'people',
        color: '#10B981',
        route: '/hrm/employees',
        desc: 'Tra cứu, Lý lịch, Hợp đồng...',
    },
    {
        id: 'salary',
        title: 'Lương & Chấm công',
        icon: 'cash',
        color: '#F59E0B',
        route: '/hrm/salary',
        desc: 'Bảng lương, Chấm công, ATM...',
    },
    {
        id: 'leave',
        title: 'Quản lý Nghỉ phép',
        icon: 'calendar',
        color: '#EC4899',
        route: '/hrm/leave',
        desc: 'Đăng ký, Duyệt phép...',
    },
];

export default function HrmDashboard() {
    const router = useRouter();

    return (
        <ScreenWrapper bg="bg-gray-50 dark:bg-black">
            {/* Header */}
            <EnterpriseHeader title="Quản lý Nhân sự" />

            <ScrollView contentContainerStyle={{ padding: 16 }}>
                {/* Statistics Overview (Optional - Can be added later) */}

                {/* Module Grid */}
                <View className="flex-row flex-wrap justify-between">
                    {HRM_MODULES.map((module) => (
                        <TouchableOpacity
                            key={module.id}
                            className="w-[48%] mb-4"
                            onPress={() => router.push(module.route as any)}
                        >
                            <Card className="items-center py-6 active:bg-gray-50 dark:active:bg-zinc-800 h-48 justify-between">
                                <View className={`w-14 h-14 rounded-full items-center justify-center bg-opacity-10`} style={{ backgroundColor: `${module.color}15` }}>
                                    <Ionicons name={module.icon as any} size={32} color={module.color} />
                                </View>
                                <View className="items-center mt-3">
                                    <Text className="text-center font-bold text-gray-900 dark:text-white mb-1">{module.title}</Text>
                                    <Text className="text-center text-xs text-gray-500 dark:text-gray-400 px-1 leading-4">{module.desc}</Text>
                                </View>
                            </Card>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Quick Actions / Recent (Placeholder) */}
                <View className="mt-6">
                    <Text className="text-lg font-bold text-gray-900 dark:text-white mb-4">Hoạt động gần đây</Text>
                    <Card className="p-4 mb-3">
                        <View className="flex-row items-center">
                            <View className="w-2 h-2 rounded-full bg-blue-500 mr-3" />
                            <Text className="text-gray-700 dark:text-gray-300">Đã duyệt chấm công tháng 10</Text>
                        </View>
                        <Text className="text-xs text-gray-400 ml-5 mt-1">2 giờ trước</Text>
                    </Card>
                    <Card className="p-4 mb-3">
                        <View className="flex-row items-center">
                            <View className="w-2 h-2 rounded-full bg-green-500 mr-3" />
                            <Text className="text-gray-700 dark:text-gray-300">Nhân viên mới: Nguyễn Văn A</Text>
                        </View>
                        <Text className="text-xs text-gray-400 ml-5 mt-1">1 ngày trước</Text>
                    </Card>
                </View>

            </ScrollView>
        </ScreenWrapper>
    );
}
