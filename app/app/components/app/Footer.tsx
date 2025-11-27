// app/components/Footer.tsx
import React from 'react';
import {
  View,
  Text,
  Pressable,
  Linking,
  Dimensions,
} from 'react-native';
import { Feather, Ionicons, Entypo, FontAwesome } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const isTablet = width >= 768;

export default function Footer() {
  const socialIcons = [
    { name: 'facebook', icon: 'facebook', color: '#1877f2' },
    { name: 'twitter', icon: 'twitter', color: '#1da1f2' },
    { name: 'instagram', icon: 'instagram', color: '#e1306c' },
    { name: 'linkedin', icon: 'linkedin', color: '#0a66c2' },
  ];

  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'Properties', href: '/Properties' },
    { label: 'About Us', href: '/About' },
    { label: 'Contact', href: '/Contact' },
  ];

  const propertyTypes = [
    'Houses',
    'Bungalows',
    'Land',
    'For Sale',
    'Featured Listings',
  ];

  const contactInfo = [
    {
      icon: 'map-pin',
      value: '123 Real Estate Ave, Suite 100\nLos Angeles, CA 90001',
    },
    {
      icon: 'phone',
      value: '+1 (555) 123-4567',
      action: () => Linking.openURL('tel:+15551234567'),
    },
    {
      icon: 'mail',
      value: 'info@socialestate.com',
      action: () => Linking.openURL('mailto:info@socialestate.com'),
    },
  ];

  const handleSocialPress = (platform: string) => {
    // In a real app, link to your social profiles
    console.log(`Open ${platform}`);
  };

  const handleLinkPress = (href: string) => {
    // In a real app, use router.push(href)
    console.log('Navigate to:', href);
  };

  return (
    <View className="bg-gray-900 py-8 px-4">
      <View className="max-w-6xl mx-auto">
        {/* Grid */}
        <View
          className={`${
            isTablet ? 'flex-row flex-wrap' : 'space-y-8'
          } mb-10`}
        >
          {/* Column 1: Logo + Social */}
          <View
            className={`${
              isTablet ? 'w-1/2 pr-4 mb-6' : 'w-full'
            } ${isTablet ? 'pr-4' : ''}`}
          >
            <View className="flex-row items-center mb-4">
              
              <View className="w-10 h-10 rounded-lg bg-green-700 items-center justify-center mr-3">
                <Ionicons name="home" size={24} color="white" />
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
  <Text
    style={{ fontFamily: 'cursive' }}
    className="text-4xl font-extrabold text-green-500 font-serif"
  >
    Dagi
  </Text>
  <Text
    style={{ fontFamily: 'cursive' }}
    className="text-4xl font-extrabold text-white font-serif pl-2"
  >
     Estate
  </Text>
</View>

            </View>
            <Text className="text-gray-300 text-xl mb-4 leading-relaxed">
              Your trusted partner in finding the perfect property. Making real
              estate accessible to everyone.
            </Text>
            <View className="flex-row space-x-3">
              {socialIcons.map((social) => (
                <Pressable
                  key={social.name}
                  onPress={() => handleSocialPress(social.name)}
                  className="p-2 m-2 bg-gray-800 rounded-lg"
                  android_ripple={{ color: social.color }}
                >
                  {social.icon === 'facebook' && (
                    <Entypo name="facebook" size={26} color={social.color} />
                  )}
                  {social.icon === 'twitter' && (
                    <FontAwesome name="twitter" size={26} color={social.color} />
                  )}
                  {social.icon === 'instagram' && (
                    <FontAwesome name="instagram" size={26} color={social.color} />
                  )}
                  {social.icon === 'linkedin' && (
                    <FontAwesome name="linkedin" size={26} color={social.color} />
                  )}
                </Pressable>
              ))}
            </View>
          </View>

          {/* Column 2: Quick Links */}
          <View
            className={`${
              isTablet ? 'w-1/2 pl-4 mb-6' : 'w-full'
            } ${!isTablet ? 'pt-4' : ''}`}
          >
            <Text className="text-white font-semibold mb-1 text-2xl">Quick Links</Text>
            <View className="space-y-2 ">
              {quickLinks.map((link, index) => (
                <Pressable
                  key={index}
                  onPress={() => handleLinkPress(link.href)}
                >
                  <Text className="text-gray-300 text-xl hover:text-green-500">
                    {link.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Column 3: Property Types */}
          <View
            className={`${
              isTablet ? 'w-1/2 pr-4 mt-6' : 'w-full'
            } ${isTablet ? 'pr-4' : ''}`}
          >
            <Text className="text-white font-semibold mt-4 text-2xl mb-1">
              Property Types
            </Text>
            <View className="space-y-2">
              {propertyTypes.map((type, index) => (
                <Pressable key={index}>
                  <Text className="text-gray-300 hover:text-green-500 text-xl">
                    {type}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Column 4: Contact */}
          <View
            className={`${
              isTablet ? 'w-1/2 pl-4 mt-6' : 'w-full'
            } ${!isTablet ? 'pt-4' : ''}`}
          >
            <Text className="text-white font-semibold mb-4 text-2xl">Contact Us</Text>
            <View className="space-y-3">
              {contactInfo.map((item, index) => (
                <Pressable
                  key={index}
                  onPress={item.action}
                  disabled={!item.action}
                >
                  <View className="flex-row items-start">
                    <View className="mr-3 mt-0.5">
                      {item.icon === 'map-pin' && (
                        <Feather name="map-pin" size={20} color="#166534" />
                      )}
                      {item.icon === 'phone' && (
                        <Feather name="phone" size={20} color="#166534" />
                      )}
                      {item.icon === 'mail' && (
                        <Feather name="mail" size={20} color="#166534" />
                      )}
                    </View>
                    <Text className="text-gray-300 text-xl">
                      {item.value}
                    </Text>
                  </View>
                </Pressable>
              ))}
            </View>
          </View>
        </View>

        {/* Copyright */}
        <View className="pt-6 border-t border-gray-800">
          <Text className="text-center text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Social Estate. All rights reserved.
          </Text>
        </View>
      </View>
    </View>
  );
}