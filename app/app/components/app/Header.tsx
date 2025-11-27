 // app/components/Header.tsx
import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Alert,
  Platform
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Ionicons } from '@expo/vector-icons';
import { usePathname, useRouter } from 'expo-router';
import Button from '../core/Button';
import { useSession } from '@/context/AuthContext';
import "@/context/AuthContext";


interface HeaderProps {
  onSearchClick: () => void;
}


export default function Header({ onSearchClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [messageCount, setMessageCount] = useState(5); // Demo message count; integrate with actual data source
  const pathname = usePathname();
  const { user, signOut } = useSession();
      const router = useRouter();

   const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Properties', path: '/Properties' },
    { name: 'About Us', path: '/About' },
    { name: 'Contact', path: '/Contact' },
    { name: 'FAQ', path: '/FAQ' },
    { name: 'Dashboard', path: '/Dashboard' },
  ];

  const handleLogout = () => {
          console.log('Logout button pressed');
          if(Platform.OS === 'web'){
              if (window.confirm("Are you sure you want to logout?")){
                  console.log('User confirmed logout on web');
                  signOut();
              }
          } else {
              Alert.alert(
                  "Logout",
                  "Are you sure you want to logout?",
                  [
                      {
                          text: "Cancel",
                          style: "cancel"
                      },
                      {
                          text: "Logout",
                          onPress: () => {
                          console.log('User confirmed logout on mobile');
                          signOut();
                      },
                          style: "destructive"
                      }
                  ],
                  { cancelable: true }
              );
          }
      }

  return (
    <SafeAreaView className="bg-white border-b border-gray-200">
      <View className="flex-row items-center justify-between h-16">
        {/* Logo */}
        <View className="flex-row items-center ">
          <View className="w-6 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 items-center justify-center">
            <Feather name="home" size={24} color="#fff" />
          </View>
           <View className="w-10 h-10 rounded-lg bg-green-700 items-center justify-center mr-3 ">
            <Ionicons name="home" size={20} color="white" />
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
    className="text-4xl font-extrabold text-black font-serif pl-2"
  >
    Estate
  </Text>
</View>

        </View>

        <View className="flex-row items-center md:hidden">
          <TouchableOpacity className="relative p-2 mr-2" onPress={() => { /* Handle notification press */ }}>
            <Feather name="bell" size={24} color="#4B5563" />
            {messageCount > 0 && (
              <View className="absolute -top-1 -right-1 bg-red-500 rounded-full w-5 h-5 items-center justify-center">
                <Text className="text-white text-xs font-bold">{messageCount > 99 ? '99+' : messageCount}</Text>
              </View>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <Feather name="x" size={24} color="#4B5563" />
            ) : (
              <Feather name="menu" size={24} color="#4B5563" />
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <View className="md:hidden border-t border-gray-200 bg-white px-4 py-3  space-y-3">
          {navItems.map((item) => (
            <TouchableOpacity key={item.path} onPress={() => router.push(item.path as any)}>
              {item.name === 'Dashboard' ? (
                <View className="flex-row items-center py-2 ">
                  <Ionicons
                    name="grid"
                    size={20}
                    color={isActive(item.path) ? '#15803d' : '#6b7280'}
                  />
                  <Text
                    className={`text-2xl ml-2 ${
                      isActive(item.path)
                        ? 'font-bold text-green-700'
                        : 'font-medium text-gray-500'
                    }`}
                  >
                    {item.name}
                  </Text>
                </View>
              ) : (
                <Text
                  className={`py-2 text-2xl ${
                    isActive(item.path)
                      ? 'font-bold text-green-700'
                      : 'font-medium text-gray-500'
                  }`}
                >
                  {item.name}
                </Text>
              )}
            </TouchableOpacity>
          ))}
          <Button
        onPress={() => router.push('/PostProperty' as any)}
        variant="primary"
        className="rounded-2xl shadow-lg mt-5">
          <View className="flex-row items-center justify-center">
            <Feather name="plus" size={20} color="white" />
            <Text className='text-white text-center font-semibold ml-2'>
              Post Property
            </Text>
          </View>
        </Button>
          <Button
        onPress={handleLogout}
        variant="danger"
        className="rounded-2xl shadow-lg mt-5">
          <Text className='text-white text-center font-semibold'>
              Logout
          </Text>
        </Button>
        </View>
      )}
    </SafeAreaView>
  );
}