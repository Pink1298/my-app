import { EnterpriseHeader } from '@/components/common/EnterpriseHeader';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';

const ASSETS = [
    { id: '1', name: 'Laptop Dell XPS 15', code: 'TS-001', unit: 'Phòng Kỹ thuật', status: 'active', condition: 'Tốt', maintenanceDue: '20/12/2025' },
    { id: '2', name: 'Máy chiếu Sony', code: 'TS-002', unit: 'Phòng Họp 1', status: 'maintenance', condition: 'Cần bảo trì', maintenanceDue: '10/01/2026' },
    { id: '3', name: 'Máy in HP LaserJet', code: 'TS-003', unit: 'Phòng HCNS', status: 'active', condition: 'Tốt', maintenanceDue: '15/03/2026' },
    { id: '4', name: 'Xe ô tô Mazda 6', code: 'TS-004', unit: 'Ban Giám đốc', status: 'active', condition: 'Tốt', maintenanceDue: '01/02/2026' },
    { id: '5', name: 'Máy lạnh Daikin', code: 'TS-005', unit: 'Kho hàng', status: 'broken', condition: 'Hỏng', maintenanceDue: '01/01/2026' },
];

export default function AssetsScreen() {
    const router = useRouter();
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all'); // all, active, maintenance

    const filtered = ASSETS.filter(item =>
        (filter === 'all' || item.status === filter) &&
        (item.name.toLowerCase().includes(search.toLowerCase()) || item.code.toLowerCase().includes(search.toLowerCase()))
    );

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active': return 'success';
            case 'maintenance': return 'warning';
            case 'broken': return 'error';
            default: return 'default';
        }
    };

    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'active': return 'Đang dùng';
            case 'maintenance': return 'Bảo trì';
            case 'broken': return 'Hỏng';
            default: return status;
        }
    };

    const getAssetIcon = (name: string) => {
        const lower = name.toLowerCase();
        if (lower.includes('laptop') || lower.includes('máy tính')) return 'laptop-outline';
        if (lower.includes('ôtô') || lower.includes('xe')) return 'car-sport-outline';
        if (lower.includes('in')) return 'print-outline';
        if (lower.includes('chiếu')) return 'videocam-outline';
        if (lower.includes('lạnh') || lower.includes('hòa')) return 'snow-outline';
        return 'cube-outline';
    };

    const STATS = [
        { label: 'Tổng tài sản', value: ASSETS.length, color: 'blue', icon: 'cube' },
        { label: 'Đang dùng', value: ASSETS.filter(a => a.status === 'active').length, color: 'green', icon: 'checkmark-circle' },
        { label: 'Đang bảo trì', value: ASSETS.filter(a => a.status === 'maintenance').length, color: 'orange', icon: 'construct' },
    ];

    return (
        <ScreenWrapper bg="bg-gray-50 dark:bg-black">
            <EnterpriseHeader
                title="Quản lý Tài sản"
                rightAction={
                    <TouchableOpacity
                        onPress={() => router.push('/assets/scan' as any)}
                        className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-full"
                    >
                        <Ionicons name="qr-code" size={20} color="#3B82F6" />
                    </TouchableOpacity>
                }
            />

            <View className="flex-1">
                <FlatList
                    data={filtered}
                    keyExtractor={item => item.id}
                    contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
                    ListHeaderComponent={
                        <View className="mb-2">
                            {/* Stats Grid */}
                            <View className="flex-row justify-between mb-4">
                                {STATS.map((stat, index) => (
                                    <View key={index} className="flex-1 bg-white dark:bg-zinc-900 p-3 rounded-2xl border border-gray-100 dark:border-zinc-800 mx-1 items-center shadow-sm">
                                        <View className={`w-8 h-8 rounded-full items-center justify-center mb-1 bg-${stat.color}-100 dark:bg-${stat.color}-900/30`}>
                                            <Ionicons name={stat.icon as any} size={16} color={stat.color === 'blue' ? '#3B82F6' : stat.color === 'green' ? '#10B981' : '#F59E0B'} />
                                        </View>
                                        <Text className="text-lg font-bold text-gray-900 dark:text-white">{stat.value}</Text>
                                        <Text className="text-[10px] text-gray-500 uppercase font-bold text-center">{stat.label}</Text>
                                    </View>
                                ))}
                            </View>

                            {/* Search & Segmented Filter */}
                            <View className="mb-6">
                                {/* Search Bar */}
                                <View className="flex-row items-center bg-gray-100 dark:bg-zinc-800 rounded-xl px-4 py-1 mb-4">
                                    <Ionicons name="search" size={20} color="#9CA3AF" />
                                    <Input
                                        placeholder="Tìm tài sản, mã số..."
                                        value={search}
                                        onChangeText={setSearch}
                                        className="flex-1 bg-transparent border-0 h-10 text-base"
                                        containerClassName="mb-0 flex-1 border-0"
                                    />
                                    {search.length > 0 && (
                                        <TouchableOpacity onPress={() => setSearch('')}>
                                            <Ionicons name="close-circle" size={18} color="#9CA3AF" />
                                        </TouchableOpacity>
                                    )}
                                </View>

                                {/* Segmented Control */}
                                <View className="flex-row bg-gray-100 dark:bg-zinc-800 p-1 rounded-xl">
                                    {['all', 'active', 'maintenance'].map(f => (
                                        <TouchableOpacity
                                            key={f}
                                            onPress={() => setFilter(f)}
                                            className={`flex-1 py-2 items-center rounded-lg ${filter === f ? 'bg-white dark:bg-zinc-600 shadow-sm' : ''}`}
                                        >
                                            <Text className={`text-xs font-bold ${filter === f ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>
                                                {f === 'all' ? 'Tất cả' : f === 'active' ? 'Đang dùng' : 'Bảo trì'}
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </View>

                            <Text className="text-lg font-bold text-gray-900 dark:text-white mt-4 mb-2">Danh sách tài sản</Text>
                        </View>
                    }
                    renderItem={({ item }) => (
                        <TouchableOpacity onPress={() => router.push(`/assets/${item.id}` as any)}>
                            <Card className="mb-3 p-4 flex-row items-start hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors">
                                {/* Icon */}
                                <View className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-zinc-800 items-center justify-center mr-4">
                                    <Ionicons name={getAssetIcon(item.name) as any} size={24} color="#4B5563" />
                                </View>

                                {/* Content */}
                                <View className="flex-1">
                                    <View className="flex-row justify-between items-start">
                                        <View className="flex-1 mr-2">
                                            <Text className="text-base font-bold text-gray-900 dark:text-white" numberOfLines={1}>{item.name}</Text>
                                            <Text className="text-xs text-blue-600 font-bold mt-0.5">{item.code}</Text>
                                        </View>
                                        <Badge label={getStatusLabel(item.status)} variant={getStatusColor(item.status) as any} />
                                    </View>

                                    <View className="mt-2 flex-row flex-wrap">
                                        <View className="flex-row items-center mr-4 mb-1">
                                            <Ionicons name="business-outline" size={12} color="#9CA3AF" />
                                            <Text className="text-xs text-gray-500 dark:text-gray-400 ml-1.5">{item.unit}</Text>
                                        </View>
                                        <View className="flex-row items-center mb-1">
                                            <Ionicons name="construct-outline" size={12} color="#9CA3AF" />
                                            <Text className="text-xs text-gray-500 dark:text-gray-400 ml-1.5">{item.condition}</Text>
                                        </View>
                                    </View>

                                    {item.status === 'maintenance' && (
                                        <View className="flex-row items-center mt-2 bg-orange-50 dark:bg-orange-900/10 px-2 py-1 rounded self-start">
                                            <Ionicons name="time-outline" size={12} color="#F59E0B" />
                                            <Text className="text-xs text-orange-600 dark:text-orange-400 ml-1.5 font-bold">Hạn: {item.maintenanceDue}</Text>
                                        </View>
                                    )}
                                </View>
                            </Card>
                        </TouchableOpacity>
                    )}
                />
            </View>
        </ScreenWrapper>
    );
}
