import Button from "@/app/components/core/Button";
import Input from "@/app/components/core/Input";
import { Link } from "expo-router";
import axiosInstance from "@/config/axiosConfig";
import axios from 'axios';
import { useTheme } from "@/context/ThemeContext";
import React, { useState } from "react";
import { View, Text, Alert, Image, ActivityIndicator } from "react-native";

const Signup = () => {
  const { currentTheme } = useTheme();
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (key: string, value: string) => {
    setData({ ...data, [key]: value });
  }

  const handleSignup = async () => {
    setLoading(true);
    setErrors({
      name: "",
      email: "",
      password: "",
      password_confirmation: "",
    });
    try {
      const response = await axiosInstance.post('/api/signup', data);

      resetForm();
      setSuccessMessage("Signup successful! Please check your email to verify your account.");
      // Optionally, navigate to sign-in or show a success screen
    }catch (error) {
      if (axios.isAxiosError(error)) {
        const responseData = error.response?.data;
        if (responseData?.errors) {
          setErrors(responseData.errors);
        } else if (responseData?.message) {
          Alert.alert("Error", responseData.message);
        } else {
          Alert.alert("Error", "An unexpected error occurred");
        }
      } else {
        console.error("Error:", error);
        Alert.alert("Error", "Unable to connect to the server");
      }

    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setData({
      name: "",
      email: "",
      password: "",
      password_confirmation: "",
    })
  }

  return (
    <View className={`flex-1 justify-center items-center p-5 ${currentTheme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <View className="items-center mb-8">
        <Image source={require('../assets/images/landing.png')}
        className="w-32 h-32"
        resizeMode="contain"/>
        <Text className={`text-2x1 font-bold mt-4 ${currentTheme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          Imaginary
        </Text>
      </View>

      <Text className={`text-3x1 font-bold mb-5 ${currentTheme === 'dark' ? 'text-white' : 'text-gray-900'}`}
      >Signup</Text>

      {!!successMessage && <Text className="bg-emerald-600 text-white rounded-lg py-3 px-4 mb-4">{successMessage}</Text>}

      <Input placeholder="Name"
      value={data.name}
      onChangeText={(value) => handleChange("name", value)}
      error={errors.name}/>

      <Input placeholder="Email"
      value={data.email}
      onChangeText={(value) => handleChange("email", value)}
      keyboardType="email-address"
      error={errors.email}/>

      <Input placeholder="Password"
      value={data.password}
      onChangeText={(value) => handleChange("password", value)}
      secureTextEntry
      error={errors.password}/>

      <Input placeholder="Confirm Password"
      value={data.password_confirmation}
      onChangeText={(value) => handleChange("password_confirmation", value)}
      secureTextEntry
      error={errors.password_confirmation}/>
      <Button 
      className="w-full bg-primary mb-4"
      onPress={handleSignup}
      disabled={loading}
      loading={loading}>
        <View className="flex-row items-center justify-center">
          
          <Text className="text-white text-center">Signup</Text>
        </View>
      </Button>

      <Text className={`text-lg ${currentTheme === 'dark' ? 'text-gray-400' : 'text-gray-600'} mt-5`}>
        Already have an account?{' '}
        <Link href="/sign-in">
        <Text className="text-primary">Sign in</Text>
        </Link>
      </Text>
    </View>
  );
}

export default Signup;