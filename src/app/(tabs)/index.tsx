import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { useAuthStore } from '@/features/auth/store/authStore';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { RefreshControl, ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // Simulate refresh
    setTimeout(() => setRefreshing(false), 2000);
  }, []);

  return (
    <ScreenWrapper bg="bg-gray-50 dark:bg-black">
      <ScrollView
        contentContainerStyle={{ paddingBottom: 100 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {/* Header */}
        <View className="px-6 py-4 flex-row justify-between items-center bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
          <View>
            <Text className="text-gray-400 text-sm font-medium">Good Morning,</Text>
            <Text className="text-xl font-bold text-gray-900 dark:text-white">{user?.name || 'User'}</Text>
          </View>
          <Avatar initials="JD" size="md" />
        </View>

        {/* Stats Section */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-6 pl-6">
          {[
            { label: 'Total Revenue', value: '$84,230', change: '+2.4%', color: 'blue' },
            { label: 'Active Users', value: '1,203', change: '+12%', color: 'green' },
            { label: 'Pending Orders', value: '56', change: '-4%', color: 'orange' },
          ].map((stat, index) => (
            <Card key={index} className="mr-4 w-40 p-5">
              <View className="flex-row items-center justify-between mb-4">
                <View className={`bg-${stat.color}-100 dark:bg-${stat.color}-900/50 p-2 rounded-full`}>
                  <Ionicons name="bar-chart" size={20} color={stat.color} style={{ opacity: 0.9 }} />
                </View>
                <Text className={`text-xs font-bold text-${stat.color}-600 dark:text-${stat.color}-400`}>{stat.change}</Text>
              </View>
              <Text className="text-gray-500 dark:text-gray-400 text-xs mb-1">{stat.label}</Text>
              <Text className="text-xl font-bold text-gray-900 dark:text-white">{stat.value}</Text>
            </Card>
          ))}
        </ScrollView>

        {/* Recent Activity */}
        <View className="px-6 mt-8">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-bold text-gray-900 dark:text-white">Recent Activity</Text>
            <Text className="text-blue-600 font-medium">See All</Text>
          </View>

          <View className="space-y-4">
            {[1, 2, 3, 4, 5].map((item) => (
              <Card key={item} variant="flat" className="flex-row items-center p-3 dark:bg-gray-800">
                <View className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/40 items-center justify-center mr-4">
                  <Ionicons name="document-text" size={24} color="#3B82F6" />
                </View>
                <View className="flex-1">
                  <Text className="text-base font-semibold text-gray-900 dark:text-white">Project Update #{item}</Text>
                  <Text className="text-gray-500 dark:text-gray-400 text-sm">Updated 2 hours ago by Sarah</Text>
                </View>
                <Badge label="Active" variant="success" />
              </Card>
            ))}
          </View>
        </View>

        {/* Enterprise Modules */}
        <View className="px-6 mt-8">
          <Text className="text-lg font-bold text-gray-900 dark:text-white mb-4">Enterprise Modules</Text>
          <View className="flex-row flex-wrap justify-between">
            <TouchableOpacity
              className="w-[48%] mb-4"
              onPress={() => router.push('/hrm')}
            >
              <Card className="items-center py-6 bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-900">
                <View className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-800 items-center justify-center mb-3">
                  <Ionicons name="people" size={28} color="#3B82F6" />
                </View>
                <Text className="font-bold text-gray-900 dark:text-white">HRM</Text>
                <Text className="text-xs text-gray-500 dark:text-gray-400 mt-1">Human Resources</Text>
              </Card>
            </TouchableOpacity>

            <TouchableOpacity
              className="w-[48%] mb-4"
              onPress={() => router.push('/assets')}
            >
              <Card className="items-center py-6 bg-green-50 dark:bg-green-900/20 border-green-100 dark:border-green-900">
                <View className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-800 items-center justify-center mb-3">
                  <Ionicons name="cube" size={28} color="#10B981" />
                </View>
                <Text className="font-bold text-gray-900 dark:text-white">Assets</Text>
                <Text className="text-xs text-gray-500 dark:text-gray-400 mt-1">Tools & Equipment</Text>
              </Card>
            </TouchableOpacity>

            <TouchableOpacity
              className="w-full mb-4"
              onPress={() => router.push('/e-office')}
            >
              <Card className="flex-row items-center p-4 bg-purple-50 dark:bg-purple-900/20 border-purple-100 dark:border-purple-900">
                <View className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-800 items-center justify-center mr-4">
                  <Ionicons name="document-text" size={28} color="#8B5CF6" />
                </View>
                <View>
                  <Text className="font-bold text-gray-900 dark:text-white">E-Office</Text>
                  <Text className="text-xs text-gray-500 dark:text-gray-400">Digital Workspace</Text>
                </View>
                <View className="flex-1 items-end">
                  <Ionicons name="chevron-forward" size={24} color="#8B5CF6" />
                </View>
              </Card>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Actions (Legacy/Personal) */}
        <View className="px-6 mt-2">
          <Text className="text-lg font-bold text-gray-900 dark:text-white mb-4">Quick Actions</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {['Create Report', 'Add User', 'Settings'].map((action, i) => (
              <Card key={i} className="mr-3 w-32 items-center py-4">
                <Ionicons name="add-circle-outline" size={24} className="text-gray-600 dark:text-gray-400" />
                <Text className="mt-2 text-xs font-medium text-gray-700 dark:text-gray-300 text-center">{action}</Text>
              </Card>
            ))}
          </ScrollView>
        </View>

      </ScrollView>
    </ScreenWrapper>
  );
}
