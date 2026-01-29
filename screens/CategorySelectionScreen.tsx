import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { s } from 'react-native-wind';
import { AvoidScreen } from '../components/AvoidingView';
import { useTheme } from '../contexts/ThemeContext';
import { techCategories } from '../data/techCategories';
import { TechCategory } from '../types';

interface CategorySelectionScreenProps {
  onSelectCategory: (category: TechCategory) => void;
  onOpenSettings: () => void;
}

export const CategorySelectionScreen: React.FC<CategorySelectionScreenProps> = ({
  onSelectCategory,
  onOpenSettings
}) => {
  const { isDark } = useTheme();
  const [selectedDifficulty, setSelectedDifficulty] = useState<'Junior' | 'Mid' | 'Senior' | 'Mixed'>('Mixed');

  const difficulties = [
    { id: 'Junior', label: 'Junior', description: 'Entry level questions', color: '#10B981' },
    { id: 'Mid', label: 'Mid-Level', description: 'Intermediate questions', color: '#F59E0B' },
    { id: 'Senior', label: 'Senior', description: 'Advanced questions', color: '#EF4444' },
    { id: 'Mixed', label: 'Mixed', description: 'All difficulty levels', color: '#8B5CF6' }
  ];

  const handleCategorySelect = (category: TechCategory) => {
    onSelectCategory(category);
  };

  return (
    <AvoidScreen>
      <View style={s`flex-1 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
        {/* Header */}
        <View style={s`px-6 py-4 border-b border-gray-200 dark:border-gray-700 ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
          <View style={s`flex-row items-center justify-between mb-4`}>
            <Text style={s`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              TechIQ Interview
            </Text>
            <Pressable
              onPress={onOpenSettings}
              style={s`p-2 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}
            >
              <Ionicons 
                name="settings-outline" 
                size={24} 
                color={isDark ? '#FFFFFF' : '#000000'} 
              />
            </Pressable>
          </View>
          
          <Text style={s`text-base ${isDark ? 'text-gray-300' : 'text-gray-600'} mb-4`}>
            Select your tech specialization and prepare for professional interviews
          </Text>

          {/* Difficulty Selection */}
          <View style={s`mb-4`}>
            <Text style={s`text-sm font-medium mb-2 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
              Difficulty Level
            </Text>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false} 
              style={s`flex-row`}
            >
              {difficulties.map((difficulty) => (
                <Pressable
                  key={difficulty.id}
                  onPress={() => setSelectedDifficulty(difficulty.id as any)}
                  style={s`mr-3 px-4 py-2 rounded-lg border ${
                    selectedDifficulty === difficulty.id
                      ? 'border-orange-500 bg-orange-500'
                      : `border-gray-300 dark:border-gray-600 ${isDark ? 'bg-gray-800' : 'bg-white'}`
                  }`}
                >
                  <Text style={s`text-sm font-medium ${
                    selectedDifficulty === difficulty.id
                      ? 'text-white'
                      : `${isDark ? 'text-gray-200' : 'text-gray-700'}`
                  }`}>
                    {difficulty.label}
                  </Text>
                  <Text style={s`text-xs ${
                    selectedDifficulty === difficulty.id
                      ? 'text-blue-100'
                      : `${isDark ? 'text-gray-400' : 'text-gray-500'}`
                  }`}>
                    {difficulty.description}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </View>

        {/* Categories Grid */}
        <ScrollView style={s`flex-1 px-4 pt-6 mb-6`}>
          <Text style={s`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Choose Your Specialization
          </Text>
          
          <View style={s`flex-row flex-wrap justify-between`}>
            {techCategories.map((category) => (
              <Pressable
                key={category.id}
                onPress={() => handleCategorySelect(category)}
                style={s`w-1/2 mb-4 p-4 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-white'} 
                  shadow-sm border border-gray-200 dark:border-gray-700`}
              >
                <View style={s`items-center mb-3`}>
                  <View 
                    style={[
                      s`w-12 h-12 rounded-lg items-center justify-center mb-2`,
                      { backgroundColor: category.color + '20' }
                    ]}
                  >
                    <Ionicons 
                      name={category.icon as any} 
                      size={24} 
                      color={category.color} 
                    />
                  </View>
                  <Text style={s`text-sm font-semibold text-center ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {category.name}
                  </Text>
                </View>
                
                <Text style={s`text-xs text-center mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'} leading-4`}>
                  {category.description}
                </Text>
                
                <View style={s`flex-row items-center justify-center`}>
                  <Ionicons 
                    name="help-circle-outline" 
                    size={12} 
                    color={isDark ? '#9CA3AF' : '#6B7280'} 
                  />
                  <Text style={s`text-xs ml-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {category.questionCount} questions
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>

          {/* Info Section */}
          <View style={s`mt-2 mb-16 p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-orange-50'} 
            border border-orange-200 dark:border-orange-800`}>
            <View style={s`flex-row items-center mb-2`}>
              <Ionicons 
                name="information-circle" 
                size={20} 
                color="#F59E0B" 
              />
              <Text style={s`text-sm font-medium ml-2 ${isDark ? 'text-orange-200' : 'text-orange-800'}`}>
                Interview Preparation Tips
              </Text>
            </View>
            <Text style={s`text-sm ${isDark ? 'text-orange-100' : 'text-orange-700'} leading-5`}>
              Each category contains real-world interview questions used by top tech companies. 
              Practice regularly to improve your technical knowledge and interview confidence.
            </Text>
          </View>
        </ScrollView>
      </View>
    </AvoidScreen>
  );
};