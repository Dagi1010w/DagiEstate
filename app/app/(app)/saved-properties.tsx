import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState, useEffect } from 'react'
import Header from '../components/app/Header';
import PropertyCard from '../components/app/PropertyCard';
import { useSavedProperties } from '../../context/SavedPropertiesContext';
import { Feather } from '@expo/vector-icons';

const SavedProperties = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 6;

  const { saved } = useSavedProperties();

  // Reset pagination when saved list changes
  useEffect(() => {
    setCurrentPage(1);
  }, [saved.length]);

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <Header onSearchClick={() => setSearchOpen(!searchOpen)} />

      <View className="px-4 py-6">
        <Text className="text-3xl font-bold text-gray-900 mb-2">Saved Properties</Text>
        <Text className="text-lg text-gray-600 mb-6">
          Your favorite properties in one place
        </Text>

        {saved.length === 0 ? (
          <View className="bg-white rounded-xl p-8 shadow-sm items-center">
            <Feather name="heart" size={48} color="#D1D5DB" />
            <Text className="text-xl font-medium text-gray-900 mt-4">No Saved Properties</Text>
            <Text className="text-sm text-gray-600 mt-2 text-center">
              You haven't saved any properties yet. Tap the heart on a property to save it.
            </Text>
          </View>
        ) : (
          <>
            <View className="space-y-4 mb-6">
              {saved
                .slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)
                .map((p) => (
                  <PropertyCard key={p.id} property={p} />
                ))}
            </View>

            {/* Pagination controls */}
            <View className="flex-row items-center justify-between">
              <TouchableOpacity
                disabled={currentPage === 1}
                onPress={() => setCurrentPage((c) => Math.max(1, c - 1))}
                className={`px-4 py-2 rounded-lg ${currentPage === 1 ? 'bg-gray-200' : 'bg-emerald-600'}`}
              >
                <Text className="text-white">Previous</Text>
              </TouchableOpacity>

              <Text className="text-sm text-gray-700">Page {currentPage} of {Math.max(1, Math.ceil(saved.length / ITEMS_PER_PAGE))}</Text>

              <TouchableOpacity
                disabled={currentPage >= Math.ceil(saved.length / ITEMS_PER_PAGE)}
                onPress={() => setCurrentPage((c) => c + 1)}
                className={`px-4 py-2 rounded-lg ${currentPage >= Math.ceil(saved.length / ITEMS_PER_PAGE) ? 'bg-gray-200' : 'bg-emerald-600'}`}
              >
                <Text className="text-white">Next</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>
    </ScrollView>
  )
}

export default SavedProperties
