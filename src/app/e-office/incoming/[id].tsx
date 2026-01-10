import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Modal, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function IncomingDocDetailScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams();
    const [modalVisible, setModalVisible] = useState(false);
    const [actionType, setActionType] = useState(''); // forward, approve, comment

    const doc = {
        id,
        number: '123/UBND',
        title: 'V/v hướng dẫn triển khai kế hoạch năm 2026 cho toàn thể nhân viên và các đơn vị trực thuộc',
        sender: 'UBND Thành phố',
        date: '08/01/2026',
        status: 'pending',
        deadline: '15/01/2026',
        content: 'Kính gửi: Các Sở, Ban, Ngành...\n\nThực hiện kế hoạch năm 2026, UBND Thành phố yêu cầu các đơn vị...',
        attachments: [
            { name: 'Ke_hoach_2026.pdf', size: '2.5 MB' },
            { name: 'Phu_luc_huong_dan.docx', size: '500 KB' }
        ],
        history: [
            { date: '08/01/2026 08:30', action: 'Tiếp nhận', actor: 'Văn thư' },
            { date: '08/01/2026 09:00', action: 'Chuyển lãnh đạo', actor: 'Nguyễn Văn A' },
        ]
    };

    const handleAction = (type: string) => {
        setActionType(type);
        setModalVisible(true);
    };

    return (
        <ScreenWrapper bg="bg-gray-50 dark:bg-black">
            <EnterpriseHeader title="Chi tiết Văn bản" />

            <ScrollView contentContainerStyle={{ padding: 16 }}>
                <Text className="text-lg font-bold text-gray-900 dark:text-white leading-7 mb-3">{doc.title}</Text>

                <View className="flex-row space-x-2 mb-4">
                    <Badge label="Chờ xử lý" variant="warning" />
                    <View className="bg-red-100 px-2 py-1 rounded">
                        <Text className="text-xs text-red-600 font-bold">Hạn: {doc.deadline}</Text>
                    </View>
                </View>

                {/* Info Card */}
                <Card className="p-4 bg-blue-50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900 mb-4">
                    <View className="flex-row justify-between mb-2">
                        <Text className="text-gray-500">Số hiệu:</Text>
                        <Text className="font-bold text-gray-900 dark:text-white">{doc.number}</Text>
                    </View>
                    <View className="flex-row justify-between mb-2">
                        <Text className="text-gray-500">Nơi gửi:</Text>
                        <Text className="font-bold text-gray-900 dark:text-white">{doc.sender}</Text>
                    </View>
                    <View className="flex-row justify-between">
                        <Text className="text-gray-500">Ngày đến:</Text>
                        <Text className="font-bold text-gray-900 dark:text-white">{doc.date}</Text>
                    </View>
                </Card>

                {/* Attachments */}
                <View className="mb-6">
                    <Text className="text-sm font-bold text-gray-500 uppercase mb-2">Tệp đính kèm</Text>
                    {doc.attachments.map((file, i) => (
                        <TouchableOpacity key={i} className="flex-row items-center bg-white dark:bg-zinc-800 p-3 rounded-lg mb-2 border border-gray-100 dark:border-zinc-700">
                            <Ionicons name="document-attach" size={24} color="#F59E0B" />
                            <View className="ml-3 flex-1">
                                <Text className="text-sm font-medium text-gray-900 dark:text-white">{file.name}</Text>
                                <Text className="text-xs text-gray-500">{file.size}</Text>
                            </View>
                            <Ionicons name="cloud-download-outline" size={20} color="#3B82F6" />
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Content Summary */}
                <View className="mb-6">
                    <Text className="text-sm font-bold text-gray-500 uppercase mb-2">Trích yếu nội dung</Text>
                    <Card className="p-4 min-h-[100px]">
                        <Text className="text-gray-800 dark:text-gray-200 leading-6">{doc.content}</Text>
                    </Card>
                </View>

                {/* Processing History */}
                <View className="mb-24">
                    <Text className="text-sm font-bold text-gray-500 uppercase mb-2">Tiến trình xử lý</Text>
                    <Card className="p-0 overflow-hidden">
                        {doc.history.map((h, i) => (
                            <View key={i} className={`p-4 border-l-4 border-blue-500 ${i < doc.history.length - 1 ? 'border-b border-gray-100 dark:border-zinc-800' : ''}`}>
                                <Text className="font-medium text-gray-900 dark:text-white">{h.action}</Text>
                                <View className="flex-row justify-between mt-1">
                                    <Text className="text-xs text-gray-500">{h.actor}</Text>
                                    <Text className="text-xs text-gray-400">{h.date}</Text>
                                </View>
                            </View>
                        ))}
                    </Card>
                </View>
            </ScrollView>

            {/* Floating Action Bar */}
            <View className="absolute bottom-0 left-0 right-0 bg-white dark:bg-zinc-900 border-t border-gray-100 dark:border-zinc-800 p-4 safe-bottom">
                <View className="flex-row space-x-3">
                    <TouchableOpacity
                        onPress={() => handleAction('comment')}
                        className="flex-1 bg-gray-100 dark:bg-zinc-800 py-3 rounded-xl items-center"
                    >
                        <Text className="text-gray-900 dark:text-white font-bold">Bút phê</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => handleAction('forward')}
                        className="flex-1 bg-blue-600 py-3 rounded-xl items-center"
                    >
                        <Text className="text-white font-bold">Chuyển xử lý</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Action Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View className="flex-1 justify-end bg-black/50">
                    <View className="bg-white dark:bg-zinc-900 rounded-t-3xl p-6 h-[70%]">
                        <View className="flex-row justify-between items-center mb-6">
                            <Text className="text-xl font-bold text-gray-900 dark:text-white">
                                {actionType === 'forward' ? 'Chuyển xử lý' : 'Ý kiến chỉ đạo'}
                            </Text>
                            <TouchableOpacity onPress={() => setModalVisible(false)}>
                                <Ionicons name="close" size={24} color="gray" />
                            </TouchableOpacity>
                        </View>

                        {actionType === 'forward' && (
                            <View className="mb-4">
                                <Text className="mb-2 font-medium text-gray-700 dark:text-gray-300">Người nhận:</Text>
                                <View className="flex-row flex-wrap gap-2">
                                    <TouchableOpacity className="bg-blue-100 dark:bg-blue-900/30 px-3 py-2 rounded-lg flex-row items-center border border-blue-300">
                                        <Text className="text-blue-700 dark:text-blue-300 mr-2">Trưởng phòng IT</Text>
                                        <Ionicons name="close-circle" size={16} color="#3B82F6" />
                                    </TouchableOpacity>
                                    <TouchableOpacity className="bg-gray-100 dark:bg-zinc-800 px-3 py-2 rounded-lg border-dashed border border-gray-400">
                                        <Text className="text-gray-500">+ Thêm</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        )}

                        <Text className="mb-2 font-medium text-gray-700 dark:text-gray-300">Nội dung:</Text>
                        <TextInput
                            multiline
                            numberOfLines={6}
                            textAlignVertical="top"
                            placeholder="Nhập nội dung..."
                            className="bg-gray-50 dark:bg-zinc-800 p-4 rounded-xl border border-gray-200 dark:border-zinc-700 min-h-[150px] text-gray-900 dark:text-white"
                        />

                        <View className="flex-1" />
                        <TouchableOpacity
                            onPress={() => setModalVisible(false)}
                            className="bg-blue-600 py-4 rounded-xl items-center shadow-lg shadow-blue-500/30"
                        >
                            <Text className="text-white font-bold text-lg">Gửi ngay</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

        </ScreenWrapper>
    );
}
