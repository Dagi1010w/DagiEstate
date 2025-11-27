import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { Feather } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const isTablet = width >= 768;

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

interface Step2Props {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  onNext: () => void;
  onBack: () => void;
}

const availableFeatures = [
  'Swimming Pool',
  'Gym',
  'Parking',
  'Security',
  'Garden',
  'Balcony',
  'Air Conditioning',
  'Furnished',
  'Pet Friendly',
  'Elevator',
  'Generator',
  'Solar Power',
];

export default function Step2({ formData, setFormData, onNext, onBack }: Step2Props) {
  const toggleFeature = (feature: string) => {
    const newFeatures = formData.features.includes(feature)
      ? formData.features.filter(f => f !== feature)
      : [...formData.features, feature];
    setFormData(prev => ({ ...prev, features: newFeatures }));
  };

  const handleImageSelect = () => {
    // In real app, open image picker or file dialog
    console.log('Select images pressed');
  };

  return (
    <View className="bg-gray-50">
      <View className="py-6 sm:py-8 px-4">
        <View className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200 max-w-4xl mx-auto">
          <Text className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Step 2: Features & Images</Text>
          <Text className="text-sm text-gray-600 mb-6">
            Add features and images to make your property more attractive to buyers.
          </Text>

          {/* Property Features */}
          <Text className="text-sm text-gray-600 mb-4">Property Features</Text>
          <View
            className={`${
              isTablet ? 'grid grid-cols-3' : 'flex flex-col'
            } gap-3 mb-8`}
          >
            {availableFeatures.map((feature, index) => (
              <Pressable
                key={index}
                onPress={() => toggleFeature(feature)}
                className={`p-3 border rounded-lg ${
                  formData.features.includes(feature)
                    ? 'border-orange-500 bg-orange-50'
                    : 'border-gray-300 bg-white'
                }`}
                android_ripple={{ color: '#f38f3a' }}
              >
                <Text
                  className={`text-center ${
                    formData.features.includes(feature) ? 'text-orange-600' : 'text-gray-700'
                  }`}
                >
                  {feature}
                </Text>
              </Pressable>
            ))}
          </View>

          {/* Property Images */}
          <Text className="text-sm text-gray-600 mb-4">Property Images</Text>
          <View className="border-2 border-dashed border-gray-300 rounded-xl p-6 items-center justify-center mb-6">
            <Feather name="image" size={32} color="#9ca3af" />
            <Text className="text-gray-500 text-sm mt-2 text-center">
              Drag and drop images here, or click to select
            </Text>
            <Pressable
              onPress={handleImageSelect}
              className="mt-4 px-6 py-2 bg-teal-600 rounded-lg"
              android_ripple={{ color: '#1e40af' }}
            >
              <Text className="text-white font-medium">Select Images</Text>
            </Pressable>
          </View>

          {/* Navigation Buttons */}
          <View className="flex-row justify-between">
            <TouchableOpacity
              className="bg-gray-300 rounded-xl py-3 px-6 items-center"
              onPress={onBack}
            >
              <Text className="text-gray-700 font-medium">Back</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="bg-emerald-600 rounded-xl py-3 px-6 items-center"
              onPress={onNext}
            >
              <Text className="text-white font-medium">Continue to Step 3</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}
