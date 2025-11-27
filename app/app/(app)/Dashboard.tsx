import { View, Text, ScrollView, TouchableOpacity, Image, TextInput, Alert } from 'react-native'
import React, { useState, useEffect, type ComponentProps } from 'react'
import Header from '../components/app/Header';
import PropertyCard from '../components/app/PropertyCard';
import { useSavedProperties } from '../../context/SavedPropertiesContext';
import { useSession } from '../../context/AuthContext';
import { Feather } from '@expo/vector-icons';
import Footer from '../components/app/Footer';
import * as ImagePicker from 'expo-image-picker';
import defaultAvatar from '../../assets/images/user.png';

// Helper type for Feather icon names
type FeatherName = ComponentProps<typeof Feather>['name'];


const Dashboard = () => {
     const [searchOpen, setSearchOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('overview');
    // pagination for saved properties
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 6;
  const [avatarLocalUri, setAvatarLocalUri] = useState<string | null>(null);

  // All hooks must be called before any conditional returns
  const { saved } = useSavedProperties();
  const { user: authUser } = useSession();

  // Mock recent searches and messages (could be wired to persistence later)
  const [recentSearches] = useState<string[]>([
    '2 bedroom apartments in New York',
    'Houses under $500k in Denver',
    'Land plots near Austin',
  ]);

  const [messages] = useState<{ id: number; from: string; text: string }[]>([
    { id: 1, from: 'Agent Lisa', text: 'Is the property still available?' },
    { id: 2, from: 'John Smith', text: 'Can we schedule a viewing?' },
  ]);





  // Reset pagination when saved list changes so dashboard shows newest saved on page 1
  useEffect(() => {
    setCurrentPage(1);
  }, [saved.length]);



  async function pickImage() {
    // Example using Expo ImagePicker
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert("Permission required", "We need permission to access photos.");
      return;
    }
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });

    // Fix: res.canceled === true means user cancelled — return early
    if (res.canceled) return;
    // new API returns assets array; guard access
    const uri = (res as any).assets?.[0]?.uri ?? (res as any).uri;
    if (!uri) return;
    setAvatarLocalUri(uri);
    // Optionally upload immediately or wait for Save Changes
  }





  // small map from tailwind-style text color tokens to hex used for icons
  const iconColorMap: Record<string, string> = {
    'text-red-600': '#dc2626',
    'text-blue-600': '#2563eb',
    'text-green-600': '#16a34a',
    'text-purple-600': '#7c3aed',
  };

  const stats: { label: string; value: number; icon: FeatherName; color: string; textColor: string }[] = [
    { label: "Saved Properties", value: saved.length, icon: "heart", color: "bg-red-100", textColor: "text-red-600" },
    { label: "Recent Searches", value: 3, icon: "search", color: "bg-blue-100", textColor: "text-blue-600" },
    { label: "Messages", value: 2, icon: "message-square", color: "bg-green-100", textColor: "text-green-600" },
    { label: "Profile Views", value: 24, icon: "eye", color: "bg-purple-100", textColor: "text-purple-600" },
  ];
  return (
    <ScrollView>
      <View>
          <Header onSearchClick={() => setSearchOpen(!searchOpen)} />

        {/* Header Section */}
        <View className="bg-white py-6 px-4 border-b border-gray-200">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center space-x-3 mr-2">
              <Image
                // Use local selection first, then default avatar
                source={avatarLocalUri ? { uri: avatarLocalUri } : defaultAvatar}
                className="w-16 h-16 rounded-full mr-4"
                resizeMode="cover"
              />
              <View>
                <Text className="text-2xl font-bold text-gray-900">Welcome, {authUser?.name ?? 'Guest'}!</Text>
                <Text className="text-sm text-gray-600">Manage your properties</Text>
              </View>
            </View>

            <TouchableOpacity className="bg-emerald-600 rounded-xl px-4 py-2">
              <View className="flex-row items-center space-x-2">
                <Feather name="plus" size={18} color="#fff" />
                <Text className="text-white font-medium">Post Property</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Main Content */}
        <View className="flex-row flex-wrap gap-6 py-6 px-4">
          {/* Left Sidebar */}
          <View className="w-full md:w-[250px] bg-white rounded-xl p-4 shadow-sm">
            <View className="space-y-4">
              <TouchableOpacity
                className={`flex-row items-center space-x-3 p-3 rounded-lg ${
                  activeTab === 'overview' ? 'bg-emerald-50 border-l-4 border-emerald-600' : ''
                }`}
                onPress={() => setActiveTab('overview')}
              >
                <Feather name="grid" size={28} color={activeTab === 'overview' ? '#059669' : '#6B7280'} />
                <Text className={`ml-4 text-lg font-medium ${activeTab === 'overview' ? 'text-emerald-600' : 'text-gray-700'}`}>
                  Overview
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                className={`flex-row items-center space-x-3 p-3 rounded-lg ${
                  activeTab === 'saved' ? 'bg-emerald-50 border-l-4 border-emerald-600' : ''
                }`}
                onPress={() => setActiveTab('saved')}
              >
                <Feather name="heart" size={28} color={activeTab === 'saved' ? '#059669' : '#6B7280'} />
                <Text className={`ml-4 text-lg font-medium ${activeTab === 'saved' ? 'text-emerald-600' : 'text-gray-700'}`}>
                  Saved Properties ({saved.length})
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                className={`flex-row items-center space-x-3 p-3 rounded-lg ${
                  activeTab === 'searches' ? 'bg-emerald-50 border-l-4 border-emerald-600' : ''
                }`}
                onPress={() => setActiveTab('searches')}
              >
                <Feather name="search" size={28} color={activeTab === 'searches' ? '#059669' : '#6B7280'} />
                <Text className={`ml-4 text-lg font-medium ${activeTab === 'searches' ? 'text-emerald-600' : 'text-gray-700'}`}>
                  Recent Searches
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                className={`flex-row items-center space-x-3 p-3 rounded-lg ${
                  activeTab === 'messages' ? 'bg-emerald-50 border-l-4 border-emerald-600' : ''
                }`}
                onPress={() => setActiveTab('messages')}
              >
                <Feather name="message-square" size={28} color={activeTab === 'messages' ? '#059669' : '#6B7280'} />
                <Text className={`ml-4 text-lg font-medium ${activeTab === 'messages' ? 'text-emerald-600' : 'text-gray-700'}`}>
                  Messages
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                className={`flex-row items-center space-x-3 p-3 rounded-lg ${
                  activeTab === 'profile' ? 'bg-emerald-50 border-l-4 border-emerald-600' : ''
                }`}
                onPress={() => setActiveTab('profile')}
              >
                <Feather name="user" size={28} color={activeTab === 'profile' ? '#059669' : '#6B7280'} />
                <Text className={`ml-4 text-lg font-medium ${activeTab === 'profile' ? 'text-emerald-600' : 'text-gray-700'}`}>
                  Profile Settings
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Main Content Area */}
          <View className="flex-1 min-w-[300px]">
            {/* Stats Cards */}
           


            {/* Bottom content area: changes based on selected tab */}
            <View className="bg-white rounded-xl p-6 shadow-sm mt-6">
              {activeTab === 'overview' && (
                <>
                 <View className="flex-row flex-wrap gap-4 mb-6">
              {stats.map((stat, index) => (
                <View
                  key={index}
                  className="flex-1 min-w-[180px] bg-white rounded-xl p-4 shadow-sm border border-gray-200"
                >
                  <View className="flex-row items-center justify-between">
                    <View>
                      <Text className="text-lg text-gray-900">{stat.label}</Text>
                      <Text className={`text-2xl font-bold ${stat.textColor}`}>{stat.value}</Text>
                    </View>
                    <View className={`w-12 h-12 rounded-xl ${stat.color} items-center justify-center`}>
                      <Feather name={stat.icon} size={24} color={iconColorMap[stat.textColor] ?? '#111827'} />
                    </View>
                  </View>
                </View>
              ))}
            </View>
                  <Text className="text-xl font-bold text-gray-900 mb-4">Recent Activity</Text>
                  <Text className="text-sm text-gray-600">No recent activity yet. Start browsing or posting properties to see updates here.</Text>
                </>
              )}

              {activeTab === 'saved' && (
                <>
                  <Text className="text-2xl font-bold text-gray-900 mb-4">Saved Properties</Text>
                  {saved.length === 0 ? (
                    <Text className="text-lg text-gray-600">You haven't saved any properties yet. Tap the heart on a property to save it.</Text>
                  ) : (
                    <>
                      <View className="space-y-4">
                        {saved
                          .slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)
                          .map((p) => (
                            <PropertyCard key={p.id} property={p} />
                          ))}
                      </View>

                      {/* Pagination controls */}
                      <View className="flex-row items-center justify-between mt-4">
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
                </>
              )}

              {activeTab === 'searches' && (
                <>
                  <Text className="text-2xl font-bold text-gray-900 mb-4">Recent Searches</Text>
                  {recentSearches.map((s, i) => (
                    <View key={i} className="m-2">
                      <Text className="text-xl text-black">{s}</Text>
                    </View>
                  ))}
                </>
              )}

              {activeTab === 'messages' && (
                <>
                  <Text className="text-2xl font-bold text-gray-900 mb-4">Messages</Text>
                  <Text className="text-lg text-gray-600">There are no messages.</Text>
                </>
              )}

              {activeTab === 'profile' && (
                <>
                  <View className="p-6">

      <View className="space-y-4">
        <View className="items-center mb-6">
          <Image
            source={avatarLocalUri ? { uri: avatarLocalUri } : defaultAvatar}
            className="w-24 h-24 rounded-full mb-2"
            style={{ width: 96, height: 96, borderRadius: 48 }}
            resizeMode="cover"
          />
          <TouchableOpacity onPress={pickImage} className="bg-emerald-600 rounded-lg px-4 py-2">
            <Text className="text-white font-medium">Edit Profile Picture</Text>
          </TouchableOpacity>
        </View>

        <View>
          <Text className="text-xl font-medium text-gray-700 mb-1">Full Name</Text>
          <TextInput
            className="border border-gray-300 rounded-lg px-3 py-2 text-lg"
            value={authUser?.name ?? ""}
            placeholder="Enter your full name"
            editable={false}
          />
        </View>

        <View>
          <Text className="text-xl font-medium text-gray-700 mb-1">Email</Text>
          <TextInput
            className="border border-gray-300 rounded-lg px-3 py-2 text-lg"
            value={authUser?.email ?? ""}
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            editable={false}
          />
        </View>


      </View>
    </View>
                </>
              )}
            </View>
          </View>
        </View>

        
      </View>
      <Footer />
    </ScrollView>
  )
}

export default Dashboard
