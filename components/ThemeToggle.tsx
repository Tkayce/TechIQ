import React from 'react';
import { Animated, Pressable } from 'react-native';
import { s } from "react-native-wind";
import { useTheme } from '../contexts/ThemeContext';

interface ThemeToggleProps {
  style?: any;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ style: customStyle }) => {
  const { isDark, toggleTheme } = useTheme();
  const animatedValue = React.useRef(new Animated.Value(isDark ? 1 : 0)).current;

  React.useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: isDark ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [isDark, animatedValue]);

  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 22],
  });

  return (
    <Pressable
      onPress={toggleTheme}
      style={[
        s`w-12 h-6 rounded-full ml-2 border-2 ${
          isDark 
            ? 'bg-orange-600 border-orange-500' 
            : 'bg-gray-200 border-gray-300'
        }`,
        { position: 'relative' },
        customStyle
      ]}
    >
      <Animated.View
        style={[
          s`w-5 h-5 rounded-full absolute top-0.3 ${
            isDark ? 'bg-white' : 'bg-white shadow-sm'
          }`,
          { transform: [{ translateX }] }
        ]}
      />
    </Pressable>
  );
};