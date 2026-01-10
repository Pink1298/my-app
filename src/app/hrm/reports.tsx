import { Card } from '@/components/ui/Card';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

const REPORT_GROUPS = [
    {
        title: 'Nhân sự & Hợp đồng',
        reports: [
            'Báo cáo nhân viên theo đơn vị',
            'Báo cáo nhân viên theo loại hợp đồng',
            'Báo cáo nhân viên hết hạn hợp đồng',
            'Báo cáo nhân viên thôi công tác',
            'Báo cáo nhân viên theo thâm niên',
            'Báo cáo nhân viên đến tuổi nghỉ hưu',
        ]
    },
    {
        title: 'Chính trị & Đoàn thể',
        reports: [
            'Báo cáo Công đoàn viên',
            'Báo cáo Đoàn viên',
            'Báo cáo Đảng viên',
        ]
    },
    {
        title: 'Khen thưởng & Kỷ luật',
        reports: [
            'Báo cáo Khen thưởng',
            'Báo cáo Kỷ luật',
        ]
    },
    {
        title: 'Trình độ & Chuyên môn',
        reports: [
            'Thống kê trình độ chuyên môn theo đơn vị',
            'Thống kê chức danh theo đơn vị',
            'Thống kê trình độ đào tạo toàn công ty',
        ]
    },
    {
        title: 'Lương & Vắng mặt',
        reports: [
            'Báo cáo tổng hợp lương',
            'Báo cáo tình hình vắng mặt',
        ]
    }
];

export default function HrmReportsScreen() {
    const router = useRouter();

    return (
        <ScreenWrapper bg="bg-gray-50 dark:bg-black">
            <EnterpriseHeader title="Báo cáo Thống kê" />

            <ScrollView contentContainerStyle={{ padding: 16 }}>
                {REPORT_GROUPS.map((group, index) => (
                    <View key={index} className="mb-6">
                        <Text className="text-sm font-bold text-gray-500 uppercase mb-3 ml-1">{group.title}</Text>
                        <Card className="p-0 overflow-hidden">
                            {group.reports.map((report, rIndex) => (
                                <TouchableOpacity
                                    key={rIndex}
                                    className={`p-4 flex-row items-center justify-between active:bg-gray-50 dark:active:bg-zinc-800 ${rIndex < group.reports.length - 1 ? 'border-b border-gray-100 dark:border-zinc-800' : ''}`}
                                >
                                    <View className="flex-row items-center flex-1 mr-2">
                                        <Ionicons name="document-text-outline" size={20} color="#6B7280" />
                                        <Text className="ml-3 text-gray-700 dark:text-gray-200 text-sm font-medium">{report}</Text>
                                    </View>
                                    <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
                                </TouchableOpacity>
                            ))}
                        </Card>
                    </View>
                ))}
            </ScrollView>
        </ScreenWrapper>
    );
}
