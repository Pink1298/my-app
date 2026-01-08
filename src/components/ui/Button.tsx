import React from 'react';
import { ActivityIndicator, Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { twMerge } from 'tailwind-merge';

interface ButtonProps extends TouchableOpacityProps {
    title: string;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
}

export const Button = ({
    title,
    variant = 'primary',
    size = 'md',
    isLoading = false,
    className,
    disabled,
    ...props
}: ButtonProps) => {
    const baseStyles = 'items-center justify-center rounded-xl flex-row';

    const variants = {
        primary: 'bg-blue-600 active:bg-blue-700',
        secondary: 'bg-gray-200 active:bg-gray-300',
        outline: 'border-2 border-blue-600 bg-transparent active:bg-blue-50',
        ghost: 'bg-transparent active:bg-gray-100',
    };

    const textVariants = {
        primary: 'text-white font-semibold',
        secondary: 'text-gray-900 font-semibold',
        outline: 'text-blue-600 font-semibold',
        ghost: 'text-blue-600 font-semibold',
    };

    const sizes = {
        sm: 'px-4 py-2',
        md: 'px-6 py-3',
        lg: 'px-8 py-4',
    };

    const textSizes = {
        sm: 'text-sm',
        md: 'text-base',
        lg: 'text-lg',
    };

    return (
        <TouchableOpacity
            className={twMerge(
                baseStyles,
                variants[variant],
                sizes[size],
                disabled || isLoading ? 'opacity-50' : '',
                className
            )}
            disabled={disabled || isLoading}
            activeOpacity={0.7}
            {...props}
        >
            {isLoading ? (
                <ActivityIndicator color={variant === 'primary' ? 'white' : 'black'} className="mr-2" />
            ) : null}
            <Text className={twMerge(textVariants[variant], textSizes[size])}>{title}</Text>
        </TouchableOpacity>
    );
};
