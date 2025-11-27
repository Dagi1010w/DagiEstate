// app/screens/About.tsx
import { View, Text, Image, ScrollView } from 'react-native';
import React from 'react';
import Header from '../components/app/Header';
import { useState } from 'react';
import { Feather } from '@expo/vector-icons';
import Footer from '../components/app/Footer';

const About = () => {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <Header onSearchClick={() => setSearchOpen(!searchOpen)} />

      {/* --- FIRST SECTION: Our Story --- */}
      <View className="bg-white py-12 px-2">
        {/* Section Header */}
        <View className="mb-8 text-center">
          <Text className="text-5xl md:text-5xl text-center font-bold text-gray-900" style={{ fontFamily: 'DancingScript' }}>
            About Social Estate
          </Text>
          <Text className="mt-4 text-center text-xl md:text-xl text-gray-600 max-w-3xl mx-auto">
            Your trusted partner in real estate, committed to helping you find the perfect property with personalized service and cutting-edge technology.
          </Text>
        </View>

        {/* Our Story Section (Two Columns) */}
        <View className="flex-row flex-wrap gap-8 items-start">
          {/* Left Column: Our Story + Stats */}
          <View className="flex-1 min-w-[300px]">
            <Text className="text-3xl md:text-3xl font-bold text-gray-900 mb-4 mx-2">Our Story</Text>
            <Text className="text-lg md:text-lg text-gray-600 leading-relaxed mb-4 mx-2">
              Founded in 2015, Social Estate emerged from a simple vision: to revolutionize the real estate experience by combining traditional expertise with modern technology. We believe that finding your perfect property should be an exciting journey, not a stressful ordeal.
            </Text>
            <Text className="text-lg md:text-lg text-gray-600 leading-relaxed mb-6 mx-2">
              Over the years, we’ve helped thousands of families find their dream homes, assisted investors in building profitable portfolios, and supported sellers in achieving optimal returns. Our commitment to excellence and innovation has made us a leading name in the real estate industry.
            </Text>

            {/* Stats Row */}
            <View className="flex-row justify-between mt-6 mx-4">
              {/* Stat 1 */}
              <View className="items-center">
                <Text className="text-4xl md:text-3xl font-bold text-emerald-600">2,500+</Text>
                <Text className="text-xl md:text-sm text-gray-500">Properties Sold</Text>
              </View>

              {/* Stat 2 */}
              <View className="items-center">
                <Text className="text-4xl md:text-3xl font-bold text-emerald-600">98%</Text>
                <Text className="text-xl md:text-sm text-gray-500">Client Satisfaction</Text>
              </View>
            </View>
          </View>

          {/* Right Column: Office Meeting Image */}
          <View className="flex-1 min-w-[300px] rounded-xl overflow-hidden shadow-lg">
            <Image
              source={require('../../assets/images/about.jpg')} // ← Replace with your actual image
              className="w-full h-64 md:h-80 object-cover"
              resizeMode="cover"
            />
          </View>
        </View>
      </View>

      {/* --- SECOND SECTION: Meet Our Expert Team --- */}
      <View className="bg-white py-12 px-4 mt-8">
        {/* Section Header */}
        <View className="mb-8 text-center">
          <Text className="text-4xl font-bold text-center text-gray-900" style={{ fontFamily: 'DancingScript' }}>
            Meet Our Expert Team
          </Text>
          <Text className="mt-4 text-lg mx-2 text-gray-600 max-w-3xl ">
            Our dedicated professionals bring years of experience and local market knowledge to help you achieve your real estate goals.
          </Text>
        </View>

        {/* Team Cards */}
        <View className="flex-row flex-wrap justify-center gap-6">
          {[
            {
              name: "Sarah Johnson",
              role: "CEO & Founder",
              bio: "With over 15 years in real estate, Sarah founded Social Estate to revolutionize property transactions through technology and personalized service.",
              email: "sarah@socialestate.com",
              phone: "+1 (555) 123-4567",
              image: require('../../assets/images/sarah.jpg'), // ← Replace with your image
            },
            {
              name: "Michael Chen",
              role: "Senior Real Estate Agent",
              bio: "Michael specializes in luxury properties and has helped over 200 families find their dream homes in the past 8 years.",
              email: "michael@socialestate.com",
              phone: "+1 (555) 123-4568",
              image: require('../../assets/images/michael.jpg'),
            },
            {
              name: "Emily Rodriguez",
              role: "Property Manager",
              bio: "Emily oversees our property management division and ensures all our listings meet the highest standards of quality and presentation.",
              email: "emily@socialestate.com",
              phone: "+1 (555) 123-4569",
              image: require('../../assets/images/emily.jpg'),
            },
            {
              name: "David Thompson",
              role: "Investment Advisor",
              bio: "David provides expert guidance on real estate investments and has helped clients build portfolios worth over $50 million.",
              email: "david@socialestate.com",
              phone: "+1 (555) 123-4570",
              image: require('../../assets/images/david.jpg'),
            },
          ].map((member, index) => (
            <View
              key={index}
              className="w-full md:w-[23%] bg-gray-50 rounded-xl p-6 shadow-sm border border-gray-100"
            >
              {/* Profile Photo */}
              <View className="w-24 h-24 rounded-full overflow-hidden mb-4 self-center">
                <Image
                  source={member.image}
                  className="w-full h-full object-cover"
                  resizeMode="cover"
                />
              </View>

              {/* Name */}
              <Text className="text-2xl font-bold text-gray-900 text-center mb-1">
                {member.name}
              </Text>

              {/* Role */}
              <Text className="text-lg text-emerald-600 font-medium text-center mb-4">
                {member.role}
              </Text>

              {/* Bio */}
              <Text className="text-lg text-center text-gray-600 leading-relaxed mb-4">
                {member.bio}
              </Text>

              {/* Contact Info */}
              <View className="space-y-2">
                <View className="flex-row items-center space-x-2">
                  <Feather name="mail" size={20} color="#6B7280" />
                  <Text className="m-2 text-lg text-gray-500">{member.email}</Text>
                </View>
                <View className="flex-row items-center space-x-2 ">
                  <Feather name="phone" size={20} color="#6B7280" />
                  <Text className="m-2 text-lg text-gray-500">{member.phone}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* --- THIRD SECTION: Our Core Values --- */}
      <View className="bg-slate-800 py-12 px-4">
        {/* Section Header */}
        <View className="mb-8 text-center">
          <Text className="text-4xl font-bold text-white" style={{ fontFamily: 'DancingScript' }}>
            Our Core Values
          </Text>
          <Text className="mt-4 text-lg text-gray-300 max-w-3xl mx-auto">
            These principles guide everything we do and shape our commitment to excellence in real estate
          </Text>
        </View>

        {/* Values Cards */}
        <View className="flex-row flex-wrap justify-center gap-6">
          {/* Value 1: Integrity */}
          <View className="w-full md:w-[30%] bg-slate-700 rounded-xl p-6 shadow-md">
            <View className="w-16 h-16 bg-emerald-500 rounded-xl items-center justify-center mb-4 self-center">
              <Feather name="shield" size={32} color="#fff" />
            </View>
            <Text className="text-2xl font-bold text-white text-center mb-4">Integrity</Text>
            <Text className="text-sm text-gray-300 text-center leading-relaxed">
              We conduct business with honesty, transparency, and ethical practices in every transaction, building trust that lasts.
            </Text>
          </View>

          {/* Value 2: Excellence */}
          <View className="w-full md:w-[30%] bg-slate-700 rounded-xl p-6 shadow-md">
            <View className="w-16 h-16 bg-blue-500 rounded-xl items-center justify-center mb-4 self-center">
              <Feather name="headphones" size={32} color="#fff" />
            </View>
            <Text className="text-2xl font-bold text-white text-center mb-4">Excellence</Text>
            <Text className="text-sm text-gray-300 text-center leading-relaxed">
              We strive for perfection in service delivery and continuously improve our processes to exceed expectations.
            </Text>
          </View>

          {/* Value 3: Innovation */}
          <View className="w-full md:w-[30%] bg-slate-700 rounded-xl p-6 shadow-md">
            <View className="w-16 h-16 bg-purple-500 rounded-xl items-center justify-center mb-4 self-center">
              <Feather name="lightbulb" size={32} color="#fff" />
            </View>
            <Text className="text-2xl font-bold text-white text-center mb-4">Innovation</Text>
            <Text className="text-sm text-gray-300 text-center leading-relaxed">
              We continuously seek new ideas and technologies to stay ahead, delivering cutting-edge solutions for our clients.
            </Text>
          </View>
        </View>
      </View>
      <Footer />
    </ScrollView>
  );
};

export default About;