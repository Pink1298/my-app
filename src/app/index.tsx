import { useAuthStore } from '@/features/auth/store/authStore';
import { useAppStore } from '@/store/useAppStore';
import { Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';

export default function Index() {
    const { isAuthenticated, isLoading, checkAuth } = useAuthStore();
    const { isFirstLaunch } = useAppStore();

    // Auth check is handled in _layout.tsx
    // useEffect(() => {
    //     checkAuth();
    // }, []);

    if (isLoading) {
        return (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    if (isFirstLaunch && !isAuthenticated) {
        return <Redirect href={"/onboarding" as any} />;
    }

    if (!isAuthenticated) {
        return <Redirect href="/(auth)/login" />;
    }

    return <Redirect href="/(tabs)" />;
}
