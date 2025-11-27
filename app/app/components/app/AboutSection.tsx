// app/components/Hero.tsx
import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Feather } from '@expo/vector-icons';

const AboutSection = () => {
  return (
    <View className="bg-emerald-800 py-32 px-2 ">
      <Image source={require('../../../assets/images/about.jpg')} className="w-full h-64 mb-4" />
      {/* Main Heading */}
      <Text className="text-5xl md:text-3xl font-bold text-white text-center mb-4">
        Ready to Find Your Perfect Property?
      </Text>

      {/* Subtitle */}
      <Text className="text-xl md:text-lg text-emerald-200 text-center max-w-3xl mx-auto mb-8">
        Join thousands of satisfied clients who found their dream homes with Social Estate. Start your journey today and discover properties that match your lifestyle and budget.
      </Text>

      {/* Buttons */}
      <View className="flex-row flex-wrap justify-center gap-4">
        {/* Browse Properties Button */}
        <TouchableOpacity className="bg-white rounded-xl px-6 py-3 shadow-md">
          <View className="flex-row items-center space-x-2">
            <Feather name="search" size={18} color="#0F766E" />
            <Text className="text-emerald-800 font-medium pl-2">Browse Properties</Text>
          </View>
        </TouchableOpacity>

        {/* Contact Us Button */}
        <TouchableOpacity className="border border-white rounded-xl px-6 py-3">
          <View className="flex-row items-center space-x-2">
            <Feather name="phone" size={18} color="#fff" />
            <Text className="text-white font-medium pl-2">Contact Us</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* WhatsApp Floating Icon (Bottom Right) */}
      <TouchableOpacity className="absolute bottom-6 right-6 w-12 h-12 bg-green-500 rounded-full items-center justify-center">
        <Feather name="message-circle" size={24} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

export default AboutSection;