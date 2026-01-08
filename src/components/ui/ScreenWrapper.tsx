import React from 'react';
import { StatusBar, View, ViewProps, useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { twMerge } from 'tailwind-merge';

interface ScreenWrapperProps extends ViewProps {
    children: React.ReactNode;
    bg?: string;
    unsafe?: boolean;
}

export const ScreenWrapper = ({
    children,
    className,
    bg = 'bg-white dark:bg-gray-900',
    unsafe = false,
    ...props
}: ScreenWrapperProps) => {
    const insets = useSafeAreaInsets();

    const paddingTop = unsafe ? 0 : insets.top;
    const paddingBottom = unsafe ? 0 : insets.bottom;

    const colorScheme = useColorScheme();

    return (
        <View
            style={{
                flex: 1,
                paddingTop,
                paddingBottom
            }}
            className={twMerge('flex-1', bg, className)}
            {...props}
        >
            <StatusBar
                barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'}
                backgroundColor={colorScheme === 'dark' ? '#000' : 'transparent'}
            />
            {children}
        </View>
    );
};
