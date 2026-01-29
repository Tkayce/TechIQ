import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

export const StatusBarManager: React.FC = () => {
  const { isDark } = useTheme();
  
  return (
    <StatusBar 
      style={isDark ? 'light' : 'dark'}
      backgroundColor={isDark ? '#111827' : '#ffffff'}
      translucent={false}
    />
  );
};