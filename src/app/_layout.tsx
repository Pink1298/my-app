import { useAuthStore } from '@/features/auth/store/authStore';
import { useAppStore } from '@/store/useAppStore';
import { Ionicons } from '@expo/vector-icons';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack, useRootNavigationState, useRouter, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Appearance, useColorScheme } from 'react-native';
import 'react-native-reanimated';
import "../global.css";

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const { isAuthenticated, isLoading: isAuthLoading, checkAuth } = useAuthStore();
  const { isFirstLaunch, theme } = useAppStore();
  const segments = useSegments();
  const router = useRouter();
  const navigationState = useRootNavigationState();

  const [loaded] = useFonts({
    ...Ionicons.font,
  });

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (theme === 'system') {
      Appearance.setColorScheme(null);
    } else {
      Appearance.setColorScheme(theme);
    }
  }, [theme]);

  useEffect(() => {
    if (loaded && !isAuthLoading) {
      SplashScreen.hideAsync();
    }
  }, [loaded, isAuthLoading]);

  // Auth Guard
  useEffect(() => {
    if (isAuthLoading || !loaded || !navigationState?.key) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inTabsGroup = segments[0] === '(tabs)';
    const inOnboarding = segments[0] === 'onboarding';

    if (isAuthenticated) {
      // If user is signed in and is currently in auth group or onboarding, redirect to home
      // segments is an array of strings. We just check if we are in the auth group or onboarding.
      if (inAuthGroup || inOnboarding || segments.length === 0) {
        router.replace('/(tabs)');
      }
    } else {
      // If user is not signed in
      if (isFirstLaunch) {
        if (!inOnboarding) {
          router.replace('/onboarding');
        }
      } else if (!inAuthGroup) {
        // Redirect to login if not in auth group and not onboarding
        router.replace('/(auth)/login');
      }
    }
  }, [isAuthenticated, isFirstLaunch, segments, loaded, isAuthLoading, navigationState?.key]);

  if (!loaded || isAuthLoading) {
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)/login" options={{ headerShown: false, animation: 'fade' }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false, animation: 'fade' }} />
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="hrm" options={{ headerShown: false, animation: 'slide_from_right' }} />
        <Stack.Screen name="assets" options={{ headerShown: false, animation: 'slide_from_right' }} />
        <Stack.Screen name="e-office" options={{ headerShown: false, animation: 'slide_from_right' }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
