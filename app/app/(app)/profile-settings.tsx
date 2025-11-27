import { View, Text, ScrollView, TouchableOpacity, TextInput, Switch } from 'react-native'
import React, { useState } from 'react'
import Header from '../components/app/Header';
import { Feather } from '@expo/vector-icons';

const ProfileSettings = () => {
  const [searchOpen, setSearchOpen] = useState(false);

  // Mock user data
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    location: 'New York, NY',
  });

  // Settings toggles
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    smsNotifications: true,
    profileVisibility: true,
  });

  const updateSetting = (key: string, value: boolean) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <Header onSearchClick={() => setSearchOpen(!searchOpen)} />

      <View className="px-4 py-6">
        <Text className="text-3xl font-bold text-gray-900 mb-2">Profile Settings</Text>
        <Text className="text-lg text-gray-600 mb-6">
          Manage your account, preferences and privacy settings
        </Text>

        {/* Personal Information */}
        <View className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <Text className="text-xl font-bold text-gray-900 mb-4">Personal Information</Text>
          <View className="space-y-4">
            <View>
              <Text className="text-sm font-medium text-gray-700 mb-1">Full Name</Text>
              <TextInput
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                value={user.name}
                onChangeText={(text) => setUser(prev => ({ ...prev, name: text }))}
              />
            </View>
            <View>
              <Text className="text-sm font-medium text-gray-700 mb-1">Email</Text>
              <TextInput
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                value={user.email}
                onChangeText={(text) => setUser(prev => ({ ...prev, email: text }))}
                keyboardType="email-address"
              />
            </View>
            <View>
              <Text className="text-sm font-medium text-gray-700 mb-1">Phone</Text>
              <TextInput
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                value={user.phone}
                onChangeText={(text) => setUser(prev => ({ ...prev, phone: text }))}
                keyboardType="phone-pad"
              />
            </View>
            <View>
              <Text className="text-sm font-medium text-gray-700 mb-1">Location</Text>
              <TextInput
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                value={user.location}
                onChangeText={(text) => setUser(prev => ({ ...prev, location: text }))}
              />
            </View>
          </View>
        </View>

        {/* Notification Settings */}
        <View className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <Text className="text-xl font-bold text-gray-900 mb-4">Notification Settings</Text>
          <View className="space-y-4">
            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Text className="text-sm font-medium text-gray-700">Email Notifications</Text>
                <Text className="text-xs text-gray-500">Receive updates via email</Text>
              </View>
              <Switch
                value={settings.emailNotifications}
                onValueChange={(value) => updateSetting('emailNotifications', value)}
              />
            </View>
            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Text className="text-sm font-medium text-gray-700">Push Notifications</Text>
                <Text className="text-xs text-gray-500">Receive push notifications</Text>
              </View>
              <Switch
                value={settings.pushNotifications}
                onValueChange={(value) => updateSetting('pushNotifications', value)}
              />
            </View>
            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Text className="text-sm font-medium text-gray-700">SMS Notifications</Text>
                <Text className="text-xs text-gray-500">Receive text messages</Text>
              </View>
              <Switch
                value={settings.smsNotifications}
                onValueChange={(value) => updateSetting('smsNotifications', value)}
              />
            </View>
          </View>
        </View>

        {/* Privacy Settings */}
        <View className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <Text className="text-xl font-bold text-gray-900 mb-4">Privacy Settings</Text>
          <View className="space-y-4">
            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Text className="text-sm font-medium text-gray-700">Profile Visibility</Text>
                <Text className="text-xs text-gray-500">Make your profile visible to others</Text>
              </View>
              <Switch
                value={settings.profileVisibility}
                onValueChange={(value) => updateSetting('profileVisibility', value)}
              />
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View className="space-y-3">
          <TouchableOpacity className="bg-emerald-600 rounded-lg p-4 items-center">
            <Text className="text-white font-medium">Save Changes</Text>
          </TouchableOpacity>
          <TouchableOpacity className="bg-red-600 rounded-lg p-4 items-center">
            <Text className="text-white font-medium">Delete Account</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  )
}

export default ProfileSettings
