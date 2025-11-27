import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React from 'react'
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/app/Header';
import { Feather } from '@expo/vector-icons';
import FAQItem from '../components/app/FAQItem';
import Footer from '../components/app/Footer';

const FAQ = () => {
     const [searchOpen, setSearchOpen] = useState(false);
     const [activeCategory, setActiveCategory] = useState('all');


  // Sample FAQ data
  const faqData = [
    {
      id: 1,
      question: "What documents do I need to buy a property in Nigeria?",
      answer: "To buy a property in Nigeria, you typically need: 1. Certificate of Occupancy (C of O), 2. Deed of Assignment or Conveyance, 3. Survey Plan, 4. Governor’s Consent (if applicable), 5. Tax Clearance Certificate, and 6. Letter of Administration or Probate (if inheritance). Always consult a legal professional before finalizing any transaction.",
      category: 'buying',
    },
    {
      id: 2,
      question: "How long does it take to complete a property purchase in Nigeria?",
      answer: "The timeline varies but generally takes 2–8 weeks depending on the complexity of the transaction, availability of documents, and whether you're using a mortgage. Cash transactions are usually faster (2–4 weeks), while financed purchases may take longer due to bank processing.",
      category: 'buying',
    },
    {
      id: 3,
      question: "Can foreigners own property in Nigeria?",
      answer: "Yes, foreigners can own property in Nigeria, but there are restrictions. Foreigners cannot own land outright under the Land Use Act — they can lease land for up to 99 years. For residential properties, foreigners can acquire ownership through leasehold agreements or by purchasing shares in a Nigerian company that owns the property.",
      category: 'buying',
    },
    {
      id: 4,
      question: "What are the costs involved in selling a property in Nigeria?",
      answer: "Selling a property in Nigeria involves: 1. Estate agent commission (typically 3–6%), 2. Capital Gains Tax (0.5–1% of profit), 3. Stamp Duty (0.5–1% of sale price), 4. Legal fees (1–2%), and 5. Advertising/marketing costs. Some sellers also pay for valuation reports or home staging.",
      category: 'selling',
    },
    {
      id: 5,
      question: "How do I prepare my property for sale?",
      answer: "To prepare your property for sale: 1. Declutter and deep clean, 2. Make minor repairs (leaky faucets, paint touch-ups), 3. Stage the home to highlight its best features, 4. Take high-quality photos, 5. Get a professional valuation, and 6. Gather all legal documents (title, survey, tax receipts). A well-prepared home sells faster and at a higher price.",
      category: 'selling',
    },
    {
      id: 6,
      question: "Do I need a real estate agent to sell my property?",
      answer: "While not legally required, using a licensed real estate agent is highly recommended. Agents have market knowledge, access to buyers, negotiation skills, and experience handling paperwork. They can help you price your property correctly, market it effectively, and avoid common pitfalls during the sale process.",
      category: 'selling',
    },
    {
      id: 7,
      question: "What is the difference between a deed and a certificate of occupancy?",
      answer: "A Certificate of Occupancy (C of O) is issued by the state government and proves legal ownership of land. A Deed of Assignment transfers ownership from one party to another. You need both: C of O to prove the land is legally owned by the seller, and Deed to transfer ownership to you. Without these, your transaction may be invalid.",
      category: 'general',
    },
    {
      id: 8,
      question: "How do I verify a property’s ownership in Nigeria?",
      answer: "To verify ownership: 1. Visit the State Lands Registry to search for the property’s title, 2. Check the Survey Plan and Governor’s Consent, 3. Confirm the seller’s name matches the title document, 4. Engage a lawyer to conduct due diligence, and 5. Cross-check with the National Identity Management Commission (NIMC) if needed. Never rely solely on verbal assurances.",
      category: 'general',
    },
    {
      id: 9,
      question: "Can I use a mortgage to buy a property in Nigeria?",
      answer: "Yes, you can use a mortgage to buy a property in Nigeria. Banks and financial institutions offer mortgage loans for residential and commercial properties. Requirements include: proof of income, employment verification, credit history, down payment (usually 20–30%), and collateral. Mortgage terms typically range from 5 to 25 years.",
      category: 'buying',
    },
    {
      id: 10,
      question: "What happens if I discover a defect after buying a property?",
      answer: "If you discover a defect after purchase, your options depend on the contract. If the seller concealed defects, you may have legal recourse. Always include a clause in the agreement allowing for post-purchase inspections. In some cases, you can sue for damages or rescind the contract. Consult a lawyer immediately if you suspect fraud or misrepresentation.",
      category: 'buying',
    },
    {
      id: 11,
      question: "Is it safe to buy property online in Nigeria?",
      answer: "Buying property online can be safe if done through reputable platforms and verified agents. Always: 1. Verify the agent/company, 2. Request physical documentation, 3. Conduct an in-person inspection, 4. Use escrow services for payments, and 5. Hire a lawyer to review contracts. Avoid deals that seem too good to be true or pressure you to act quickly.",
      category: 'general',
    },
    {
      id: 12,
      question: "What is the role of a real estate agent in Nigeria?",
      answer: "Real estate agents in Nigeria act as intermediaries between buyers and sellers. Their roles include: 1. Marketing properties, 2. Finding qualified buyers, 3. Negotiating prices, 4. Guiding clients through legal and financial processes, 5. Providing market insights, and 6. Ensuring compliance with regulations. Licensed agents are registered with the Estate Surveyors and Valuers Registration Board of Nigeria (ESVARBON).",
      category: 'general',
    },
    {
      id: 13,
      question: "How do I calculate property taxes in Nigeria?",
      answer: "Property taxes vary by state but are generally calculated based on: 1. Property value (assessed by the state government), 2. Location (urban vs. rural), and 3. Type of property (residential, commercial, industrial). Rates range from 0.5% to 2% of the assessed value annually. Some states offer discounts for early payment or penalties for late payment.",
      category: 'selling',
    },
    {
      id: 14,
      question: "Can I rent out my property while still paying a mortgage?",
      answer: "Yes, you can rent out your property while paying a mortgage. Many investors do this to generate rental income that helps cover mortgage payments. Ensure your mortgage agreement allows leasing — most do. Also, inform your lender if you plan to rent, as some require notification. Renting can also increase your creditworthiness over time.",
      category: 'general',
    },
    {
      id: 15,
      question: "What should I look for in a property management company?",
      answer: "When choosing a property management company, look for: 1. Licensing and registration with ESVARBON, 2. Experience in your area, 3. Transparent fee structure, 4. Good reviews/testimonials, 5. Strong tenant screening process, 6. Maintenance and repair capabilities, and 7. Communication responsiveness. Always sign a written agreement outlining responsibilities and expectations.",
      category: 'selling',
    },
  ];

  const filteredFAQs = faqData.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );


  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView>
        <Header onSearchClick={() => setSearchOpen(!searchOpen)} />

      {/* Hero Section */}
      <View className="bg-gradient-to-r from-blue-50 to-purple-50 py-12 px-4">
        <Text className="text-3xl md:text-5xl font-bold text-gray-900 text-center" style={{ fontFamily: 'DancingScript' }}>
          Frequently Asked Questions
        </Text>
        <Text className="mt-4 text-base md:text-lg text-gray-600 text-center max-w-3xl mx-auto">
          Find answers to common questions about buying, selling, and working with Social Estate. Our comprehensive FAQ covers everything you need to know about real estate in Nigeria.
        </Text>
      </View>

      {/* Category Tabs */}
      <View className="py-6 px-4 bg-white border-b border-gray-200">
        <View className="flex-row flex-wrap justify-center gap-3">
          <TouchableOpacity
            className={`px-4 py-2 rounded-xl shadow-md ${
              activeCategory === 'all'
                ? 'bg-emerald-600'
                : 'bg-blue-100'
            }`}
            onPress={() => setActiveCategory('all')}
          >
            <View className="flex-row items-center space-x-2">
              <Feather name="help-circle" size={16} color={activeCategory === 'all' ? '#fff' : '#0F766E'} />
              <Text className={`font-medium ${activeCategory === 'all' ? 'text-white' : 'text-blue-800'}`}>
                All Questions
              </Text>
              <View className={`w-6 h-6 rounded-full items-center justify-center ${activeCategory === 'all' ? 'bg-emerald-500' : 'bg-blue-200'}`}>
                <Text className={`text-xs ${activeCategory === 'all' ? 'text-white' : 'text-blue-800'}`}>15</Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            className={`px-4 py-2 rounded-xl shadow-md ${
              activeCategory === 'buying'
                ? 'bg-blue-600'
                : 'bg-blue-100'
            }`}
            onPress={() => setActiveCategory('buying')}
          >
            <View className="flex-row items-center space-x-2">
              <Feather name="home" size={16} color={activeCategory === 'buying' ? '#fff' : '#3B82F6'} />
              <Text className={`font-medium ${activeCategory === 'buying' ? 'text-white' : 'text-blue-800'}`}>
                Buying
              </Text>
              <View className={`w-6 h-6 rounded-full items-center justify-center ${activeCategory === 'buying' ? 'bg-blue-500' : 'bg-blue-200'}`}>
                <Text className={`text-xs ${activeCategory === 'buying' ? 'text-white' : 'text-blue-800'}`}>5</Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            className={`px-4 py-2 rounded-xl shadow-md ${
              activeCategory === 'selling'
                ? 'bg-green-600'
                : 'bg-green-100'
            }`}
            onPress={() => setActiveCategory('selling')}
          >
            <View className="flex-row items-center space-x-2">
              <Feather name="tag" size={16} color={activeCategory === 'selling' ? '#fff' : '#10B981'} />
              <Text className={`font-medium ${activeCategory === 'selling' ? 'text-white' : 'text-green-800'}`}>
                Selling
              </Text>
              <View className={`w-6 h-6 rounded-full items-center justify-center ${activeCategory === 'selling' ? 'bg-green-500' : 'bg-green-200'}`}>
                <Text className={`text-xs ${activeCategory === 'selling' ? 'text-white' : 'text-green-800'}`}>5</Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            className={`px-4 py-2 rounded-xl shadow-md ${
              activeCategory === 'general'
                ? 'bg-purple-600'
                : 'bg-purple-100'
            }`}
            onPress={() => setActiveCategory('general')}
          >
            <View className="flex-row items-center space-x-2">
              <Feather name="info" size={16} color={activeCategory === 'general' ? '#fff' : '#9333EA'} />
              <Text className={`font-medium ${activeCategory === 'general' ? 'text-white' : 'text-purple-800'}`}>
                General
              </Text>
              <View className={`w-6 h-6 rounded-full items-center justify-center ${activeCategory === 'general' ? 'bg-purple-500' : 'bg-purple-200'}`}>
                <Text className={`text-xs ${activeCategory === 'general' ? 'text-white' : 'text-purple-800'}`}>5</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* FAQ List */}
      <View className="py-8 px-4">
        <Text className="text-2xl font-bold text-gray-900 mb-2">All Questions</Text>
        <Text className="text-sm text-gray-600 mb-6">
          {filteredFAQs.length} questions found
        </Text>

        {filteredFAQs.map((item) => (
          <FAQItem key={item.id} item={item} />
        ))}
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

export default FAQ




