import { View, Text, Alert, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useEffect, useState } from 'react';
import axiosInstance from '@/config/axiosConfig';
import axios from 'axios';
import { useTheme } from '@/context/ThemeContext';
import Button from './components/core/Button';

const VerifyEmail = () => {
  const { currentTheme } = useTheme();
  const { id, hash } = useLocalSearchParams();
  const [loading, setLoading] = useState(true);
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id && hash) {
      verifyEmail();
    }
  }, [id, hash]);

  const verifyEmail = async () => {
    try {
      // Use the auth route for verification, expecting JSON response
      const response = await axios.get(`http://192.168.8.119:8000/verify-email/${id}/${hash}`);
      if (response.status === 200 && response.data.message === 'Email verified successfully') {
        setVerified(true);
      } else {
        setError('Verification failed');
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setError(error.response?.data?.message || 'Verification failed');
      } else {
        setError('An unexpected error occurred');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleContinueToSignIn = () => {
    router.replace('/sign-in');
  };

  if (loading) {
    return (
      <View className={`flex-1 justify-center items-center p-5 ${currentTheme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <ActivityIndicator size="large" color={currentTheme === 'dark' ? '#ffffff' : '#000000'} />
        <Text className={`mt-4 ${currentTheme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          Verifying your email...
        </Text>
      </View>
    );
  }

  return (
    <View className={`flex-1 justify-center items-center p-5 ${currentTheme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <View className="items-center mb-8">
        <Text className={`text-3xl font-bold mb-5 ${currentTheme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          Email Verification
        </Text>
      </View>

      {verified ? (
        <View className="items-center">
          <Text className={`text-xl font-semibold mb-4 ${currentTheme === 'dark' ? 'text-green-400' : 'text-green-600'}`}>
            Email Verified Successfully!
          </Text>
          <Text className={`text-center mb-6 ${currentTheme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
            Your email has been verified. You can now sign in to your account.
          </Text>
          <Button
            className="w-full bg-primary"
            onPress={handleContinueToSignIn}
          >
            <View className="flex-row items-center justify-center">
              <Text className="text-white text-center">Continue to Sign In</Text>
            </View>
          </Button>
        </View>
      ) : (
        <View className="items-center">
          <Text className={`text-xl font-semibold mb-4 ${currentTheme === 'dark' ? 'text-red-400' : 'text-red-600'}`}>
            Verification Failed
          </Text>
          <Text className={`text-center mb-6 ${currentTheme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
            {error}
          </Text>
          <Button
            className="w-full bg-primary"
            onPress={handleContinueToSignIn}
          >
            <View className="flex-row items-center justify-center">
              <Text className="text-white text-center">Back to Sign In</Text>
            </View>
          </Button>
        </View>
      )}
    </View>
  );
};

export default VerifyEmail;
