import { Button } from '@/components/ui/Button';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { useAppStore } from '@/store/useAppStore';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { Animated, Dimensions, FlatList, Text, View } from 'react-native';

const { width } = Dimensions.get('window');

const SLIDES = [
    {
        id: '1',
        title: 'Manage Your Tasks',
        description: 'Organize your daily activities with our intuitive task manager.',
        icon: 'checkmark-circle-outline',
        color: '#3B82F6',
    },
    {
        id: '2',
        title: 'Track Progress',
        description: 'Visualize your achievements and improved productivity over time.',
        icon: 'stats-chart-outline',
        color: '#8B5CF6',
    },
    {
        id: '3',
        title: 'Stay Connected',
        description: 'Collaborate with your team seamlessly within the platform.',
        icon: 'people-outline',
        color: '#10B981',
    },
];

export default function OnboardingScreen() {
    const router = useRouter();
    const [currentIndex, setCurrentIndex] = useState(0);
    const scrollX = useRef(new Animated.Value(0)).current;
    const slidesRef = useRef<FlatList>(null);

    const viewableItemsChanged = useRef(({ viewableItems }: any) => {
        if (viewableItems && viewableItems.length > 0) {
            setCurrentIndex(viewableItems[0].index);
        }
    }).current;

    const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

    const scrollTo = () => {
        if (currentIndex < SLIDES.length - 1) {
            slidesRef.current?.scrollToIndex({ index: currentIndex + 1 });
        } else {
            // Finish onboarding
            const { setFirstLaunch } = useAppStore.getState();
            setFirstLaunch(false);
            router.replace('/(auth)/login');
        }
    };

    return (
        <ScreenWrapper className="bg-white dark:bg-black" unsafe>
            <View className="flex-1">
                <FlatList
                    data={SLIDES}
                    renderItem={({ item }) => (
                        <View style={{ width }} className="items-center justify-center px-8">
                            <View
                                className="w-64 h-64 rounded-full items-center justify-center mb-12 opacity-80"
                                style={{ backgroundColor: item.color + '20' }}
                            >
                                <Ionicons name={item.icon as any} size={100} color={item.color} />
                            </View>
                            <Text className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-4">
                                {item.title}
                            </Text>
                            <Text className="text-lg text-center text-gray-500 dark:text-gray-400 leading-6">
                                {item.description}
                            </Text>
                        </View>
                    )}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    pagingEnabled
                    bounces={false}
                    keyExtractor={(item) => item.id}
                    onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
                        useNativeDriver: false,
                    })}
                    onViewableItemsChanged={viewableItemsChanged}
                    viewabilityConfig={viewConfig}
                    ref={slidesRef}
                />

                {/* Paginator */}
                <View className="flex-row justify-center h-16">
                    {SLIDES.map((_, i) => {
                        const inputRange = [(i - 1) * width, i * width, (i + 1) * width];
                        const dotWidth = scrollX.interpolate({
                            inputRange,
                            outputRange: [10, 25, 10],
                            extrapolate: 'clamp',
                        });
                        const opacity = scrollX.interpolate({
                            inputRange,
                            outputRange: [0.3, 1, 0.3],
                            extrapolate: 'clamp',
                        });

                        return (
                            <Animated.View
                                key={i}
                                style={{ width: dotWidth, opacity }}
                                className="h-2.5 rounded-full bg-blue-600 mx-1"
                            />
                        );
                    })}
                </View>

                {/* Footer */}
                <View className="px-8 pb-12 pt-4">
                    <Button
                        title={currentIndex === SLIDES.length - 1 ? "Get Started" : "Next"}
                        onPress={scrollTo}
                        className="w-full shadow-lg shadow-blue-500/30"
                        size="lg"
                    />
                </View>
            </View>
        </ScreenWrapper>
    );
}
