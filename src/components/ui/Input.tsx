import React from 'react';
import { Text, TextInput, TextInputProps, View } from 'react-native';
import { twMerge } from 'tailwind-merge';

interface InputProps extends TextInputProps {
    label?: string;
    error?: string;
    containerClassName?: string;
}

export const Input = ({
    label,
    error,
    className,
    containerClassName,
    ...props
}: InputProps) => {
    return (
        <View className={twMerge('mb-4', containerClassName)}>
            {label && (
                <Text className="mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                    {label}
                </Text>
            )}
            <TextInput
                className={twMerge(
                    'w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base text-gray-900',
                    'focus:border-blue-500 focus:ring-1 focus:ring-blue-500',
                    'dark:bg-gray-900 dark:border-gray-700 dark:text-white',
                    error ? 'border-red-500 focus:border-red-500' : '',
                    className
                )}
                placeholderTextColor="#9ca3af"
                {...props}
            />
            {error && <Text className="mt-1 text-sm text-red-500">{error}</Text>}
        </View>
    );
};
