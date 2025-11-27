// app/components/WhyChooseUs.tsx
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';

// Optional: If you want to simulate hover effect on web/mobile
const WhyChooseUs = () => {
  return (
    <View className="bg-gray-50 py-12 px-4">
      {/* Section Title */}
      <View className="mb-8 text-center">
        <Text className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'DancingScript' }}>
          Why Choose Social Estate?
        </Text>
        <Text className="mt-4 text-base text-gray-600 max-w-3xl mx-auto">
          We’re committed to providing exceptional real estate services with cutting-edge technology and personalized attention to help you find the perfect property.
        </Text>
      </View>

      {/* Feature Cards */}
      <View className="flex-row flex-wrap justify-center gap-6">
        {/* Card 1: Premium Properties */}
        <TouchableOpacity className="w-full md:w-[30%] bg-white rounded-xl p-6 shadow-md border border-gray-100">
          <View className="w-14 h-14 rounded-full bg-cyan-100 items-center justify-center mb-4">
            <Feather name="home" size={24} color="#0F766E" />
          </View>
          <Text className="text-xl font-bold text-gray-900 mb-2">Premium Properties</Text>
          <Text className="text-sm text-gray-600">
            Curated selection of high-quality homes, bungalows, and land in prime locations with verified ownership and clear documentation.
          </Text>
        </TouchableOpacity>

        {/* Card 2: Expert Agents */}
        <TouchableOpacity className="w-full md:w-[30%] bg-white rounded-xl p-6 shadow-md border border-gray-100">
          <View className="w-14 h-14 rounded-full bg-cyan-100 items-center justify-center mb-4">
            <Feather name="user-check" size={24} color="#0F766E" />
          </View>
          <Text className="text-xl font-bold text-gray-900 mb-2">Expert Agents</Text>
          <Text className="text-sm text-gray-600">
            Our certified real estate professionals provide personalized guidance throughout your buying or selling journey with local market expertise.
          </Text>
        </TouchableOpacity>

        {/* Card 3: Smart Technology */}
        <TouchableOpacity className="w-full md:w-[30%] bg-white rounded-xl p-6 shadow-md border border-gray-100">
          <View className="w-14 h-14 rounded-full bg-cyan-100 items-center justify-center mb-4">
            <Feather name="smartphone" size={24} color="#0F766E" />
          </View>
          <Text className="text-xl font-bold text-gray-900 mb-2">Smart Technology</Text>
          <Text className="text-sm text-gray-600">
            Advanced search filters, virtual tours, AI-powered recommendations, and 24/7 customer support through our innovative platform.
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default WhyChooseUs;