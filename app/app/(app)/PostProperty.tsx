import { View, Text, TouchableOpacity, ScrollView, TextInput, Alert, ActivityIndicator } from 'react-native'
import React, { useState } from 'react'
import Header from '../components/app/Header';
import { Feather } from '@expo/vector-icons';
import Step1 from '../components/app/PostProperty/Step1';
import Step2 from '../components/app/PostProperty/Step2';
import Step3 from '../components/app/PostProperty/Step3';
import Step4 from '../components/app/PostProperty/Step4';
import { useRouter } from 'expo-router';
import axios from '../../config/axiosConfig';



interface FormData {
  title: string;
  type: string;
  price: string;
  location: string;
  bedrooms: string;
  bathrooms: string;
  area: string;
  description: string;
  features: string[];
  images: any[];
  fullName: string;
  email: string;
  phone: string;
}

const PostProperty = () => {
   const [searchOpen, setSearchOpen] = useState(false);
   const [currentStep, setCurrentStep] = useState(1);
   const [formData, setFormData] = useState<FormData>({
     title: '',
     type: '',
     price: '',
     location: '',
     bedrooms: '',
     bathrooms: '',
     area: '',
     description: '',
     features: [],
     images: [],
     fullName: '',
     email: '',
     phone: '',
   });
   const router = useRouter();

  return (
    <ScrollView className="bg-gray-100 min-h-screen">
    <View>
        <Header onSearchClick={() => setSearchOpen(!searchOpen)} />

      {/* Hero Section */}
      <View className="bg-emerald-700 py-8 sm:py-16 px-4">
        <Text className="text-2xl sm:text-4xl md:text-5xl font-bold text-white text-center" style={{ fontFamily: 'DancingScript' }}>
          Post Your Property
        </Text>
        <Text className="mt-4 text-base sm:text-lg md:text-lg text-emerald-100 text-center max-w-3xl mx-auto">
          List your property with Social Estate and reach thousands of potential buyers.
        </Text>
      </View>

      {/* Progress Stepper */}
      <View className="py-6 sm:py-8 px-4 bg-white">
        <View className="flex-col sm:flex-row items-center justify-between max-w-4xl mx-auto">
          {/* Step 1: Property Details */}
          <View className="flex-row sm:flex-col items-center mb-4 sm:mb-0">
            <View className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full items-center justify-center ${currentStep >= 1 ? 'bg-emerald-600' : 'bg-gray-200'}`}>
              <Feather name="home" size={20} color={currentStep >= 1 ? "#fff" : "#9CA3AF"} />
            </View>
            <View className="ml-3 sm:ml-0 sm:mt-3">
              <Text className={`text-lg sm:text-xl font-medium ${currentStep >= 1 ? 'text-emerald-600' : 'text-gray-500'}`}>Step 1</Text>
              <Text className="text-xs text-black">Property Details</Text>
            </View>
          </View>

          {/* Connector Line */}
          <View className={`w-0.5 h-8 sm:h-0.5 sm:w-auto sm:flex-1 my-2 sm:my-0 sm:mx-2 ${currentStep > 1 ? 'bg-emerald-600' : 'bg-gray-300'}`}></View>

          {/* Step 2: Features & Images */}
          <View className="flex-row sm:flex-col items-center mb-4 sm:mb-0">
            <View className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full items-center justify-center ${currentStep >= 2 ? 'bg-emerald-600' : 'bg-gray-200'}`}>
              <Feather name="image" size={20} color={currentStep >= 2 ? "#fff" : "#9CA3AF"} />
            </View>
            <View className="ml-3 sm:ml-0 sm:mt-3">
              <Text className={`text-lg sm:text-xl font-medium ${currentStep >= 2 ? 'text-emerald-600' : 'text-gray-500'}`}>Step 2</Text>
              <Text className="text-xs text-black">Features & Images</Text>
            </View>
          </View>

          {/* Connector Line */}
          <View className={`w-0.5 h-8 sm:h-0.5 sm:w-auto sm:flex-1 my-2 sm:my-0 sm:mx-2 ${currentStep > 2 ? 'bg-emerald-600' : 'bg-gray-300'}`}></View>

          {/* Step 3: Contact Information */}
          <View className="flex-row sm:flex-col items-center mb-4 sm:mb-0">
            <View className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full items-center justify-center ${currentStep >= 3 ? 'bg-emerald-600' : 'bg-gray-200'}`}>
              <Feather name="user" size={20} color={currentStep >= 3 ? "#fff" : "#9CA3AF"} />
            </View>
            <View className="ml-3 sm:ml-0 sm:mt-3">
              <Text className={`text-lg sm:text-xl font-medium ${currentStep >= 3 ? 'text-emerald-600' : 'text-gray-500'}`}>Step 3</Text>
              <Text className="text-xs text-black">Contact Information</Text>
            </View>
          </View>

          {/* Connector Line */}
          <View className={`w-0.5 h-8 sm:h-0.5 sm:w-auto sm:flex-1 my-2 sm:my-0 sm:mx-2 ${currentStep > 3 ? 'bg-emerald-600' : 'bg-gray-300'}`}></View>

          {/* Step 4: Review & Submit */}
          <View className="flex-row sm:flex-col items-center">
            <View className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full items-center justify-center ${currentStep >= 4 ? 'bg-emerald-600' : 'bg-gray-200'}`}>
              <Feather name="check" size={20} color={currentStep >= 4 ? "#fff" : "#9CA3AF"} />
            </View>
            <View className="ml-3 sm:ml-0 sm:mt-3">
              <Text className={`text-lg sm:text-xl font-medium ${currentStep >= 4 ? 'text-emerald-600' : 'text-gray-500'}`}>Step 4</Text>
              <Text className="text-xs text-black">Review & Submit</Text>
            </View>
          </View>
        </View>
      </View>

      {currentStep === 1 && <Step1 formData={formData} setFormData={setFormData} onNext={() => setCurrentStep(2)} />}
      {currentStep === 2 && <Step2 formData={formData} setFormData={setFormData} onNext={() => setCurrentStep(3)} onBack={() => setCurrentStep(1)} />}
      {currentStep === 3 && <Step3 formData={formData} setFormData={setFormData} onNext={() => setCurrentStep(4)} onBack={() => setCurrentStep(2)} />}
      {currentStep === 4 && <Step4 formData={formData} onSubmit={() => handleSubmit()} onBack={() => setCurrentStep(3)} />}

    </View>
    </ScrollView>
  )

  async function handleSubmit() {
    try {
      const submitData = {
        ...formData,
        price: parseFloat(formData.price),
        area: parseInt(formData.area),
        bedrooms: formData.type !== 'Land' ? parseInt(formData.bedrooms) : null,
        bathrooms: formData.type !== 'Land' ? parseInt(formData.bathrooms) : null,
        features: formData.features,
        images: formData.images,
      };

      const response = await axios.post('/properties', submitData);

      Alert.alert(
        'Success',
        'Property posted successfully!',
        [
          {
            text: 'OK',
            onPress: () => router.push('/(app)/Dashboard')
          }
        ]
      );
    } catch (error: any) {
      console.error('Error posting property:', error);
      Alert.alert(
        'Error',
        error.response?.data?.message || 'Failed to post property. Please try again.'
      );
    }
  }
}

export default PostProperty
