import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
} from 'react-native';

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

interface Step4Props {
  formData: FormData;
  onSubmit: () => void;
  onBack: () => void;
}

export default function Step4({ formData, onSubmit, onBack }: Step4Props) {
  const formatValue = (value: string | number) => {
    return value || 'Not specified';
  };

  const renderSection = (
    title: string,
    items: { label: string; value: string }[]
  ) => (
    <View className="mb-6">
      <Text className="text-sm font-semibold text-gray-900 mb-3">{title}</Text>
      <View className="space-y-2">
        {items.map((item, index) => (
          <View key={index} className="flex-row justify-between">
            <Text className="text-sm text-gray-600">{item.label}</Text>
            <Text className="text-sm text-gray-900 font-medium">
              {formatValue(item.value)}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );

  return (
    <View className="bg-gray-50">
      <View className="py-6 sm:py-8 px-4">
        <View className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200 max-w-4xl mx-auto">
          <Text className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Step 4: Review & Submit</Text>
          <Text className="text-sm text-gray-600 mb-6">
            Please review your property details before submitting.
          </Text>

          {/* Property Summary */}
          <View className="bg-gray-50 p-4 rounded-lg mb-6">
            <Text className="text-sm font-semibold text-gray-900 mb-4">Property Summary</Text>

            {/* Basic Info + Property Details */}
            <View
              className={`${
                isTablet ? 'flex-row gap-6' : 'flex-col'
              }`}
            >
              {/* Left Column: Basic Information */}
              <View className={`flex-1 ${isTablet ? '' : 'mb-6'}`}>
                {renderSection('Basic Information', [
                  { label: 'Title:', value: formData.title },
                  { label: 'Type:', value: formData.type },
                  { label: 'Price:', value: `₦${formData.price}` },
                  { label: 'Location:', value: formData.location },
                ])}
              </View>

              {/* Right Column: Property Details */}
              <View className={`flex-1 ${isTablet ? '' : 'mb-6'}`}>
                {renderSection('Property Details', [
                  { label: 'Bedrooms:', value: formData.bedrooms || 'N/A' },
                  { label: 'Bathrooms:', value: formData.bathrooms || 'N/A' },
                  { label: 'Area:', value: `${formData.area} sq ft` },
                  { label: 'Features:', value: `${formData.features.length} selected` },
                ])}
              </View>
            </View>

            {/* Description */}
            <View className="mb-6">
              <Text className="text-sm font-semibold text-gray-900 mb-3">Description</Text>
              <Text className="text-sm text-gray-600">
                {formData.description || 'No description provided'}
              </Text>
            </View>

            {/* Contact Information */}
            {renderSection('Contact Information', [
              { label: 'Name:', value: formData.fullName },
              { label: 'Email:', value: formData.email },
              { label: 'Phone:', value: formData.phone },
            ])}

            {/* Images */}
            <View className="mt-4">
              <Text className="text-sm font-semibold text-gray-900 mb-2">Images</Text>
              <Text className="text-sm text-gray-600">
                {formData.images.length} images uploaded
              </Text>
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
              onPress={onSubmit}
            >
              <Text className="text-white font-medium">Submit Property</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}