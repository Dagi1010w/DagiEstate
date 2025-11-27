import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/app/Header';
import { useState } from 'react';
import { Feather } from '@expo/vector-icons';
import Footer from '../components/app/Footer';

const Contact = () => {
  const [searchOpen, setSearchOpen] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  });

  const handleSendMessage = () => {
    if (!formData.fullName || !formData.email || !formData.message) {
      Alert.alert('Missing Fields', 'Please fill in all required fields (*)');
      return;
    }

    // Simulate sending message
    Alert.alert(
      'Message Sent!',
      'Thank you for contacting us. We’ll get back to you within 24 hours.',
      [{ text: 'OK' }]
    );

    // Reset form
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      subject: 'General Inquiry',
      message: '',
    });
  };
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView>
        <Header onSearchClick={() => setSearchOpen(!searchOpen)} />

        {/* Hero Section */}
        <View className="bg-blue-50 py-12 px-4">
          <Text className="text-3xl md:text-5xl font-bold text-gray-900 text-center" style={{ fontFamily: 'DancingScript' }}>
            Contact Us
          </Text>
          <Text className="mt-4 text-lg md:text-lg text-gray-600 text-center max-w-3xl mx-auto">
            Get in touch with our expert team. We’re here to help you with all your real estate needs.
          </Text>
        </View>

        {/* Main Content */}
        <View className="py-12 px-4">
          <View className="flex-row flex-wrap gap-8">
            {/* Left Column: Get in Touch */}
            <View className="flex-1 min-w-[300px]">
              <Text className="text-3xl font-bold text-gray-900 mb-6">Get in Touch</Text>

              {/* Office Address */}
              <View className="flex-row items-start mb-6">
                <View className="w-12 h-12 bg-cyan-100 rounded-xl items-center justify-center mr-4">
                  <Feather name="map-pin" size={20} color="#0F766E" />
                </View>
                <View>
                  <Text className="text-lg font-medium text-gray-900">Office Address</Text>
                  <Text className="text-sm text-gray-600 mt-1">
                    123 Victoria Island, Lagos State
                    {'\n'}Nigeria, 101001
                  </Text>
                </View>
              </View>

              {/* Phone Numbers */}
              <View className="flex-row items-start mb-6">
                <View className="w-12 h-12 bg-cyan-100 rounded-xl items-center justify-center mr-4">
                  <Feather name="phone" size={20} color="#0F766E" />
                </View>
                <View>
                  <Text className="font-medium text-lg text-gray-900">Phone Numbers</Text>
                  <Text className="text-sm text-gray-600 mt-1">
                    +234 801 234 5678
                    {'\n'}+234 802 345 6789
                  </Text>
                </View>
              </View>

              {/* Email Address */}
              <View className="flex-row items-start">
                <View className="w-12 h-12 bg-cyan-100 rounded-xl items-center justify-center mr-4">
                  <Feather name="mail" size={20} color="#0F766E" />
                </View>
                <View>
                  <Text className="font-medium text-lg text-gray-900">Email Address</Text>
                  <Text className="text-sm text-gray-600 mt-1">info@socialestate.com</Text>
                </View>
              </View>
            </View>

            {/* Right Column: Send us a Message Form */}
            <View className="flex-1 min-w-[300px] bg-gray-50 rounded-xl p-6 shadow-md">
              <Text className="text-3xl font-bold text-gray-900 mb-6">Send us a Message</Text>

              {/* Full Name */}
              <View className="mb-4">
                <Text className="text-lg font-medium text-gray-700 mb-1">Full Name *</Text>
                <TextInput
                  className="border border-gray-300 rounded-lg px-4 py-3"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChangeText={(text) => setFormData({ ...formData, fullName: text })}
                  placeholderTextColor="#9CA3AF"
                />
              </View>

              {/* Email Address */}
              <View className="mb-4">
                <Text className="text-lg font-medium text-gray-700 mb-1">Email Address *</Text>
                <TextInput
                  className="border border-gray-300 rounded-lg px-4 py-3"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChangeText={(text) => setFormData({ ...formData, email: text })}
                  placeholderTextColor="#9CA3AF"
                  keyboardType="email-address"
                />
              </View>

              {/* Phone Number */}
              <View className="mb-4">
                <Text className="text-lg font-medium text-gray-700 mb-1">Phone Number</Text>
                <TextInput
                  className="border border-gray-300 rounded-lg px-4 py-3"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChangeText={(text) => setFormData({ ...formData, phone: text })}
                  placeholderTextColor="#9CA3AF"
                  keyboardType="phone-pad"
                />
              </View>

              {/* Subject */}
              <View className="mb-4">
                <Text className="text-lg font-medium text-gray-700 mb-1">Subject *</Text>
                <TouchableOpacity className="border border-gray-300 rounded-lg px-4 py-3 flex-row items-center justify-between">
                  <Text className="text-gray-700">{formData.subject}</Text>
                  <Feather name="chevron-down" size={16} color="#6B7280" />
                </TouchableOpacity>
              </View>

              {/* Message */}
              <View className="mb-6">
                <Text className="text-lg font-medium text-gray-700 mb-1">Message *</Text>
                <TextInput
                  className="border border-gray-300 rounded-lg px-4 py-3 h-32"
                  placeholder="Type your message here..."
                  value={formData.message}
                  onChangeText={(text) => setFormData({ ...formData, message: text })}
                  placeholderTextColor="#9CA3AF"
                  multiline
                  textAlignVertical="top"
                />
              </View>

              {/* Submit Button */}
              <TouchableOpacity
                className="bg-emerald-600 rounded-xl py-3 items-center"
                onPress={handleSendMessage}
              >
                <Text className="text-white text-xl font-medium">Send Message</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* WhatsApp Floating Icon (Bottom Right) */}
        <TouchableOpacity className="absolute bottom-6 right-6 w-12 h-12 bg-green-500 rounded-full items-center justify-center">
          <Feather name="message-circle" size={24} color="#fff" />
        </TouchableOpacity>
        <Footer />
      </ScrollView>
    </SafeAreaView>
  )
}

export default Contact


