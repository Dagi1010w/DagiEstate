import { View, Text, TouchableOpacity, Image, FlatList, ScrollView, Modal, TextInput, Animated } from 'react-native'
import React from 'react'
import { useLocalSearchParams } from 'expo-router';
import { useState, useEffect, useRef } from 'react';
import Header from '../components/app/Header';
import { Feather, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import PropertyCard from '../components/app/PropertyCard';
import Footer from '../components/app/Footer';

interface Property {
  id: number;
  title: string;
  type: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  image: string;
  featured: boolean;
}

const Properties = () => {
  const { search } = useLocalSearchParams();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState(search as string || '');
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Filter states
  const [propertyType, setPropertyType] = useState('All Types');
  const [location, setLocation] = useState('All Locations');
  const [priceRange, setPriceRange] = useState('Any Price');
  const [sortBy, setSortBy] = useState('Newest First');

  // Dropdown open states
  const [propertyTypeOpen, setPropertyTypeOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [priceRangeOpen, setPriceRangeOpen] = useState(false);
  const [sortByOpen, setSortByOpen] = useState(false);

  // Sample properties data
  const [properties, setProperties] = useState<Property[]>([
    {
      id: 1,
      title: 'Modern Apartment in Downtown',
      type: 'Apartment',
      price: 250000,
      location: 'New York, NY',
      bedrooms: 2,
      bathrooms: 1,
      area: 850,
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400',
      featured: true,
    },
    {
      id: 2,
      title: 'Spacious Family House',
      type: 'House',
      price: 450000,
      location: 'Los Angeles, CA',
      bedrooms: 4,
      bathrooms: 3,
      area: 2200,
      image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400',
      featured: false,
    },
    {
      id: 3,
      title: 'Luxury Villa with Pool',
      type: 'House',
      price: 750000,
      location: 'Miami, FL',
      bedrooms: 5,
      bathrooms: 4,
      area: 3500,
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400',
      featured: true,
    },
    {
      id: 4,
      title: 'Commercial Land Plot',
      type: 'Land',
      price: 150000,
      location: 'Austin, TX',
      bedrooms: 0,
      bathrooms: 0,
      area: 5000,
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400',
      featured: false,
    },
    {
      id: 5,
      title: 'Cozy Studio Apartment',
      type: 'Apartment',
      price: 180000,
      location: 'Seattle, WA',
      bedrooms: 1,
      bathrooms: 1,
      area: 600,
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400',
      featured: false,
    },
    {
      id: 6,
      title: 'Penthouse with City View',
      type: 'Apartment',
      price: 950000,
      location: 'Chicago, IL',
      bedrooms: 3,
      bathrooms: 2,
      area: 1800,
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400',
      featured: true,
    },
    {
      id: 7,
      title: 'Suburban Family Home',
      type: 'House',
      price: 320000,
      location: 'Denver, CO',
      bedrooms: 3,
      bathrooms: 2,
      area: 1600,
      image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400',
      featured: false,
    },
    {
      id: 8,
      title: 'Vacant Land for Development',
      type: 'Land',
      price: 200000,
      location: 'Phoenix, AZ',
      bedrooms: 0,
      bathrooms: 0,
      area: 10000,
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400',
      featured: false,
    },
  ]);

  // Filtered properties
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(properties);

  useEffect(() => {
    let filtered = properties;

    if (propertyType !== 'All Types') {
      filtered = filtered.filter(p => p.type === propertyType);
    }

    if (location !== 'All Locations') {
      filtered = filtered.filter(p => p.location.includes(location.split(',')[0]));
    }

    if (priceRange !== 'Any Price') {
      switch (priceRange) {
        case 'Under $100k':
          filtered = filtered.filter(p => p.price < 100000);
          break;
        case '$100k - $300k':
          filtered = filtered.filter(p => p.price >= 100000 && p.price <= 300000);
          break;
        case '$300k - $500k':
          filtered = filtered.filter(p => p.price >= 300000 && p.price <= 500000);
          break;
        case 'Over $500k':
          filtered = filtered.filter(p => p.price > 500000);
          break;
      }
    }

    // Sort
    switch (sortBy) {
      case 'Price Low to High':
        filtered = [...filtered].sort((a, b) => a.price - b.price);
        break;
      case 'Price High to Low':
        filtered = [...filtered].sort((a, b) => b.price - a.price);
        break;
      case 'Newest First':
      default:
        // Assuming id is sequential, higher id is newer
        filtered = [...filtered].sort((a, b) => b.id - a.id);
        break;
    }

    setFilteredProperties(filtered);
  }, [propertyType, location, priceRange, sortBy, properties]);

  const clearFilters = () => {
    setPropertyType('All Types');
    setLocation('All Locations');
    setPriceRange('Any Price');
    setSortBy('Newest First');
  };

  const propertyTypeOptions = ['All Types', 'House', 'Apartment', 'Land'];
  const locationOptions = ['All Locations', 'New York', 'Los Angeles', 'Miami', 'Austin', 'Seattle', 'Chicago', 'Denver', 'Phoenix'];
  const priceRangeOptions = ['Any Price', 'Under $100k', '$100k - $300k', '$300k - $500k', 'Over $500k'];
  const sortByOptions = ['Newest First', 'Price Low to High', 'Price High to Low'];

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <Header onSearchClick={() => setSearchOpen(!searchOpen)} />

      {/* Beautiful Search Bar */}
      <LinearGradient
        colors={['#0f5132', '#198754']}
        className="px-4 py-6"
      >
        <View className="bg-white/20 backdrop-blur-md rounded-2xl p-4 shadow-lg">
          <Text className="text-white text-2xl font-bold mb-2">Find Your Dream Property</Text>
          <View className="flex-row items-center bg-white/30 rounded-xl px-4 py-3">
            <MaterialIcons name="search" size={24} color="white" />
            <TextInput
              className="flex-1 ml-3 text-white placeholder-white/70"
              placeholder="Search properties, locations..."
              placeholderTextColor="rgba(255,255,255,0.7)"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <MaterialIcons name="clear" size={20} color="white" />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </LinearGradient>

      <View className="bg-white py-6 px-4 border-b border-gray-100">
      {/* Section Header */}
      <Text className="text-4xl font-bold text-gray-900 mb-1">All Properties</Text>
      <Text className="text-xl text-gray-500 mb-6">
        Discover our complete collection of premium properties
      </Text>

      {/* Filters Row */}
      <View className="flex-row flex-wrap gap-4 mb-4">
        {/* Property Type */}
        <View className="flex-1 min-w-[200px]">
          <Text className="text-xl text-gray-600 mb-1">Property Type</Text>
          <LinearGradient
            colors={['#f8fafc', '#e2e8f0']}
            className="rounded-xl overflow-hidden"
          >
            <TouchableOpacity
              onPress={() => setPropertyTypeOpen(!propertyTypeOpen)}
              className="px-4 py-3 flex-row items-center justify-between bg-white/80"
            >
              <Text className="text-lg text-gray-700 font-medium">{propertyType}</Text>
              <MaterialIcons name="keyboard-arrow-down" size={20} color="#4B5563" />
            </TouchableOpacity>
          </LinearGradient>
          {propertyTypeOpen && (
            <Modal transparent animationType="fade">
              <TouchableOpacity
                className="flex-1 bg-black/50"
                onPress={() => setPropertyTypeOpen(false)}
              >
                <View className="bg-white mt-20 mx-4 rounded-2xl shadow-2xl overflow-hidden">
                  <LinearGradient
                    colors={['#f8fafc', '#e2e8f0']}
                    className="p-2"
                  >
                    {propertyTypeOptions.map((option, index) => (
                      <TouchableOpacity
                        key={option}
                        onPress={() => {
                          setPropertyType(option);
                          setPropertyTypeOpen(false);
                        }}
                        className={`px-4 py-3 rounded-xl mb-1 flex-row justify-between items-center ${propertyType === option ? 'bg-emerald-100' : 'bg-white/80'}`}
                      >
                        <Text className={`text-sm font-medium ${propertyType === option ? 'text-emerald-700' : 'text-gray-700'}`}>
                          {option}
                        </Text>
                        {propertyType === option && (
                          <MaterialIcons name="check" size={16} color="#059669" />
                        )}
                      </TouchableOpacity>
                    ))}
                  </LinearGradient>
                </View>
              </TouchableOpacity>
            </Modal>
          )}
        </View>

        {/* Location */}
        <View className="flex-1 min-w-[200px]">
          <Text className="text-xl text-gray-600 mb-1">Location</Text>
          <LinearGradient
            colors={['#f8fafc', '#e2e8f0']}
            className="rounded-xl overflow-hidden"
          >
            <TouchableOpacity
              onPress={() => setLocationOpen(!locationOpen)}
              className="px-4 py-3 flex-row items-center justify-between bg-white/80"
            >
              <Text className="text-lg text-gray-700 font-medium">{location}</Text>
              <MaterialIcons name="keyboard-arrow-down" size={20} color="#4B5563" />
            </TouchableOpacity>
          </LinearGradient>
          {locationOpen && (
            <Modal transparent animationType="fade">
              <TouchableOpacity
                className="flex-1 bg-black/50"
                onPress={() => setLocationOpen(false)}
              >
                <View className="bg-white mt-20 mx-4 rounded-2xl shadow-2xl overflow-hidden">
                  <LinearGradient
                    colors={['#f8fafc', '#e2e8f0']}
                    className="p-2"
                  >
                    {locationOptions.map((option) => (
                      <TouchableOpacity
                        key={option}
                        onPress={() => {
                          setLocation(option);
                          setLocationOpen(false);
                        }}
                        className={`px-4 py-3 rounded-xl mb-1 flex-row justify-between items-center ${location === option ? 'bg-emerald-100' : 'bg-white/80'}`}
                      >
                        <Text className={`text-sm font-medium ${location === option ? 'text-emerald-700' : 'text-gray-700'}`}>
                          {option}
                        </Text>
                        {location === option && (
                          <MaterialIcons name="check" size={16} color="#059669" />
                        )}
                      </TouchableOpacity>
                    ))}
                  </LinearGradient>
                </View>
              </TouchableOpacity>
            </Modal>
          )}
        </View>

        {/* Price Range */}
        <View className="flex-1 min-w-[200px]">
          <Text className="text-xl text-gray-600 mb-1">Price Range</Text>
          <LinearGradient
            colors={['#f8fafc', '#e2e8f0']}
            className="rounded-xl overflow-hidden"
          >
            <TouchableOpacity
              onPress={() => setPriceRangeOpen(!priceRangeOpen)}
              className="px-4 py-3 flex-row items-center justify-between bg-white/80"
            >
              <Text className="text-lg text-gray-700 font-medium">{priceRange}</Text>
              <MaterialIcons name="keyboard-arrow-down" size={20} color="#4B5563" />
            </TouchableOpacity>
          </LinearGradient>
          {priceRangeOpen && (
            <Modal transparent animationType="fade">
              <TouchableOpacity
                className="flex-1 bg-black/50"
                onPress={() => setPriceRangeOpen(false)}
              >
                <View className="bg-white mt-20 mx-4 rounded-2xl shadow-2xl overflow-hidden">
                  <LinearGradient
                    colors={['#f8fafc', '#e2e8f0']}
                    className="p-2"
                  >
                    {priceRangeOptions.map((option) => (
                      <TouchableOpacity
                        key={option}
                        onPress={() => {
                          setPriceRange(option);
                          setPriceRangeOpen(false);
                        }}
                        className={`px-4 py-3 rounded-xl mb-1 flex-row justify-between items-center ${priceRange === option ? 'bg-emerald-100' : 'bg-white/80'}`}
                      >
                        <Text className={`text-sm font-medium ${priceRange === option ? 'text-emerald-700' : 'text-gray-700'}`}>
                          {option}
                        </Text>
                        {priceRange === option && (
                          <MaterialIcons name="check" size={16} color="#059669" />
                        )}
                      </TouchableOpacity>
                    ))}
                  </LinearGradient>
                </View>
              </TouchableOpacity>
            </Modal>
          )}
        </View>

        {/* Sort By */}
        <View className="flex-1 min-w-[200px]">
          <Text className="text-xl text-gray-600 mb-1">Sort By</Text>
          <LinearGradient
            colors={['#f8fafc', '#e2e8f0']}
            className="rounded-xl overflow-hidden"
          >
            <TouchableOpacity
              onPress={() => setSortByOpen(!sortByOpen)}
              className="px-4 py-3 flex-row items-center justify-between bg-white/80"
            >
              <Text className="text-lg text-gray-700 font-medium">{sortBy}</Text>
              <MaterialIcons name="keyboard-arrow-down" size={20} color="#4B5563" />
            </TouchableOpacity>
          </LinearGradient>
          {sortByOpen && (
            <Modal transparent animationType="fade">
              <TouchableOpacity
                className="flex-1 bg-black/50"
                onPress={() => setSortByOpen(false)}
              >
                <View className="bg-white mt-20 mx-4 rounded-2xl shadow-2xl overflow-hidden">
                  <LinearGradient
                    colors={['#f8fafc', '#e2e8f0']}
                    className="p-2"
                  >
                    {sortByOptions.map((option) => (
                      <TouchableOpacity
                        key={option}
                        onPress={() => {
                          setSortBy(option);
                          setSortByOpen(false);
                        }}
                        className={`px-4 py-3 rounded-xl mb-1 flex-row justify-between items-center ${sortBy === option ? 'bg-emerald-100' : 'bg-white/80'}`}
                      >
                        <Text className={`text-sm font-medium ${sortBy === option ? 'text-emerald-700' : 'text-gray-700'}`}>
                          {option}
                        </Text>
                        {sortBy === option && (
                          <MaterialIcons name="check" size={16} color="#059669" />
                        )}
                      </TouchableOpacity>
                    ))}
                  </LinearGradient>
                </View>
              </TouchableOpacity>
            </Modal>
          )}
        </View>
      </View>

      {/* Footer Info */}
      <View className="flex-row justify-between items-center">
        <Text className="text-xl text-gray-500">Showing {filteredProperties.length} of {properties.length} properties</Text>
        <TouchableOpacity onPress={clearFilters}>
          <Text className="text-xl text-emerald-600 font-medium">Clear Filters</Text>
        </TouchableOpacity>
      </View>
    </View>

    {/* Properties List */}
    <View className="px-4 pb-6">
      {filteredProperties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </View>
    <Footer />
    </ScrollView>
  )
}

export default Properties



