// app/components/Hero.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  ImageBackground,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { Feather } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import GradientText from '../core/GradientText'

// Adjust path based on your folder structure
const heroBg = require('../../../assets/images/hero.jpg');

interface HeroProps {
  onSearchClick: () => void;
}

export default function Hero({ onSearchClick }: HeroProps) {
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [priceRange, setPriceRange] = useState('');

  return (
    <LinearGradient
      colors={['#111827', '#1f2937', '#111827']} // gray-900 → gray-800 → gray-900
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className="relative overflow-hidden pb-16"
    >
      {/* Background image overlay */}
      <ImageBackground
        source={heroBg}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
        imageStyle={{ opacity: 0.2 }}
        resizeMode="cover"
      />

      {/* Smooth transition gradient at the bottom */}
      <LinearGradient
        colors={['transparent', 'rgba(255,255,255,0.3)', 'rgba(255,255,255,0.7)', 'white']}
        style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 100 }}
      />

      {/* Content */}
      <View className="px-4 pt-16 pb-4 sm:px-6 lg:px-8">
        <View className="max-w-3xl">

          {/* ✅ Added: Tag */}
          <View className="self-start mb-4 px-4 py-3 bg-green-700/20 border border-green-700/30 rounded-full">
          <Text className="text-orange-400 text-sm font-medium">
            Find Your Dream Home
          </Text>
        </View>

          {/* ✅ Added: Title with gradient effect */}
          <View className="mb-6">
            <Text className="text-5xl sm:text-4xl font-bold text-white">
              Discover Properties That
            </Text>
            {/* Gradient text simulation */}
            <GradientText
              colors={['#86efac', '#166534']}
              className="text-5xl sm:text-4xl font-bold mt-1"
            >
              Match Your Lifestyle
            </GradientText>
          </View>

          {/* Description */}
          <Text className=" sm:text-lg text-gray-300 mb-8 leading-relaxed text-2xl">
            Browse through our curated collection of homes, bungalows, and land.
            Your perfect property is just a search away.
          </Text>

          {/* Glass-like transparent card for search filters */}
          <View className="bg-white/10 backdrop-blur-lg border border-white/30 rounded-lg p-6 mb-8">
            <Text className="text-white text-lg font-medium mb-4">Search Filters</Text>
            <View className="space-y-4">
              {/* Location Picker */}
              <View>
                <Text className="text-white mb-2">Location</Text>
                <View className="bg-white/20 backdrop-blur-5xl rounded-lg border border-white/30">
                  <Picker
                    selectedValue={location}
                    onValueChange={(itemValue) => setLocation(itemValue)}
                    style={{ color: 'white', backgroundColor: 'transparent' }}
                    dropdownIconColor="white"
                  >
                    <Picker.Item label="Select Location" value="" />
                    <Picker.Item label="Addis Ababa" value="addis_ababa" />
                    <Picker.Item label="Bahir Dar" value="bahir_dar" />
                    <Picker.Item label="Mekele" value="mekele" />
                    <Picker.Item label="Arba Minch" value="arba_minch" />
                  </Picker>
                </View>
              </View>

              {/* Property Type Picker */}
              <View>
                <Text className="text-white mb-2">Property Type</Text>
                <View className="bg-white/20 backdrop-blur-5xl rounded-lg border border-white/30">
                  <Picker
                    selectedValue={propertyType}
                    onValueChange={(itemValue) => setPropertyType(itemValue)}
                    style={{ color: 'white', backgroundColor: 'transparent' }}
                    dropdownIconColor="white"
                  >
                    <Picker.Item label="Select Property Type" value="" />
                    <Picker.Item label="House" value="house" />
                    <Picker.Item label="Apartment" value="apartment" />
                    <Picker.Item label="Condo" value="condo" />
                    <Picker.Item label="Land" value="land" />
                  </Picker>
                </View>
              </View>

              {/* Price Range Picker */}
              <View>
                <Text className="text-white mb-2">Price Range</Text>
                <View className="bg-white/20 backdrop-blur-5xl rounded-lg border border-white/30">
                  <Picker
                    selectedValue={priceRange}
                    onValueChange={(itemValue) => setPriceRange(itemValue)}
                    style={{ color: 'white', backgroundColor: 'transparent' }}
                    dropdownIconColor="white"
                  >
                    <Picker.Item label="Select Price Range" value="" />
                    <Picker.Item label="0 ETB - 100,000 ETB" value="0-100k" />
                    <Picker.Item label="100,000 ETB - 500,000 ETB" value="100k-500k" />
                    <Picker.Item label="500,000 ETB - 1,000,000 ETB" value="500k-1m" />
                    <Picker.Item label="1,000,000+ ETB" value="1m+" />
                  </Picker>
                </View>
              </View>

              {/* Search Properties Button inside the card */}
              <Pressable
                onPress={onSearchClick}
                className="flex-row items-center justify-center px-8 py-4 bg-green-700 rounded-lg w-full mt-4"
                android_ripple={{ color: '#f38f3a' }}
                style={{
                  ...(Platform.OS === 'ios' && {
                    shadowColor: '#f97316',
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.3,
                    shadowRadius: 6,
                  }),
                  elevation: 4,
                }}
              >
                <Feather name="search" size={20} color="#fff" />
                <Text className="ml-2 text-white font-medium text-xl">
                  Search Properties
                </Text>
              </Pressable>
            </View>
          </View>

          {/* View Locations Button */}
          <View className="flex-row flex-wrap gap-4 mb-12">
            <Pressable
              className="flex-row items-center justify-center px-8 py-4 bg-white/10 border border-white/30 rounded-lg w-full sm:w-auto"
              android_ripple={{ color: '#ffffff20' }}
            >
              <Feather name="map-pin" size={20} color="#fff" />
              <Text className="ml-2 text-white font-medium text-xl">
                View Locations
              </Text>
            </Pressable>
          </View>

          {/* Stats Grid */}
          <View className="flex-row justify-between gap-4">
            <View className="items-center sm:items-start">
              <Text className="text-4xl sm:text-3xl font-bold text-orange-400 mb-1">
                500+
              </Text>
              <Text className="text-x1 text-gray-400">Properties Listed</Text>
            </View>
            <View className="items-center sm:items-start">
              <Text className="text-4xl sm:text-3xl font-bold text-orange-400 mb-1">
                1,000+
              </Text>
              <Text className="text-x1 text-gray-400">Happy Clients</Text>
            </View>
            <View className="items-center sm:items-start">
              <Text className="text-4xl sm:text-3xl font-bold text-orange-400 mb-1 ">
                50+
              </Text>
              <Text className="text-x1 text-gray-400">Expert Agents</Text>
            </View>
          </View>
        </View>
      </View>

    
    </LinearGradient>
  );
}