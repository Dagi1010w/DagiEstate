import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import Animated, { FadeIn, FadeOut, useAnimatedStyle, useSharedValue, withTiming, Easing } from 'react-native-reanimated';

interface FAQItemProps {
  item: {
    id: number;
    question: string;
    answer: string;
    category: string;
  };
}

const FAQItem: React.FC<FAQItemProps> = ({ item }) => {
  const [expanded, setExpanded] = useState(false);
  const rotation = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const toggleExpand = () => {
    setExpanded(!expanded);
    rotation.value = withTiming(expanded ? 0 : 180, { duration: 300, easing: Easing.inOut(Easing.ease) });
  };

  return (
    <TouchableOpacity
      className="bg-white rounded-xl p-4 mb-4 shadow-sm border border-gray-200"
      onPress={toggleExpand}
    >
      <View className="flex-row items-start justify-between">
        <View className="flex-1 mr-2">
          <Text className="text-lg font-medium text-gray-900">{item.question}</Text>
        </View>
        <Animated.View style={animatedStyle}>
          <Feather
            name={expanded ? "minus" : "plus"}
            size={20}
            color="#6B7280"
          />
        </Animated.View>
      </View>

      {expanded && (
        <Animated.View
          className="mt-4 pt-4 border-t border-gray-200"
          entering={FadeIn.duration(400).easing(Easing.inOut(Easing.ease))}
          exiting={FadeOut.duration(300).easing(Easing.inOut(Easing.ease))}
        >
          <Text className="text-sm text-gray-600 leading-relaxed">
            {item.answer}
          </Text>
        </Animated.View>
      )}
    </TouchableOpacity>
  );
};

export default FAQItem;
