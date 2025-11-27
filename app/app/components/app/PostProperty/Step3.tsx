import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Dimensions,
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

type Errors = Partial<Record<keyof FormData, string>>;

interface Step3Props {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  onNext: () => void;
  onBack: () => void;
}

export default function Step3({ formData, setFormData, onNext, onBack }: Step3Props) {
  const [errors, setErrors] = useState<Errors>({});

  const validateForm = () => {
    const newErrors: Errors = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Please enter a valid email';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;
    onNext();
  };

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  return (
    <View className="bg-gray-50">
      <View className="py-6 sm:py-8 px-4">
        <View className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200 max-w-4xl mx-auto">
          <Text className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Step 3: Contact Information</Text>
          <Text className="text-sm text-gray-600 mb-6">
            Provide your contact details so interested buyers can reach you.
          </Text>

          {/* Full Name */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-gray-700 mb-1">Full Name *</Text>
            <TextInput
              value={formData.fullName}
              onChangeText={(value) => updateFormData('fullName', value)}
              placeholder="Your full name"
              placeholderTextColor="#9ca3af"
              className="border border-gray-300 rounded-lg px-4 py-3 bg-white"
              style={{ fontSize: 16 }}
            />
            {errors.fullName && <Text className="text-red-500 text-xs mt-1">{errors.fullName}</Text>}
          </View>

          {/* Email & Phone (Row on tablet) */}
          <View
            className={`${
              isTablet ? 'flex-row gap-4' : 'flex-col'
            } mb-6`}
          >
            {/* Email */}
            <View className={`flex-1 ${isTablet ? '' : 'mb-4'}`}>
              <Text className="text-sm font-medium text-gray-700 mb-1">Email Address *</Text>
              <TextInput
                value={formData.email}
                onChangeText={(value) => updateFormData('email', value)}
                placeholder="your.email@example.com"
                placeholderTextColor="#9ca3af"
                className="border border-gray-300 rounded-lg px-4 py-3 bg-white"
                keyboardType="email-address"
                style={{ fontSize: 16 }}
              />
              {errors.email && <Text className="text-red-500 text-xs mt-1">{errors.email}</Text>}
            </View>

            {/* Phone */}
            <View className={`flex-1 ${isTablet ? '' : 'mb-4'}`}>
              <Text className="text-sm font-medium text-gray-700 mb-1">Phone Number *</Text>
              <TextInput
                value={formData.phone}
                onChangeText={(value) => updateFormData('phone', value)}
                placeholder="+234 801 234 5678"
                placeholderTextColor="#9ca3af"
                className="border border-gray-300 rounded-lg px-4 py-3 bg-white"
                keyboardType="phone-pad"
                style={{ fontSize: 16 }}
              />
              {errors.phone && <Text className="text-red-500 text-xs mt-1">{errors.phone}</Text>}
            </View>
          </View>

          {/* Privacy Info Box */}
          <View className="bg-teal-50 border border-teal-200 rounded-lg p-4 mb-6">
            <View className="flex-row items-start">
              <Feather name="info" size={20} color="#0f766e" className="mt-0.5 mr-2" />
              <View>
                <Text className="font-medium text-teal-800 mb-1">
                  Contact Information Usage
                </Text>
                <Text className="text-teal-700 text-sm leading-relaxed">
                  Your contact information will be used to connect potential buyers with you.
                  We respect your privacy and will not share your information with third parties.
                </Text>
              </View>
            </View>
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
              onPress={handleSubmit}
            >
              <Text className="text-white font-medium">Continue to Step 4</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}