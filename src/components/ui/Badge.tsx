import React from 'react';
import { Text, View, ViewProps } from 'react-native';
import { twMerge } from 'tailwind-merge';

interface BadgeProps extends ViewProps {
    label: string;
    variant?: 'success' | 'warning' | 'error' | 'info' | 'neutral';
}

export const Badge = ({
    label,
    variant = 'neutral',
    className,
    ...props
}: BadgeProps) => {
    const variants = {
        success: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
        warning: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
        error: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
        info: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
        neutral: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300',
    };

    // We need to split bg and text classes for View and Text respectively
    // This is a simple approximation. In a real design system, we might separate them cleaner.
    const variantStyle = variants[variant];

    return (
        <View
            className={twMerge(
                'self-start rounded-full px-2.5 py-0.5',
                variantStyle.split(' ').filter(c => c.startsWith('bg-')).join(' '),
                className
            )}
            {...props}
        >
            <Text className={twMerge(
                'text-xs font-medium',
                variantStyle.split(' ').filter(c => c.startsWith('text-')).join(' ')
            )}>
                {label}
            </Text>
        </View>
    );
};
