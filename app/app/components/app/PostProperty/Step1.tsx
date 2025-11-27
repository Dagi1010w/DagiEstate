import { View, Text, TouchableOpacity, TextInput, Alert, ActivityIndicator } from 'react-native'
import React, { useState } from 'react'

import { Picker } from '@react-native-picker/picker';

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

interface Step1Props {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  onNext: () => void;
}

const Step1 = ({ formData, setFormData, onNext }: Step1Props) => {
    
   const [loading, setLoading] = useState(false);
   const [errors, setErrors] = useState<Errors>({});

   const propertyTypes = [
     { label: 'Select property type...', value: '' },
     { label: 'House', value: 'House' },
     { label: 'Bungalow', value: 'Bungalow' },
     { label: 'Land', value: 'Land' },
     { label: 'Apartment', value: 'Apartment' },
     { label: 'Condo', value: 'Condo' },
     { label: 'Townhouse', value: 'Townhouse' },
   ];

   const validateForm = () => {
     const newErrors: Errors = {};

     if (!formData.title.trim()) newErrors.title = 'Title is required';
     if (!formData.type) newErrors.type = 'Property type is required';
     if (!formData.price.trim()) newErrors.price = 'Price is required';
     else if (isNaN(Number(formData.price)) || parseFloat(formData.price) <= 0) newErrors.price = 'Please enter a valid price';
     if (!formData.location.trim()) newErrors.location = 'Location is required';
     if (!formData.area.trim()) newErrors.area = 'Area is required';
     else if (isNaN(Number(formData.area)) || parseInt(formData.area) <= 0) newErrors.area = 'Please enter a valid area';

     if (formData.type !== 'Land') {
       if (!formData.bedrooms.trim()) newErrors.bedrooms = 'Bedrooms is required';
       else if (isNaN(Number(formData.bedrooms)) || parseInt(formData.bedrooms) < 0) newErrors.bedrooms = 'Please enter a valid number';
       if (!formData.bathrooms.trim()) newErrors.bathrooms = 'Bathrooms is required';
       else if (isNaN(Number(formData.bathrooms)) || parseInt(formData.bathrooms) < 0) newErrors.bathrooms = 'Please enter a valid number';
     }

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
          <Text className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Step 1: Property Details</Text>
          <Text className="text-sm text-gray-600 mb-6">
            Please provide basic information about your property to get started. You can add photos, features, and contact details in the next steps.
          </Text>

          {/* Form Fields */}
          <View className="space-y-4">
            {/* Property Type */}
            <View>
              <Text className="text-sm font-medium text-gray-700 mb-1">Property Type *</Text>
              <View className="border border-gray-300 rounded-lg">
                <Picker
                  selectedValue={formData.type}
                  onValueChange={(value) => updateFormData('type', value)}
                  style={{ height: 50 }}
                >
                  {propertyTypes.map((type) => (
                    <Picker.Item key={type.value} label={type.label} value={type.value} />
                  ))}
                </Picker>
              </View>
              {errors.type && <Text className="text-red-500 text-xs mt-1">{errors.type}</Text>}
            </View>

            {/* Title */}
            <View>
              <Text className="text-sm font-medium text-gray-700 mb-1">Property Title *</Text>
              <TextInput
                className="border border-gray-300 rounded-lg px-4 py-3"
                placeholder="e.g., Modern Family Home"
                value={formData.title}
                onChangeText={(value) => updateFormData('title', value)}
              />
              {errors.title && <Text className="text-red-500 text-xs mt-1">{errors.title}</Text>}
            </View>

            {/* Location */}
            <View>
              <Text className="text-sm font-medium text-gray-700 mb-1">Location *</Text>
              <TextInput
                className="border border-gray-300 rounded-lg px-4 py-3"
                placeholder="e.g., Beverly Hills, CA"
                value={formData.location}
                onChangeText={(value) => updateFormData('location', value)}
              />
              {errors.location && <Text className="text-red-500 text-xs mt-1">{errors.location}</Text>}
            </View>

            {/* Price */}
            <View>
              <Text className="text-sm font-medium text-gray-700 mb-1">Price (in Naira) *</Text>
              <TextInput
                className="border border-gray-300 rounded-lg px-4 py-3"
                placeholder="e.g., 450000"
                value={formData.price}
                onChangeText={(value) => updateFormData('price', value)}
                keyboardType="numeric"
              />
              {errors.price && <Text className="text-red-500 text-xs mt-1">{errors.price}</Text>}
            </View>

            {/* Bedrooms and Bathrooms - conditionally shown */}
            {formData.type !== 'Land' && (
              <View className="flex-col sm:flex-row sm:space-x-4">
                <View className="mb-4 sm:mb-0 sm:flex-1">
                  <Text className="text-sm font-medium text-gray-700 mb-1">Bedrooms *</Text>
                  <TextInput
                    className="border border-gray-300 rounded-lg px-4 py-3"
                    placeholder="e.g., 4"
                    value={formData.bedrooms}
                    onChangeText={(value) => updateFormData('bedrooms', value)}
                    keyboardType="numeric"
                  />
                  {errors.bedrooms && <Text className="text-red-500 text-xs mt-1">{errors.bedrooms}</Text>}
                </View>
                <View className="sm:flex-1">
                  <Text className="text-sm font-medium text-gray-700 mb-1">Bathrooms *</Text>
                  <TextInput
                    className="border border-gray-300 rounded-lg px-4 py-3"
                    placeholder="e.g., 3"
                    value={formData.bathrooms}
                    onChangeText={(value) => updateFormData('bathrooms', value)}
                    keyboardType="numeric"
                  />
                  {errors.bathrooms && <Text className="text-red-500 text-xs mt-1">{errors.bathrooms}</Text>}
                </View>
              </View>
            )}

            {/* Area */}
            <View>
              <Text className="text-sm font-medium text-gray-700 mb-1">Area (sqft) *</Text>
              <TextInput
                className="border border-gray-300 rounded-lg px-4 py-3"
                placeholder="e.g., 2800"
                value={formData.area}
                onChangeText={(value) => updateFormData('area', value)}
                keyboardType="numeric"
              />
              {errors.area && <Text className="text-red-500 text-xs mt-1">{errors.area}</Text>}
            </View>

            {/* Description */}
            <View>
              <Text className="text-sm font-medium text-gray-700 mb-1">Description</Text>
              <TextInput
                className="border border-gray-300 rounded-lg px-4 py-3 h-32"
                placeholder="Describe your property..."
                value={formData.description}
                onChangeText={(value) => updateFormData('description', value)}
                multiline
                textAlignVertical="top"
              />
            </View>
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            className="mt-6 bg-emerald-600 rounded-xl py-3 items-center"
            onPress={handleSubmit}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-white font-medium">Continue to Step 2</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
      </View>
  )
}

export default Step1