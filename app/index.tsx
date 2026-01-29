import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { SafeAreaView, StatusBar, Text, View } from 'react-native';
import { s } from "react-native-wind";
import { AvoidScreen } from '../components/AvoidingView';
import { ThemeToggle } from '../components/ThemeToggle';
import { useTheme } from '../contexts/ThemeContext';
import { QuizScreen } from '../screens/QuizScreen';
import { WelcomeScreen } from '../screens/WelcomeScreen';

export default function Index() {
  const { isDark } = useTheme();
  const [showWelcome, setShowWelcome] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkWelcomeStatus();
  }, []);

  const checkWelcomeStatus = async () => {
    try {
      const hasSeenWelcome = await AsyncStorage.getItem('techiq_hasSeenWelcome');
      setShowWelcome(hasSeenWelcome !== 'true');
    } catch (error) {
      console.log('Error checking welcome status:', error);
      setShowWelcome(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGetStarted = async () => {
    try {
      await AsyncStorage.setItem('techiq_hasSeenWelcome', 'true');
      setShowWelcome(false);
    } catch (error) {
      console.log('Error saving welcome status:', error);
      setShowWelcome(false);
    }
  };

  if (isLoading) {
    return (
      <AvoidScreen>
        <SafeAreaView style={s`flex-1 ${isDark ? 'bg-gray-900' : 'bg-gray-50'} items-center justify-center`}>
          <Text style={s`text-lg ${isDark ? 'text-white' : 'text-gray-900'}`}>Loading...</Text>
        </SafeAreaView>
      </AvoidScreen>
    );
  }

  if (showWelcome) {
    return <WelcomeScreen onGetStarted={handleGetStarted} />;
  }

  return (
    <AvoidScreen>
      <SafeAreaView style={s`flex-1 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <StatusBar
          barStyle={isDark ? 'light-content' : 'dark-content'}
          backgroundColor={isDark ? '#111827' : '#f9fafb'}
        />
        
        {/* Header with Theme Toggle */}
        <View style={s`${isDark ? 'bg-gray-800' : 'bg-white'} px-6 mt-6 pt-4 pb-3 flex-row justify-between items-center shadow-sm`}>
          <View>
            <Text style={s`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              TechIQ
            </Text>
          </View>
          <ThemeToggle />
        </View>

        {/* Quiz Content */}
        <View style={s`flex-1`}>
          <QuizScreen />
        </View>
      </SafeAreaView>
    </AvoidScreen>
  );
}
