import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useColorScheme } from '@/hooks/use-color-scheme';

// Auth provider
import { AuthProvider } from '@/src/context/AuthContext';

// Auth hook
import { useAuth } from '@/src/hooks/useAuth';

// Loading component
import Loading from '@/src/components/common/Loading';

// Layout wrapper that uses auth
function AppContent() {
  const colorScheme = useColorScheme();
  const { userToken, isLoading } = useAuth();

  if (isLoading) {
    return <Loading fullScreen />;
  }

  return (
    <>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: 'transparent' },
        }}
      >
        {userToken ? (
          // Authenticated: Show main app tabs
          <>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen
              name="modal"
              options={{ presentation: 'modal', title: 'Modal' }}
            />
          </>
        ) : (
          // Unauthenticated: Show auth screens
          <>
            <Stack.Screen name="welcome" />
            <Stack.Screen name="login" />
            <Stack.Screen name="register" />
            <Stack.Screen name="forgot-password" />
          </>
        )}
      </Stack>
    </>
  );
}

// Root layout wraps everything with ThemeProvider and AuthProvider
export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <AuthProvider>
      <ThemeProvider
        value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}
      >
        <AppContent />
      </ThemeProvider>
    </AuthProvider>
  );
}
