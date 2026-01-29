import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { Animated, Pressable, SafeAreaView, ScrollView, StatusBar, Text, View } from 'react-native';
import { s } from 'react-native-wind';
import { AvoidScreen } from '../components/AvoidingView';
import { useTheme } from '../contexts/ThemeContext';

interface WelcomeScreenProps {
  onGetStarted: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onGetStarted }) => {
  const { isDark } = useTheme();
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(50));

  useEffect(() => {
    // Initial animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <AvoidScreen>
      <SafeAreaView style={s`flex-1 ${isDark ? 'bg-gray-900' : 'bg-orange-50'}`}>
        <StatusBar
          barStyle={isDark ? 'light-content' : 'dark-content'}
          backgroundColor={isDark ? '#111827' : '#fff7ed'}
        />

        <View style={s`flex-1`}>
          {/* Scrollable Content */}
          <ScrollView 
            style={s`flex-1`}
            contentContainerStyle={s`px-6 py-8 pb-32`}
            showsVerticalScrollIndicator={false}
          >
            {/* Header */}
            <Animated.View 
              style={[
                s`items-center mb-8`,
                {
                  opacity: fadeAnim,
                  transform: [{ translateY: slideAnim }]
                }
              ]}
            >
              {/* App Icon */}
              <View style={s`w-20 h-20 bg-orange-500 rounded-3xl items-center justify-center mb-6 shadow-lg`}>
                <Ionicons 
                  name="code-slash" 
                  size={40} 
                  color="white" 
                />
              </View>

              {/* App Name & Tagline */}
              <Text style={s`text-4xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-3`}>
                TechIQ
              </Text>
              <Text style={s`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'} text-center font-medium`}>
                Master Tech Interviews with AI
              </Text>
            </Animated.View>

            {/* Main Content */}
            <Animated.View 
              style={[
                { opacity: fadeAnim }
              ]}
            >
              {/* Hero Description */}
              <View style={s`mb-8`}>
                <Text style={s`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} text-center mb-4`}>
                  Your Ultimate Interview Companion
                </Text>
                
                <Text style={s`text-base ${isDark ? 'text-gray-300' : 'text-gray-700'} text-center leading-6 mb-4`}>
                  Ace your technical interviews with practice questions from top tech companies. 
                  Cover <Text style={s`font-bold text-orange-500`}>10+ specializations</Text> including 
                  DevOps, Mobile, Frontend, Backend, Data Analysis, and more.
                </Text>
              </View>

              {/* Feature List */}
              <View style={s`mb-8`}>
                <Text style={s`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-6 text-center`}>
                  Why Choose TechIQ?
                </Text>
                
                <View style={s`gap-5`}>
                  {/* Free */}
                  <View style={s`flex-row items-center mb-2 gap-4`}>
                    <View style={s`w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-full items-center justify-center`}>
                      <Ionicons name="checkmark" size={18} color="#f97316" />
                    </View>
                    <View style={s`flex-1`}>
                      <Text style={s`text-base font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>
                        Completely Free
                      </Text>
                      <Text style={s`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} leading-5`}>
                        No hidden fees, subscriptions, or limitations. Forever.
                      </Text>
                    </View>
                  </View>

                  {/* No Registration */}
                  <View style={s`flex-row items-center mb-2 gap-4`}>
                    <View style={s`w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-full items-center justify-center`}>
                      <Ionicons name="checkmark" size={18} color="#f97316" />
                    </View>
                    <View style={s`flex-1`}>
                      <Text style={s`text-base font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>
                        No Registration Required
                      </Text>
                      <Text style={s`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} leading-5`}>
                        Jump right in and start practicing immediately.
                      </Text>
                    </View>
                  </View>

                  {/* AI Enhanced */}
                  <View style={s`flex-row items-center mb-2 gap-4`}>
                    <View style={s`w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-full items-center justify-center`}>
                      <Ionicons name="checkmark" size={18} color="#f97316" />
                    </View>
                    <View style={s`flex-1`}>
                      <Text style={s`text-base font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>
                        AI-Enhanced Questions
                      </Text>
                      <Text style={s`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} leading-5`}>
                        Get unlimited fresh questions powered by AI.
                      </Text>
                    </View>
                  </View>

                  {/* Adaptive */}
                  <View style={s`flex-row items-center mb-2 gap-4`}>
                    <View style={s`w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-full items-center justify-center`}>
                      <Ionicons name="checkmark" size={18} color="#f97316" />
                    </View>
                    <View style={s`flex-1`}>
                      <Text style={s`text-base font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>
                        All Skill Levels
                      </Text>
                      <Text style={s`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} leading-5`}>
                        Questions for junior to senior developer positions.
                      </Text>
                    </View>
                  </View>
                </View>
              </View>

              {/* Quick Stats */}
              <View style={s`flex-row justify-around py-6  ${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-sm`}>
                <View style={s`items-center flex-1`}>
                  <Text style={s`text-2xl font-bold text-orange-500 mb-1`}>10+</Text>
                  <Text style={s`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'} text-center`}>
                    Tech Categories
                  </Text>
                </View>
                
                <View style={s`items-center flex-1`}>
                  <Text style={s`text-2xl font-bold text-orange-500 mb-1`}>∞</Text>
                  <Text style={s`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'} text-center`}>
                    AI Questions
                  </Text>
                </View>
                
                <View style={s`items-center flex-1`}>
                  <Text style={s`text-2xl font-bold text-orange-500 mb-1`}>0$</Text>
                  <Text style={s`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'} text-center`}>
                    Always Free
                  </Text>
                </View>
              </View>
            </Animated.View>
          </ScrollView>

          {/* Fixed Bottom Button */}
          <Animated.View 
            style={[
              s`absolute bottom-0 left-0 right-0 px-6 pb-16 pt-4`,
              s`${isDark ? 'bg-gray-900' : 'bg-orange-50'}`,
              { opacity: fadeAnim }
            ]}
          >
            {/* Gradient overlay for smooth transition */}
            <View style={s`absolute top-0 left-0 right-0 h-4 ${isDark ? 'bg-gradient-to-b from-transparent to-gray-900' : 'bg-gradient-to-b from-transparent to-orange-50'}`} />
            
            <Pressable
              onPress={onGetStarted}
              style={({ pressed }) => [
                s`bg-orange-400 py-4 px-8 rounded-2xl items-center shadow-lg mb-2`,
                pressed && s`opacity-90 scale-95`
              ]}
            >
              <View style={s`flex-row items-center gap-3`}>
                <Text style={s`text-white text-xl font-bold`}>
                  Start Practicing Now
                </Text>
                <Ionicons name="arrow-forward" size={20} color="white" />
              </View>
            </Pressable>

            <Text style={s`text-center ${isDark ? 'text-gray-400' : 'text-gray-500'} text-sm`}>
              Ready in seconds • No setup required
            </Text>
          </Animated.View>
        </View>
      </SafeAreaView>
    </AvoidScreen>
  );
};