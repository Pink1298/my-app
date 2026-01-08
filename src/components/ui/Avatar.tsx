import React from 'react';
import { Image, Text, View } from 'react-native';
import { twMerge } from 'tailwind-merge';

interface AvatarProps {
    uri?: string;
    initials?: string;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    className?: string;
}

export const Avatar = ({
    uri,
    initials,
    size = 'md',
    className,
}: AvatarProps) => {
    const sizes = {
        sm: 'h-8 w-8',
        md: 'h-12 w-12',
        lg: 'h-16 w-16',
        xl: 'h-24 w-24',
    };

    const textSizes = {
        sm: 'text-xs',
        md: 'text-base',
        lg: 'text-xl',
        xl: 'text-3xl',
    };

    return (
        <View
            className={twMerge(
                'overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700 items-center justify-center border-2 border-white dark:border-gray-800',
                sizes[size],
                className
            )}
        >
            {uri ? (
                <Image
                    source={{ uri }}
                    className="h-full w-full"
                    resizeMode="cover"
                />
            ) : (
                <Text className={twMerge('font-bold text-gray-500 dark:text-gray-300', textSizes[size])}>
                    {initials || '?'}
                </Text>
            )}
        </View>
    );
};
