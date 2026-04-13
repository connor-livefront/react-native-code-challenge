import React from 'react';
import { DarkTheme, DefaultTheme } from '@react-navigation/native';
import { NavigationContainer } from '@react-navigation/native';
import { RootNavigator } from './RootNavigator';
import { QueryClientProvider } from '../lib/QueryClientProvider';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useColorScheme } from 'react-native';

export default function App() {
  return (
    <QueryClientProvider>
      <SafeAreaProvider>
        <InternalApp />
      </SafeAreaProvider>
    </QueryClientProvider>
  );
}

/**
 * Wrapper function to host only app and navigation content.
 */
function InternalApp() {
  const colorScheme = useColorScheme();
  return (
    <NavigationContainer theme={colorScheme === 'dark' ? DarkTheme : DefaultTheme }>
      <RootNavigator />
    </NavigationContainer>
  );
}
