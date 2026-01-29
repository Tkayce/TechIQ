import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as WebBrowser from 'expo-web-browser';
import React, { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, Switch, Text, TextInput, View } from 'react-native';
import { s } from 'react-native-wind';
import { AvoidScreen } from '../components/AvoidingView';
import { APP_CONFIG } from '../config/app.config';
import { useTheme } from '../contexts/ThemeContext';
import { QuestionCacheService } from '../services/QuestionCacheService';

interface SettingsScreenProps {
  onClose: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ onClose }) => {
  const { isDark, toggleTheme } = useTheme();
  const [profile, setProfile] = useState({
    notifications: true,
    soundEffects: true,
    hapticFeedback: true,
    useOpenAI: false,
  });

  const [selectedDifficulty, setSelectedDifficulty] = useState<'Junior' | 'Mid' | 'Senior' | 'Mixed'>('Mixed');
  const [questionsPerQuiz, setQuestionsPerQuiz] = useState('5');
  const [timePerQuestion, setTimePerQuestion] = useState('30');

  // Load settings from storage on mount
  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const savedUseAI = await AsyncStorage.getItem('techiq_useOpenAI');
      if (savedUseAI !== null) {
        setProfile(prev => ({ ...prev, useOpenAI: JSON.parse(savedUseAI) }));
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

  const difficulties = ['Junior', 'Mid', 'Senior', 'Mixed'];

  const handleSave = () => {
    // Here you would typically save to AsyncStorage or a database
    Alert.alert('Settings Saved', 'Your preferences have been saved successfully.');
  };

  const handleResetStats = () => {
    Alert.alert(
      'Reset Statistics',
      'Are you sure you want to reset all your quiz statistics? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Reset', 
          style: 'destructive',
          onPress: () => {
            // Reset stats logic here
            Alert.alert('Statistics Reset', 'All statistics have been cleared.');
          }
        }
      ]
    );
  };

  const handleClearCache = async () => {
    Alert.alert(
      'Clear Question Cache',
      'This will remove all cached AI-generated questions. New questions will be generated for your next quiz.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clear Cache', 
          style: 'destructive',
          onPress: async () => {
            try {
              await QuestionCacheService.clearAllCache();
              Alert.alert('Cache Cleared', 'All cached questions have been removed.');
            } catch (error) {
              Alert.alert('Error', 'Failed to clear cache. Please try again.');
            }
          }
        }
      ]
    );
  };

  const handleViewCacheStats = async () => {
    try {
      const stats = await QuestionCacheService.getCacheStats();
      const sizeInKB = (stats.totalSizeBytes / 1024).toFixed(2);
      
      Alert.alert(
        'Cache Statistics',
        `Cached Question Sets: ${stats.totalCachedSets}\nStorage Used: ${sizeInKB} KB\n\nCached questions are reused up to 3 times before generating new ones to save on API costs.`
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to retrieve cache statistics.');
    }
  };

  const handlePrivacyPolicy = async () => {
    try {
      await WebBrowser.openBrowserAsync(APP_CONFIG.APP.PRIVACY_POLICY_URL);
    } catch (error) {
      Alert.alert('Error', 'Unable to open privacy policy. Please check your internet connection.');
    }
  };

  const handleResetWelcome = async () => {
    Alert.alert(
      'Reset Welcome Screen',
      'This will show the welcome screen again the next time you open the app.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Reset', 
          onPress: async () => {
            try {
              await AsyncStorage.removeItem('techiq_hasSeenWelcome');
              Alert.alert('Welcome Screen Reset', 'The welcome screen will be shown when you restart the app.');
            } catch (error) {
              Alert.alert('Error', 'Failed to reset welcome screen. Please try again.');
            }
          }
        }
      ]
    );
  };

  const handleTermsOfService = async () => {
    try {
      await WebBrowser.openBrowserAsync(APP_CONFIG.APP.TERMS_OF_SERVICE_URL);
    } catch (error) {
      Alert.alert('Error', 'Unable to open terms of service. Please check your internet connection.');
    }
  };

  const settingSections = [
    {
      title: 'Quiz Settings',
      items: [
        {
          label: 'Default Difficulty',
          type: 'picker',
          value: selectedDifficulty,
          options: difficulties,
          onSelect: (value: string) => setSelectedDifficulty(value as any)
        },
        {
          label: 'Questions per Quiz',
          type: 'input',
          value: questionsPerQuiz,
          placeholder: '5',
          keyboardType: 'numeric',
          onChangeText: setQuestionsPerQuiz
        },
        {
          label: 'Time per Question (seconds)',
          type: 'input',
          value: timePerQuestion,
          placeholder: '30',
          keyboardType: 'numeric',
          onChangeText: setTimePerQuestion
        }
      ]
    },
    {
      title: 'AI Integration',
      items: [
        {
          label: 'Use AI for Dynamic Questions',
          type: 'toggle',
          value: profile.useOpenAI,
          onToggle: async (value: boolean) => {
            setProfile(prev => ({ ...prev, useOpenAI: value }));
            await saveAISetting(value);
            Alert.alert(
              value ? 'AI Enabled' : 'AI Disabled',
              value 
                ? 'AI questions will be used for future quizzes. Fresh questions will be generated for each category.'
                : 'Built-in question database will be used. Questions per category may be limited.'
            );
          }
        },
        {
          label: 'View Cache Statistics',
          type: 'button',
          onPress: handleViewCacheStats,
          subtitle: 'See how many questions are cached locally'
        },
        {
          label: 'Clear Question Cache',
          type: 'button',
          onPress: handleClearCache,
          subtitle: 'Force regeneration of all AI questions',
          destructive: true
        }
      ]
    },
    {
      title: 'App Settings',
      items: [
        {
          label: 'Dark Theme',
          type: 'toggle',
          value: isDark,
          onToggle: toggleTheme
        },
        {
          label: 'Reset Welcome Screen',
          type: 'button',
          onPress: handleResetWelcome,
          subtitle: 'Show the welcome screen again on next app launch'
        }
        
      ]
    },
    {
      title: 'Legal & Support',
      items: [
        {
          label: 'Privacy Policy',
          type: 'button',
          onPress: handlePrivacyPolicy,
          subtitle: 'View our privacy policy and data usage'
        },
        {
          label: 'Support',
          type: 'button',
          onPress: () => Alert.alert('Support', `Contact us at: ${APP_CONFIG.APP.SUPPORT_EMAIL}`),
          subtitle: 'Get help and contact support'
        }
      ]
    }
  ];

  const renderSettingItem = (item: any, index: number) => {
    const baseStyle = `p-4 ${index > 0 ? 'border-t border-gray-200 dark:border-gray-700' : ''}`;
    
    switch (item.type) {
      case 'input':
        return (
          <View key={item.label} style={s`${baseStyle}`}>
            <Text style={s`text-sm font-medium mb-2 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
              {item.label}
            </Text>
            <TextInput
              style={s`border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 ${
                isDark ? 'bg-gray-800 text-white' : 'bg-white text-black'
              }`}
              value={item.value}
              placeholder={item.placeholder}
              placeholderTextColor={isDark ? '#9CA3AF' : '#6B7280'}
              onChangeText={item.onChangeText}
              keyboardType={item.keyboardType || 'default'}
              secureTextEntry={item.secureTextEntry}
            />
          </View>
        );
      
      case 'toggle':
        return (
          <View key={item.label} style={s`${baseStyle} flex-row items-center justify-between`}>
            <Text style={s`text-base font-medium ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
              {item.label}
            </Text>
            <Switch
              value={item.value}
              onValueChange={item.onToggle}
              trackColor={{ false: '#E5E7EB', true: '#ff7a00' }}
              thumbColor={item.value ? '#FFFFFF' : '#F3F4F6'}
            />
          </View>
        );
      
      case 'picker':
        return (
          <View key={item.label} style={s`${baseStyle}`}>
            <Text style={s`text-sm font-medium mb-2 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
              {item.label}
            </Text>
            <View style={s`flex-row flex-wrap`}>
              {item.options.map((option: string) => (
                <Pressable
                  key={option}
                  onPress={() => item.onSelect(option)}
                  style={s`px-3 py-2 rounded-lg border mr-2 ${
                    item.value === option
                      ? 'bg-orange-400 border-orange-400'
                      : `border-gray-300 dark:border-gray-600 ${isDark ? 'bg-gray-800' : 'bg-white'}`
                  }`}
                >
                  <Text style={s`text-sm ${
                    item.value === option
                      ? 'text-white font-medium'
                      : `${isDark ? 'text-gray-200' : 'text-gray-700'}`
                  }`}>
                    {option}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        );
      
      case 'button':
        return (
          <Pressable
            key={item.label}
            onPress={item.onPress}
            style={s`${baseStyle} flex-row items-center justify-between active:bg-gray-50 dark:active:bg-gray-800`}
          >
            <View style={s`flex-1`}>
              <Text style={s`text-base font-medium ${
                item.destructive 
                  ? 'text-red-600 dark:text-red-400' 
                  : `${isDark ? 'text-gray-200' : 'text-gray-700'}`
              }`}>
                {item.label}
              </Text>
              {item.subtitle && (
                <Text style={s`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  {item.subtitle}
                </Text>
              )}
            </View>
            <Ionicons 
              name="chevron-forward" 
              size={20} 
              color={isDark ? '#9CA3AF' : '#6B7280'} 
            />
          </Pressable>
        );
      
      default:
        return null;
    }
  };

  return (
    <AvoidScreen>
      <View style={s`flex-1 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
        {/* Header */}
        <View style={s`px-6 py-4 border-b border-gray-200 dark:border-gray-700 ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
          <View style={s`flex-row items-center justify-between`}>
            <Text style={s`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Settings
            </Text>
            <Pressable
              onPress={onClose}
              style={s`p-2 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}
            >
              <Ionicons 
                name="close" 
                size={24} 
                color={isDark ? '#FFFFFF' : '#000000'} 
              />
            </Pressable>
          </View>
        </View>

        <ScrollView style={s`flex-1`}>
          {settingSections.map((section) => (
            <View key={section.title} style={s`mb-6`}>
              <Text style={s`text-lg font-bold px-6 py-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {section.title}
              </Text>
              <View style={s`${isDark ? 'bg-gray-800' : 'bg-white'} mx-4 rounded-lg overflow-hidden`}>
                {section.items.map((item, index) => renderSettingItem(item, index))}
              </View>
            </View>
          ))}

          {/* Action Buttons */}
          <View style={s`px-4 pb-6 mb-16 gap-3`}>
            {/* AI Feature Info */}
            <View style={s`${isDark ? 'bg-orange-600' : 'bg-orange-50'} rounded-lg p-4 mb-4 border border-orange-200 dark:border-orange-800`}>
              <View style={s`flex-row items-center mb-2`}>
                <Ionicons 
                  name="sparkles" 
                  size={20} 
                  color="#F97316" 
                />
                <Text style={s`text-sm font-medium ml-2 ${isDark ? 'text-orange-200' : 'text-orange-800'}`}>
                  AI-Powered Questions
                </Text>
              </View>
              <Text style={s`text-sm ${isDark ? 'text-orange-100' : 'text-orange-700'} leading-5`}>
                Enable AI to generate fresh, dynamic interview questions tailored to your selected category and difficulty level. 
                This feature is completely free and powered by advanced AI technology.
              </Text>
            </View>

            <Pressable
              onPress={handleSave}
              style={s`bg-orange-400 py-4 rounded-lg`}
            >
              <Text style={s`text-white text-center font-semibold text-lg`}>
                Save Settings
              </Text>
            </Pressable>
            
            <Pressable
              onPress={handleResetStats}
              style={s`border border-red-500 py-4 mt-2 rounded-lg`}
            >
              <Text style={s`text-red-500 text-center font-semibold text-lg`}>
                Reset Statistics
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </View>
    </AvoidScreen>
  );
};