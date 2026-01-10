import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Text, View } from 'react-native';

export default function DocumentSearchScreen() {
    const router = useRouter();
    const [params, setParams] = useState({ keyword: '', number: '', dateFrom: '', dateTo: '' });

    return (
        <ScreenWrapper bg="bg-gray-50 dark:bg-black">
            <EnterpriseHeader title="Tìm kiếm Văn bản" />

            <View className="p-6">
                <View className="mb-4">
                    <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Từ khóa</Text>
                    <Input
                        placeholder="Trích yếu, nội dung..."
                        value={params.keyword}
                        onChangeText={t => setParams({ ...params, keyword: t })}
                    />
                </View>

                <View className="mb-4">
                    <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Số/Ký hiệu</Text>
                    <Input
                        placeholder="VD: 123/UBND..."
                        value={params.number}
                        onChangeText={t => setParams({ ...params, number: t })}
                    />
                </View>

                <View className="flex-row space-x-4 mb-8">
                    <View className="flex-1">
                        <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Từ ngày</Text>
                        <Input placeholder="dd/mm/yyyy" />
                    </View>
                    <View className="flex-1">
                        <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Đến ngày</Text>
                        <Input placeholder="dd/mm/yyyy" />
                    </View>
                </View>

                <Button title="Tìm kiếm" onPress={() => router.back()} />
            </View>
        </ScreenWrapper>
    );
}
