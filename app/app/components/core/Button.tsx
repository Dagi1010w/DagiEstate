import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, View} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';




interface ButtonProps {
    title?: string;
    className?: string;
    disabled?: boolean;
    loading?: boolean;
    variant?: 'primary' | 'secondary'| 'danger' | 'ghost';
    onPress?: () => void;
    children?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
    title,
    className = "",
    onPress,
    disabled = false,
    loading = false,
    variant = 'primary',
    children
}) => {
    const getVariantStyles = () => {
        switch (variant) {
            case 'primary':
                return {
                    gradient: ['#059669', '#047857'],
                    text: 'text-white',
                };
            case 'secondary':
                return {
                    gradient: ['#485563', '#374151'],
                    text: 'text-white',
                };
            case 'danger':
                return {
                    gradient: ['#EF4444', '#DC2626'],
                    text: 'text-white',
                };
            case 'ghost':
                return {
                    gradient: ['transparent', 'transparent'],
                    text: 'text-gray-200',
                };
            default:
                return {
                    gradient: ['#059669', '#047857'] as [string, string],
                    text: 'text-white',
                };
        }
    }

    const { gradient, text } = getVariantStyles();

    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={disabled || loading}
            className={`rounded-2x1 overflow-hidden ${disabled ? 'opacity-50':''} ${className}`}
            style={{ elevation: 3 }}>
            <LinearGradient
                colors={(disabled ? ['#9CA3AF', '#687280'] : gradient) as [string, string]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className="px-4 py-3.5">
                <View className="flex-row justify-center items-center">
                    {loading && (
                        <ActivityIndicator size="small" color="#FFFFFF" className="mr-2" />
                    )}
                    {children ? (
                        children
                    ) : (
                        <Text
                        className={`text-center font-semibold ${text}`}>
                            {title}
                        </Text>
                    )}

                </View>

            </LinearGradient>

        </TouchableOpacity>
    );
}

export default Button;