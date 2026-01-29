import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { Animated, Text, View } from 'react-native';
import { s } from 'react-native-wind';
import { useTheme } from '../contexts/ThemeContext';

interface LoadingScreenProps {
  message?: string;
  category?: string;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ 
  message = "Generating questions...", 
  category = "tech interview" 
}) => {
  const { isDark } = useTheme();
  const [animatedValue] = useState(new Animated.Value(0));
  const [dotCount, setDotCount] = useState(0);

  useEffect(() => {
    // Rotation animation
    const rotateAnimation = Animated.loop(
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
      }),
    );
    rotateAnimation.start();

    // Dots animation
    const dotsInterval = setInterval(() => {
      setDotCount((prev) => (prev + 1) % 4);
    }, 500);

    return () => {
      rotateAnimation.stop();
      clearInterval(dotsInterval);
    };
  }, []);

  const rotation = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const loadingSteps = [
    "Analyzing your selected category",
    "Preparing professional interview questions", 
    "Ensuring difficulty balance",
    "Adding detailed explanations",
    "Almost ready!"
  ];

  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % loadingSteps.length);
    }, 1500);

    return () => clearInterval(stepInterval);
  }, []);

  return (
    <View style={s`flex-1 justify-center items-center ${isDark ? 'bg-gray-900' : 'bg-gray-50'} px-6`}>
      {/* Animated Icon */}
      <Animated.View
        style={[
          s`w-20 h-20 rounded-full bg-orange-400 items-center justify-center mb-8`,
          { transform: [{ rotate: rotation }] }
        ]}
      >
        <Ionicons name="refresh" size={32} color="white" />
      </Animated.View>

      {/* Main Message */}
      <Text style={s`text-2xl font-bold text-center mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
        {message}
      </Text>

      {/* Category Info */}
      <Text style={s`text-lg text-center mb-8 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
        Creating {category} questions just for you{'.'.repeat(dotCount)}
      </Text>

      {/* Progress Steps */}
      <View style={s`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 max-w-sm w-full`}>
        <View style={s`items-center mb-4`}>
          <View style={s`flex-row items-center`}>
            <View style={s`w-2 h-2 rounded-full bg-orange-400 mr-2`} />
            <Text style={s`text-base font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {loadingSteps[currentStep]}
            </Text>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={s`w-full h-1 ${isDark ? 'bg-gray-700' : 'bg-gray-200'} rounded-full overflow-hidden`}>
          <Animated.View
            style={[
              s`h-full bg-orange-400 rounded-full`,
              {
                transform: [{
                  scaleX: animatedValue.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.2, 0.9],
                  })
                }],
                transformOrigin: 'left',
              },
            ]}
          />
        </View>
      </View>

      {/* Tips */}
      <View style={s`mt-8 max-w-sm`}>
        <Text style={s`text-center text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
          💡 Tip: Use the time wisely - read questions carefully and eliminate obviously wrong answers first
        </Text>
      </View>
    </View>
  );
};