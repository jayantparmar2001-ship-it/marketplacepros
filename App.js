import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View, TouchableOpacity, Platform, TextInput } from 'react-native';
import { useFonts, Outfit_400Regular, Outfit_600SemiBold, Outfit_700Bold, Outfit_800ExtraBold } from '@expo-google-fonts/outfit';

if (Platform.OS === 'web') {
  const style = document.createElement('style');
  style.type = 'text/css';
  style.appendChild(document.createTextNode(`
    * {
      font-family: 'Outfit_400Regular', system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;
    }
  `));
  document.head.appendChild(style);
} else {
  // Attempt to set default font for native platforms
  const oldTextRender = Text.render;
  if (oldTextRender) {
    Text.render = function(...args) {
      const origin = oldTextRender.call(this, ...args);
      return React.cloneElement(origin, {
        style: [{ fontFamily: 'Outfit_400Regular' }, origin.props.style]
      });
    };
  }
}


import { AppProvider, useApp } from './src/context/AppContext';
import { COLORS, RADIUS } from './src/components/theme';
import LogoLoader from './src/components/LogoLoader';

// Only LoginScreen for Provider
import LoginScreen from './src/screens/onboarding/LoginScreen';

// Provider Auth
// chat
import ChatScreen from './src/screens/chat/ChatScreen';
import ChatScreen from './src/screens/chat/ChatScreen';

// Admin not needed

// Provider
import ProviderDashboardScreen from './src/screens/provider/ProviderDashboardScreen';

// Tracking not needed

const Stack = createNativeStackNavigator();
// No tabs needed

import * as Linking from 'expo-linking';

const linking = {
  prefixes: [Linking.createURL('/'), 'http://localhost:8082', 'http://localhost:8081'],
  config: {
    screens: {
    },
  },
};

function AppNavigator() {
  const { currentUser, isAuthLoading } = useApp();
  const [onboarded, setOnboarded] = useState(false);
  const role = process.env.EXPO_PUBLIC_APP_ROLE || 'user'; // 'user', 'provider', 'admin'

  if (isAuthLoading) {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.bg, justifyContent: 'center', alignItems: 'center' }}>
        <LogoLoader />
        <Text style={{ fontSize: 24, fontWeight: '900', color: COLORS.primary, marginTop: 16 }}>GharSeva</Text>
      </View>
    );
  }

  return (
    <NavigationContainer linking={linking}>
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
        {!currentUser ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : (
          <>
            <Stack.Screen name="ProviderDashboard" component={ProviderDashboardScreen} options={{ animation: 'fade' }} />
            <Stack.Screen name="Chat" component={ChatScreen} options={{ animation: 'slide_from_bottom' }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({
    Outfit_400Regular,
    Outfit_600SemiBold,
    Outfit_700Bold,
    Outfit_800ExtraBold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <AppProvider>
      <AppNavigator />
    </AppProvider>
  );
}
