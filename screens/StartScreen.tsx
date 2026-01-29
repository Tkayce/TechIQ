import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, Switch, Text, View } from 'react-native';
import { s } from 'react-native-wind';
import { AvoidScreen } from '../components/AvoidingView';
import { useTheme } from '../contexts/ThemeContext';
import { QuizSettings, TechCategory } from '../types';

interface StartScreenProps {
  onStartQuiz: (settings: QuizSettings) => void;
  selectedCategory: TechCategory | null;
  onBackToCategories: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ 
  onStartQuiz, 
  selectedCategory, 
  onBackToCategories 
}) => {
  const { isDark } = useTheme();
  
  const [settings, setSettings] = useState<QuizSettings>({
    selectedCategory: selectedCategory?.id || '',
    difficulty: 'Mixed',
    questionCount: 5, 
    timePerQuestion: 30,
    useOpenAI: false
  });

  // Load AI setting from storage when component mounts
  useEffect(() => {
    loadAISetting();
  }, []);

  const loadAISetting = async () => {
    try {
      const savedUseAI = await AsyncStorage.getItem('techiq_useOpenAI');
      if (savedUseAI !== null) {
        const useAI = JSON.parse(savedUseAI);
        setSettings(prev => ({ ...prev, useOpenAI: useAI }));
        console.log('Loaded AI setting from storage:', useAI);
      }
    } catch (error) {
      console.warn('Failed to load AI setting:', error);
    }
  };

  const saveAISetting = async (useAI: boolean) => {
    try {
      await AsyncStorage.setItem('techiq_useOpenAI', JSON.stringify(useAI));
      console.log('AI setting saved:', useAI);
    } catch (error) {
      console.warn('Failed to save AI setting:', error);
    }
  };

  const handleStartQuiz = () => {
    if (!selectedCategory) {
      Alert.alert('Error', 'Please select a category first.');
      return;
    }

    // Show AI status before starting quiz
    const aiStatus = settings.useOpenAI ? 'AI questions enabled' : 'Using local database';
    Alert.alert(
      'Starting Quiz',
      `${selectedCategory.name} quiz starting with ${settings.questionCount} questions.\n\n${aiStatus}`,
      [
        {
          text: 'Start Quiz',
          onPress: () => {
            console.log('StartScreen - AI Toggle State:', settings.useOpenAI);
            console.log('StartScreen - Quiz Settings:', settings);

            onStartQuiz({
              ...settings,
              selectedCategory: selectedCategory.id
            });
          }
        }
      ]
    );
  };

  const difficulties = ['Junior', 'Mid', 'Senior', 'Mixed'] as const;
  const questionCounts = [5, 10, 15, 20];
  const timeLimits = [15, 30, 45, 60];

  const features = [
    {
      icon: 'briefcase-outline',
      title: 'Professional Questions',
      description: 'Real interview questions from top tech companies'
    },
    {
      icon: 'trending-up-outline',
      title: 'Skill Assessment',
      description: 'Evaluate your technical knowledge and identify areas to improve'
    },
    {
      icon: 'bulb-outline',
      title: 'Detailed Explanations',
      description: 'Learn from comprehensive explanations for each answer'
    },
    {
      icon: 'analytics-outline',
      title: 'Performance Tracking',
      description: 'Track your progress and see your improvement over time'
    }
  ];

  if (!selectedCategory) {
    return (
      <View style={s`flex-1 justify-center items-center ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <Text style={s`text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>
          No category selected
        </Text>
        <Pressable onPress={onBackToCategories} style={s`mt-4 px-6 py-3 bg-blue-500 rounded-lg`}>
          <Text style={s`text-white font-semibold`}>Select Category</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <AvoidScreen>
      <View style={s`flex-1  ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
        {/* Header */}
        <View style={s`px-6 py-4 border-b border-gray-200 dark:border-gray-700 ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
          <View style={s`flex-row items-center`}>
            <Pressable
              onPress={onBackToCategories}
              style={s`p-2 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-100'} mr-3`}
            >
              <Ionicons 
                name="arrow-back" 
                size={24} 
                color={isDark ? '#FFFFFF' : '#000000'} 
              />
            </Pressable>
            <View style={s`flex-1`}>
              <Text style={s`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {selectedCategory.name} Interview
              </Text>
              <Text style={s`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                Prepare for your next opportunity
              </Text>
            </View>
          </View>
        </View>

        <ScrollView style={s`flex-1`}>
          {/* Category Info */}
          <View style={s`p-6`}>
            <View style={s`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 mb-6 border border-gray-200 dark:border-gray-700`}>
              <View style={s`flex-row items-center mb-4`}>
                <View 
                  style={[
                    s`w-12 h-12 rounded-lg items-center justify-center mr-4`,
                    { backgroundColor: selectedCategory.color + '20' }
                  ]}
                >
                  <Ionicons 
                    name={selectedCategory.icon as any} 
                    size={24} 
                    color={selectedCategory.color} 
                  />
                </View>
                <View style={s`flex-1`}>
                  <Text style={s`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {selectedCategory.name}
                  </Text>
                  <Text style={s`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {selectedCategory.questionCount} questions available
                  </Text>
                </View>
              </View>
              <Text style={s`text-base ${isDark ? 'text-gray-300' : 'text-gray-700'} leading-6`}>
                {selectedCategory.description}
              </Text>
            </View>

            {/* Quiz Settings */}
            <View style={s`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 mb-6 border border-gray-200 dark:border-gray-700`}>
              <Text style={s`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Quiz Settings
              </Text>

              {/* Difficulty */}
              <View style={s`mb-6`}>
                <Text style={s`text-sm font-medium mb-3 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                  Difficulty Level
                </Text>
                <View style={s`flex-row flex-wrap`}>
                  {difficulties.map((difficulty) => (
                    <Pressable
                      key={difficulty}
                      onPress={() => setSettings(prev => ({ ...prev, difficulty }))}
                      style={s`px-3 py-2 rounded-lg border mr-2 mb-3 ${
                        settings.difficulty === difficulty
                          ? 'bg-orange-400 border-orange-400'
                          : `border-gray-300 dark:border-gray-600 ${isDark ? 'bg-gray-800' : 'bg-white'}`
                      }`}
                    >
                      <Text style={s`text-sm font-medium ${
                        settings.difficulty === difficulty
                          ? 'text-white'
                          : `${isDark ? 'text-gray-200' : 'text-gray-700'}`
                      }`}>
                        {difficulty}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>

              {/* Question Count */}
              <View style={s`mb-6`}>
                <Text style={s`text-sm font-medium mb-3 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                  Number of Questions
                </Text>
                <View style={s`flex-row flex-wrap`}>
                  {questionCounts.map((count) => (
                    <Pressable
                      key={count}
                      onPress={() => setSettings(prev => ({ ...prev, questionCount: count }))}
                      style={s`px-4 py-2 rounded-lg border mr-2 mb-3 ${
                        settings.questionCount === count
                          ? 'bg-orange-400 border-orange-400'
                          : `border-gray-300 dark:border-gray-600 ${isDark ? 'bg-gray-800' : 'bg-white'}`
                      }`}
                    >
                      <Text style={s`text-sm font-medium ${
                        settings.questionCount === count
                          ? 'text-white'
                          : `${isDark ? 'text-gray-200' : 'text-gray-700'}`
                      }`}>
                        {count}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>

              {/* Time Limit */}
              <View style={s`mb-4`}>
                <Text style={s`text-sm font-medium mb-3 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                  Time per Question (seconds)
                </Text>
                <View style={s`flex-row flex-wrap`}>
                  {timeLimits.map((time) => (
                    <Pressable
                      key={time}
                      onPress={() => setSettings(prev => ({ ...prev, timePerQuestion: time }))}
                      style={s`px-4 py-2 rounded-lg border mr-2 mb-3 ${
                        settings.timePerQuestion === time
                          ? 'bg-orange-400 border-orange-400'
                          : `border-gray-300 dark:border-gray-600 ${isDark ? 'bg-gray-800' : 'bg-white'}`
                      }`}
                    >
                      <Text style={s`text-sm font-medium ${
                        settings.timePerQuestion === time
                          ? 'text-white'
                          : `${isDark ? 'text-gray-200' : 'text-gray-700'}`
                      }`}>
                        {time}s
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>

              {/* AI Questions Toggle */}
              <View style={s`mb-6 p-4 border border-gray-200 dark:border-gray-600 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <View style={s`flex-row items-center justify-between mb-2`}>
                  <Text style={s`text-sm font-medium ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                    Use AI for Dynamic Questions
                  </Text>
                  <Switch
                    value={settings.useOpenAI}
                    onValueChange={async (value) => {
                      setSettings(prev => ({ ...prev, useOpenAI: value }));
                      await saveAISetting(value);
                      // Show immediate feedback
                      Alert.alert(
                        value ? 'AI Enabled' : 'AI Disabled',
                        value ? 'AI will generate fresh questions for this quiz' : 'Using built-in question database'
                      );
                    }}
                    trackColor={{ false: '#E5E7EB', true: '#ff7a00' }}
                    thumbColor={settings.useOpenAI ? '#FFFFFF' : '#F3F4F6'}
                  />
                </View>
                <Text style={s`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'} leading-4`}>
                  {settings.useOpenAI 
                    ? `✨ AI will generate fresh ${selectedCategory.name} questions tailored to your difficulty level`
                    : `📚 Using built-in question database (limited questions per category)`
                  }
                </Text>
                <View style={s`mt-2 px-2 py-1 rounded ${settings.useOpenAI ? 'bg-green-100 dark:bg-green-900' : 'bg-yellow-100 dark:bg-yellow-900'}`}>
                  <Text style={s`text-xs font-medium ${settings.useOpenAI ? 'text-green-800 dark:text-green-200' : 'text-yellow-800 dark:text-yellow-200'}`}>
                    Status: {settings.useOpenAI ? 'AI Mode Active' : 'Local Database Mode'}
                  </Text>
                </View>
              </View>
            </View>

            {/* Features */}
            <View style={s`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 mb-6 border border-gray-200 dark:border-gray-700`}>
              <Text style={s`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                What You'll Get
              </Text>
              
              {features.map((feature, index) => (
                <View key={index} style={s`flex-row items-start ${index > 0 ? 'mt-4' : ''}`}>
                  <View style={s`w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-900 items-center justify-center mr-3 mt-1`}>
                    <Ionicons 
                      name={feature.icon as any} 
                      size={16} 
                      color="#ff7a00" 
                    />
                  </View>
                  <View style={s`flex-1`}>
                    <Text style={s`text-base font-medium ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>
                      {feature.title}
                    </Text>
                    <Text style={s`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'} leading-5`}>
                      {feature.description}
                    </Text>
                  </View>
                </View>
              ))}
            </View>

            {/* Ready to Start */}
            <View style={s`${isDark ? 'bg-gradient-to-r from-blue-600 to-purple-600' : 'bg-gradient-to-r from-blue-500 to-purple-500'} rounded-xl p-6 mb-6`}>
              <Text style={s`text-xl font-bold text-gray-400 mb-2 text-center`}>
                Ready to Test Your Skills?
              </Text>
              <Text style={s`text-orange-300 text-center leading-6`}>
                Challenge yourself with {settings.questionCount} {settings.difficulty.toLowerCase()} level questions 
                and see how you measure up against industry standards.
              </Text>
            </View>
          </View>
        </ScrollView>

        {/* Start Button */}
        <View style={s`p-6 mb-16 ${isDark ? 'bg-gray-800' : 'bg-white'} border-t border-gray-200 dark:border-gray-700`}>
          <Pressable
            onPress={handleStartQuiz}
            style={s`bg-orange-400 rounded-xl p-4 shadow-lg`}
          >
            <View style={s`flex-row items-center justify-center`}>
              <Ionicons name="play" size={24} color="white" />
              <Text style={s`ml-3 text-white font-bold text-lg`}>
                Start Interview Quiz
              </Text>
            </View>
          </Pressable>
        </View>
      </View>
    </AvoidScreen>
  );
};
