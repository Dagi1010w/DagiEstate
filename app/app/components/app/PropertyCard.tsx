// app/components/PropertyCard.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  Image,
  Platform,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { AntDesign } from '@expo/vector-icons';
import { Ionicons } from '@expo/vector-icons';
import { useSavedProperties, type Property as SavedProperty } from '../../../context/SavedPropertiesContext';

interface Property {
  id: number;
  title: string;
  type: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  image: string; // URL or local asset
  featured?: boolean;
}

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const { toggleSaved, isSaved } = useSavedProperties();
  // derive favorite state directly from context so the UI stays in sync across screens
  const isFavorite = isSaved(property.id);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <View className="bg-gray-300 rounded-xl overflow-hidden shadow-md m-2">
      {/* Image Section */}
      <View className="relative h-48">
        <Image
          source={{ uri: property.image.trim() }} // trim to fix extra spaces in URL
          className="w-full h-full"
          resizeMode="cover"
        />
        {/* Type Badge */}
        <View className="absolute top-3 left-3 px-3 py-1 bg-green-500 rounded-full">
          <Text className="text-white text-xs font-semibold">
            {property.type}
          </Text>
        </View>
        {/* Favorite Button - No background, filled red when active */}
          <Pressable
            onPress={() => toggleSaved(property as SavedProperty)}
            className="absolute top-3 right-3 p-2 bg-white rounded-full"
            android_ripple={{ color: isFavorite ? '#fecaca' : '#e5e7eb' }}
          >
            {isFavorite ? (
              <Ionicons name="heart" size={24} color="#ef4444" /> // filled red
            ) : (
              <Ionicons name="heart-outline" size={24} color="#9ca3af" /> // outlined gray
            )}
          </Pressable>
      </View>

      {/* Content */}
      <View className="p-4">
        {/* Title */}
        <Text className="text-lg font-bold text-gray-900 mb-2">
          {property.title}
        </Text>

        {/* Location */}
        <View className="flex-row items-center mb-4">
          <Feather name="map-pin" size={16} color="#6b7280" />
          <Text className="text-gray-600 text-sm ml-1">
            {property.location}
          </Text>
        </View>

        {/* Features */}
        {property.type !== 'Land' ? (
          <View className="flex-row justify-between mb-4">
            <View className="flex-row items-center">
              <MaterialCommunityIcons name="bed-outline" size={18} color="#166534" />
              <Text className="text-gray-600 text-sm ml-1">
                {property.bedrooms} Beds
              </Text>
            </View>
            <View className="flex-row items-center">
              <MaterialCommunityIcons name="bathtub-outline" size={18} color="#166534" />
              <Text className="text-gray-600 text-sm ml-1">
                {property.bathrooms} Baths
              </Text>
            </View>
            <View className="flex-row items-center">
              <Feather name="maximize" size={18} color="#166534" />
              <Text className="text-gray-600 text-sm ml-1">
                {property.area.toLocaleString()} sqft
              </Text>
            </View>
          </View>
        ) : (
          <View className="flex-row items-center mb-4">
            <Feather name="maximize" size={18} color="#6b7280" />
            <Text className="text-gray-600 text-sm ml-1">
              {property.area.toLocaleString()} sqft
            </Text>
          </View>
        )}

        {/* Footer: Price + CTA */}
        <View className="flex-row items-center justify-between">
          <Text className="text-xl font-bold text-green-700">
            {formatPrice(property.price)}
          </Text>
          <Pressable
            className="flex-row items-center px-3 py-2 bg-green-700 rounded-lg"
            android_ripple={{ color: '#f38f3a' }}
            style={{
              ...(Platform.OS === 'ios' && {
                shadowColor: '#f97316',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.2,
                shadowRadius: 3,
              }),
              elevation: 2,
            }}
          >
            <Text className="text-white font-medium text-sm p-2">View Details</Text>
            <Feather name="arrow-right" size={16} color="#fff" />
          </Pressable>
        </View>
      </View>
    </View>
  );
}