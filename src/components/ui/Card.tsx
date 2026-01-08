import React from 'react';
import { View, ViewProps } from 'react-native';
import { twMerge } from 'tailwind-merge';

interface CardProps extends ViewProps {
    variant?: 'elevated' | 'outlined' | 'flat' | 'glass';
}

export const Card = ({
    children,
    className,
    variant = 'elevated',
    ...props
}: CardProps) => {
    const variants = {
        elevated: 'bg-white dark:bg-gray-800 shadow-sm border-transparent',
        outlined: 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700',
        flat: 'bg-gray-50 dark:bg-gray-800/50 border-transparent',
        glass: 'bg-white/70 dark:bg-black/50 border border-white/20',
    };

    return (
        <View
            className={twMerge(
                'rounded-2xl p-4',
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
        </View>
    );
};
