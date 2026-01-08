import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { useAuthStore } from '@/features/auth/store/authStore';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { RefreshControl, ScrollView, Text, View } from 'react-native';

export default function HomeScreen() {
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

        {/* Quick Actions */}
        <View className="px-6 mt-8">
          <Text className="text-lg font-bold text-gray-900 dark:text-white mb-4">Quick Actions</Text>
          <View className="flex-row flex-wrap justify-between">
            {['Create Report', 'Add User', 'Settings', 'Export Data'].map((action, i) => (
              <Card key={i} className="w-[48%] mb-4 items-center py-6 active:scale-95 duration-200">
                <Ionicons name="add-circle-outline" size={32} className="text-gray-600 dark:text-gray-400" />
                <Text className="mt-2 font-medium text-gray-700 dark:text-gray-300">{action}</Text>
              </Card>
            ))}
          </View>
        </View>

      </ScrollView>
    </ScreenWrapper>
  );
}
