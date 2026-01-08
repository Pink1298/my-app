import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { ScreenWrapper } from '@/components/ui/ScreenWrapper';
import { useAuthStore } from '@/features/auth/store/authStore';
import { useAppStore } from '@/store/useAppStore';
import * as LocalAuthentication from 'expo-local-authentication';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';

export default function LoginScreen() {
    const router = useRouter();
    const login = useAuthStore((s) => s.login);
    const isLoading = useAuthStore((s) => s.isLoading);
    const { biometricsEnabled } = useAppStore();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    useEffect(() => {
        if (biometricsEnabled) {
            handleBiometricLogin();
        }
    }, [biometricsEnabled]);

    const handleBiometricLogin = async () => {
        try {
            const hasHardware = await LocalAuthentication.hasHardwareAsync();
            const isEnrolled = await LocalAuthentication.isEnrolledAsync();

            if (hasHardware && isEnrolled) {
                const result = await LocalAuthentication.authenticateAsync({
                    promptMessage: 'Login with Biometrics',
                    fallbackLabel: 'Use Password',
                });

                if (result.success) {
                    await handleLogin();
                }
            }
        } catch (error) {
            console.log('Biometric error:', error);
        }
    };

    const handleLogin = async () => {
        // Mock login logic
        await login('mock-token-123', { id: '1', email: email || 'demo@user.com', name: 'Demo User' });
        router.replace('/(tabs)');
    };

    return (
        <ScreenWrapper className="bg-gray-50 dark:bg-black" unsafe>
            <StatusBar style="dark" />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                className="flex-1"
            >
                <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                    <View className="flex-1 justify-center px-6 py-12">

                        {/* Header Section */}
                        <View className="items-center mb-10">
                            <View className="h-20 w-20 rounded-2xl bg-blue-600 items-center justify-center mb-6 shadow-xl shadow-blue-500/30">
                                <Text className="text-4xl font-bold text-white">A</Text>
                            </View>
                            <Text className="text-4xl font-bold text-gray-900 dark:text-white tracking-tight">
                                Welcome Back
                            </Text>
                            <Text className="mt-3 text-base text-gray-500 dark:text-gray-400 text-center max-w-[280px]">
                                Enter your credentials to access your workspace.
                            </Text>
                        </View>

                        {/* Form Section */}
                        <Card variant="elevated" className="p-6 md:p-8">
                            <View className="space-y-5">
                                <Input
                                    label="Email Address"
                                    placeholder="name@company.com"
                                    value={email}
                                    onChangeText={setEmail}
                                    autoCapitalize="none"
                                    keyboardType="email-address"
                                />

                                <View>
                                    <Input
                                        label="Password"
                                        placeholder="••••••••"
                                        value={password}
                                        onChangeText={setPassword}
                                        secureTextEntry
                                    />
                                    <Text className="self-end mt-2 text-sm text-blue-600 font-medium">
                                        Forgot Password?
                                    </Text>
                                </View>

                                <Button
                                    title="Sign In"
                                    onPress={handleLogin}
                                    isLoading={isLoading}
                                    size="lg"
                                    className="mt-2 shadow-lg shadow-blue-500/20"
                                />
                            </View>
                        </Card>

                        {/* Footer */}
                        <View className="mt-8 flex-row justify-center space-x-1">
                            <Text className="text-gray-500">Don't have an account?</Text>
                            <Text className="text-blue-600 font-semibold">Create account</Text>
                        </View>

                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </ScreenWrapper>
    );
}
