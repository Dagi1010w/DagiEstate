// app/components/FeaturedProperties.tsx
import React from 'react';
import {
  View,
  Text,
  Pressable,
  FlatList,
  Dimensions,
  Platform,
} from 'react-native';
import PropertyCard from './PropertyCard';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');
const isTablet = width >= 768;

const properties = [
  {
    id: 1,
    title: 'Modern Family Home',
    type: 'House',
    price: 450000,
    location: 'Beverly Hills, CA',
    bedrooms: 4,
    bathrooms: 3,
    area: 2800,
    image: 'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true,
  },
  {
    id: 2,
    title: 'Luxury Beach Bungalow',
    type: 'Bungalow',
    price: 780000,
    location: 'Malibu, CA',
    bedrooms: 3,
    bathrooms: 2,
    area: 2200,
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true,
  },
  {
    id: 3,
    title: 'Prime Development Land',
    type: 'Land',
    price: 250000,
    location: 'Austin, TX',
    bedrooms: 0,
    bathrooms: 0,
    area: 5000,
    image: 'https://images.pexels.com/photos/2131828/pexels-photo-2131828.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true,
  },
  {
    id: 4,
    title: 'Contemporary Villa',
    type: 'House',
    price: 920000,
    location: 'San Francisco, CA',
    bedrooms: 5,
    bathrooms: 4,
    area: 3500,
    image: 'https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true,
  },
  {
    id: 5,
    title: 'Cozy Suburban Home',
    type: 'House',
    price: 385000,
    location: 'Portland, OR',
    bedrooms: 3,
    bathrooms: 2,
    area: 1800,
    image: 'https://images.pexels.com/photos/1546168/pexels-photo-1546168.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: false,
  },
  {
    id: 6,
    title: 'Mountain View Bungalow',
    type: 'Bungalow',
    price: 520000,
    location: 'Denver, CO',
    bedrooms: 3,
    bathrooms: 2,
    area: 2000,
    image: 'https://images.pexels.com/photos/1974596/pexels-photo-1974596.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: false,
  },
];

export default function FeaturedProperties() {
  const numColumns = isTablet ? 2 : 1;

  const renderItem = ({ item }: { item: typeof properties[0] }) => (
    <View className={`${isTablet ? 'px-2' : ''} mb-4`}>
      <PropertyCard property={item} />
    </View>
  );

  return (
    <View className="bg-white pt-2 mt-[-4]">
      {/* Header */}
      <View className="max-w-3xl mx-auto mb-10">
        <View className="self-center mb-4 px-4 py-2 bg-orange-100 rounded-full">
          <Text className="text-green-600 text-2xl font-semibold">
            Featured Listings
          </Text>
        </View>
        <Text className="text-3xl font-bold text-black text-center mb-2">
          Discover Your Perfect Property
        </Text>
        <Text className="text-gray-600 text-center text-xl">
          Explore our handpicked selection of premium homes, bungalows, and land across prime locations
        </Text>
      </View>

      {/* Property Grid */}
      <FlatList
        data={properties}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={numColumns}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false}
        contentContainerClassName={`${isTablet ? 'px-2' : ''}`}
      />

      {/* View All Button */}
      <View className="mt-10 items-center mb-4">
        <Pressable
          className="px-8 py-3 bg-gray-900 rounded-lg"
          android_ripple={{ color: '#d1d5db' }}
          style={{
            ...(Platform.OS === 'ios' && {
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
            }),
            elevation: 2,
          }}
        >
          <Text className="text-white font-medium px-2  text-xl">
            View All Properties
          </Text>
        </Pressable>
      </View>
    
    
    </View>
  );
}