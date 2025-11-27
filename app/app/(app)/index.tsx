// app/(app)/index.tsx (or your current screen file)
import { View, Text, Alert, Platform, TouchableOpacity, ScrollView } from 'react-native';
import React, { useState } from 'react';
import { useSession } from '@/context/AuthContext';
import { useRouter } from 'expo-router'; // Stack not needed here
import Button from '../components/core/Button';
import Header from '../components/app/Header';
import Hero from '../components/app/Hero';
import FeaturedProperties from '../components/app/FeaturedProperties';
import AboutSection from '../components/app/AboutSection';
import Footer from '../components/app/Footer';
import Why from '../components/app/Why';

const Main = () => {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    
    <View className="flex-1 bg-white dark:bg-black">
      {/* Fixed header at the top */}
      <Header onSearchClick={() => setSearchOpen(!searchOpen)} />

        <ScrollView>
      {/* Hero section — rendered OUTSIDE ScrollView so it's full-width and not clipped */}
      <Hero onSearchClick={() => console.log('Search')} />
      {/* Smooth curved separator */}
      <Why />
        <FeaturedProperties />
        <AboutSection />
        <Footer />
    </ScrollView>
      
    </View>
   
  );
};

export default Main;