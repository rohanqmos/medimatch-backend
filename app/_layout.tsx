import React from 'react';
import { Stack, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAuth } from '@/src/hooks/useAuth';

// Auth provider
import { AuthProvider } from '@/src/context/AuthContext';
import { ProfileProvider } from '@/src/context/ProfileContext';

// Loading component
import Loading from '@/src/components/common/Loading';

// Layout wrapper that uses auth
function AppContent() {
  const colorScheme = useColorScheme();
  const { userToken, isLoading } = useAuth();
  const segments = useSegments();
  
  // Check if current route is in profile setup flow
  const profileRoutes = ['basic-info', 'religion-info', 'location-info', 'professional-info', 'family-info'];
  const isProfileSetup = segments.some((seg) => {
    const segString = String(seg).replace(/^\(tabs\)\//, '');
    return profileRoutes.includes(segString);
  });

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
        {/* Always available - Auth & Profile Setup screens */}
        <Stack.Screen name="welcome" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="register" options={{ headerShown: false }} />
        <Stack.Screen name="forgot-password" options={{ headerShown: false }} />
        <Stack.Screen name="basic-info" options={{ headerShown: false }} />
        <Stack.Screen name="religion-info" options={{ headerShown: false }} />
        <Stack.Screen name="location-info" options={{ headerShown: false }} />
        <Stack.Screen name="professional-info" options={{ headerShown: false }} />
        <Stack.Screen name="family-info" options={{ headerShown: false }} />

        {/* Main app - only when userToken exists AND not in profile setup */}
        {userToken && !isProfileSetup && (
          <>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen
              name="modal"
              options={{ presentation: 'modal', title: 'Modal' }}
            />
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
      <ProfileProvider>
        <ThemeProvider
          value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}
        >
          <AppContent />
        </ThemeProvider>
      </ProfileProvider>
    </AuthProvider>
  );
}
