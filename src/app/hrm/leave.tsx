import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

const LEAVE_HISTORY = [
    { id: '1', type: 'Phép năm', from: '20/10/2025', to: '21/10/2025', days: 2, status: 'approved', reason: 'Giải quyết việc gia đình' },
    { id: '2', type: 'Nghỉ ốm', from: '05/09/2025', to: '05/09/2025', days: 1, status: 'rejected', reason: 'Đau đầu' },
    { id: '3', type: 'Phép năm', from: '15/08/2025', to: '18/08/2025', days: 3, status: 'approved', reason: 'Du lịch' },
];

export default function LeaveScreen() {
    const router = useRouter();
    const [tab, setTab] = useState<'my-leave' | 'approve'>('my-leave');

    return (
        <ScreenWrapper bg="bg-gray-50 dark:bg-black">
            <EnterpriseHeader
                title="Quản lý Nghỉ phép"
                rightAction={
                    <TouchableOpacity className="bg-blue-600 px-3 py-1.5 rounded-full flex-row items-center">
                        <Ionicons name="add" size={16} color="white" />
                        <Text className="text-white font-medium ml-1 text-xs">Đăng ký</Text>
                    </TouchableOpacity>
                }
            />

            {/* Tabs */}
            <View className="flex-row p-1 bg-gray-200 dark:bg-zinc-800 mx-4 mt-4 rounded-lg">
                <TouchableOpacity
                    onPress={() => setTab('my-leave')}
                    className={`flex-1 py-2 items-center rounded-md ${tab === 'my-leave' ? 'bg-white dark:bg-zinc-700 shadow-sm' : ''}`}
                >
                    <Text className={`font-medium ${tab === 'my-leave' ? 'text-gray-900 dark:text-white' : 'text-gray-500'}`}>Nghỉ phép của tôi</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => setTab('approve')}
                    className={`flex-1 py-2 items-center rounded-md ${tab === 'approve' ? 'bg-white dark:bg-zinc-700 shadow-sm' : ''}`}
                >
                    <Text className={`font-medium ${tab === 'approve' ? 'text-gray-900 dark:text-white' : 'text-gray-500'}`}>Duyệt phép (2)</Text>
                </TouchableOpacity>
            </View>

            {/* Leave Balance */}
            {tab === 'my-leave' && (
                <ScrollView contentContainerStyle={{ padding: 16 }}>
                    {/* Balance Cards */}
                    <View className="flex-row mb-6 bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-gray-100 dark:border-zinc-800 shadow-sm justify-between">
                        <View className="items-center flex-1">
                            <Text className="text-[10px] text-gray-500 uppercase font-bold mb-1">Tổng phép</Text>
                            <Text className="text-2xl font-extrabold text-blue-600 dark:text-blue-400">12</Text>
                            <View className="h-1 w-8 bg-blue-100 dark:bg-blue-900 rounded-full mt-2" />
                        </View>
                        <View className="w-[1px] h-full bg-gray-100 dark:bg-zinc-800" />
                        <View className="items-center flex-1">
                            <Text className="text-[10px] text-gray-500 uppercase font-bold mb-1">Đã dùng</Text>
                            <Text className="text-2xl font-extrabold text-gray-900 dark:text-gray-300">5</Text>
                            <View className="h-1 w-8 bg-gray-200 dark:bg-gray-700 rounded-full mt-2" />
                        </View>
                        <View className="w-[1px] h-full bg-gray-100 dark:bg-zinc-800" />
                        <View className="items-center flex-1">
                            <Text className="text-[10px] text-gray-500 uppercase font-bold mb-1">Còn lại</Text>
                            <Text className="text-2xl font-extrabold text-green-600 dark:text-green-500">7</Text>
                            <View className="h-1 w-8 bg-green-100 dark:bg-green-900 rounded-full mt-2" />
                        </View>
                    </View>

                    <Text className="text-lg font-bold text-gray-900 dark:text-white mb-3">Lịch sử nghỉ phép</Text>

                    {LEAVE_HISTORY.map((item) => (
                        <View key={item.id} className="mb-3 bg-white dark:bg-zinc-900 rounded-xl p-4 border border-gray-100 dark:border-zinc-800 shadow-sm flex-row items-center">
                            {/* Date Box */}
                            <View className="bg-gray-50 dark:bg-zinc-800 rounded-lg p-2 items-center justify-center w-14 mr-4 border border-gray-200 dark:border-zinc-700">
                                <Text className="text-xs font-bold text-gray-500">{item.from.split('/')[1]}</Text>
                                <Text className="text-xl font-bold text-gray-900 dark:text-white">{item.from.split('/')[0]}</Text>
                            </View>

                            {/* Info */}
                            <View className="flex-1">
                                <View className="flex-row justify-between items-start">
                                    <Text className="font-bold text-gray-900 dark:text-white text-base">{item.type}</Text>
                                    <Badge
                                        label={item.status === 'approved' ? 'Đã duyệt' : 'Từ chối'}
                                        variant={item.status === 'approved' ? 'success' : 'error'}
                                    />
                                </View>
                                <Text className="text-xs text-gray-500 mb-1 line-clamp-1">{item.reason}</Text>
                                <View className="flex-row items-center">
                                    <Ionicons name="time-outline" size={12} color="#6B7280" />
                                    <Text className="text-xs text-gray-500 ml-1">{item.days} ngày • {item.from} - {item.to}</Text>
                                </View>
                            </View>
                        </View>
                    ))}
                </ScrollView>
            )}

            {/* Approval List */}
            {tab === 'approve' && (
                <ScrollView contentContainerStyle={{ padding: 16 }}>
                    <Card className="p-4 mb-3 border-l-4 border-l-yellow-400">
                        <View className="flex-row justify-between">
                            <View className="flex-row items-center">
                                <View className="w-8 h-8 rounded-full bg-gray-200 items-center justify-center mr-2">
                                    <Text className="font-bold text-xs">NV</Text>
                                </View>
                                <Text className="font-bold text-gray-900 dark:text-white">Nguyễn Văn B</Text>
                            </View>
                            <Text className="text-xs text-gray-500">Hôm nay</Text>
                        </View>
                        <Text className="mt-2 text-gray-700 dark:text-gray-300">Xin nghỉ phép 1 ngày (25/10) vì lý do cá nhân.</Text>
                        <View className="flex-row mt-4 space-x-3">
                            <TouchableOpacity className="flex-1 bg-green-500 py-2 rounded-lg items-center">
                                <Text className="text-white font-bold text-sm">Duyệt</Text>
                            </TouchableOpacity>
                            <TouchableOpacity className="flex-1 bg-red-100 py-2 rounded-lg items-center">
                                <Text className="text-red-600 font-bold text-sm">Từ chối</Text>
                            </TouchableOpacity>
                        </View>
                    </Card>
                    <Card className="p-4 mb-3 border-l-4 border-l-yellow-400">
                        <View className="flex-row justify-between">
                            <View className="flex-row items-center">
                                <View className="w-8 h-8 rounded-full bg-gray-200 items-center justify-center mr-2">
                                    <Text className="font-bold text-xs">TT</Text>
                                </View>
                                <Text className="font-bold text-gray-900 dark:text-white">Trần Thị C</Text>
                            </View>
                            <Text className="text-xs text-gray-500">Hôm qua</Text>
                        </View>
                        <Text className="mt-2 text-gray-700 dark:text-gray-300">Xin nghỉ ốm 2 ngày.</Text>
                        <View className="flex-row mt-4 space-x-3">
                            <TouchableOpacity className="flex-1 bg-green-500 py-2 rounded-lg items-center">
                                <Text className="text-white font-bold text-sm">Duyệt</Text>
                            </TouchableOpacity>
                            <TouchableOpacity className="flex-1 bg-red-100 py-2 rounded-lg items-center">
                                <Text className="text-red-600 font-bold text-sm">Từ chối</Text>
                            </TouchableOpacity>
                        </View>
                    </Card>
                </ScrollView>
            )}

        </ScreenWrapper>
    );
}
