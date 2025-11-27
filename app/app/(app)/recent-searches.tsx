import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import Header from '../components/app/Header';
import { Feather } from '@expo/vector-icons';

const RecentSearches = () => {
  const [searchOpen, setSearchOpen] = useState(false);

  // Mock recent searches data
  const recentSearches = [
    '2 bedroom apartments in New York',
    'Houses under $500k in Denver',
    'Land plots near Austin',
    'Luxury villas in Miami',
    'Commercial spaces in Chicago',
  ];

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <Header onSearchClick={() => setSearchOpen(!searchOpen)} />

      <View className="px-4 py-6">
        <Text className="text-3xl font-bold text-gray-900 mb-2">Recent Searches</Text>
        <Text className="text-lg text-gray-600 mb-6">
          Your search history to help you find properties faster
        </Text>

        {recentSearches.length === 0 ? (
          <View className="bg-white rounded-xl p-8 shadow-sm items-center">
            <Feather name="search" size={48} color="#D1D5DB" />
            <Text className="text-xl font-medium text-gray-900 mt-4">No Recent Searches</Text>
            <Text className="text-sm text-gray-600 mt-2 text-center">
              Your recent searches will appear here once you start browsing properties.
            </Text>
          </View>
        ) : (
          <View className="bg-white rounded-xl p-6 shadow-sm">
            <Text className="text-xl font-bold text-gray-900 mb-4">Your Recent Searches</Text>
            <View className="space-y-3">
              {recentSearches.map((search, index) => (
                <TouchableOpacity
                  key={index}
                  className="flex-row items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <View className="flex-row items-center space-x-3">
                    <Feather name="search" size={20} color="#6B7280" />
                    <Text className="text-sm text-gray-700">{search}</Text>
                  </View>
                  <TouchableOpacity className="p-1">
                    <Feather name="x" size={16} color="#6B7280" />
                  </TouchableOpacity>
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity className="mt-4 bg-emerald-600 rounded-lg p-3 items-center">
              <Text className="text-white font-medium">Clear All Searches</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </ScrollView>
  )
}

export default RecentSearches
