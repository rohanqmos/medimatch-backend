import React from 'react';
import {
  Stack,
  useSegments,
  router,
  usePathname,
} from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAuth } from '@/hooks/useAuth';

import { AuthProvider } from '@/context/AuthContext';
import { ProfileProvider } from '@/context/ProfileContext';
import Loading from '@/components/common/Loading';
import { useEffect } from 'react';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <AuthProvider>
      <ProfileProvider>
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
          <AppContent />
        </ThemeProvider>
      </ProfileProvider>
    </AuthProvider>
  );
}

function AppContent() {
  const colorScheme = useColorScheme();
  const { userToken, isLoading } = useAuth();
  const segments = useSegments();
  const currentPath = usePathname();

  // ── Profile setup routes ────────────────────────────────────
  const profileRoutes = [
    'otp-verification', 'profile-choice',
    'basic-info', 'religion-info', 'location-info', 'professional-info',
    'family-info', 'photo-upload', 'partner-preferences',
  ];
  const inProfileSetup = segments.some((seg) => profileRoutes.includes(String(seg).replace(/^\(tabs\)\//, '')));

  // ── Redirect / to match home when logged in ─────────────────
  useEffect(() => {
    if (userToken && !inProfileSetup && (currentPath === '/' || currentPath === '/index' || currentPath === '')) {
      router.replace('/match');
    }
  }, [userToken, inProfileSetup, currentPath]);

  if (isLoading) return <Loading fullScreen />;

  return (
    <>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: 'transparent' },
        }}
      >
        {/* Auth & onboarding screens — always mounted */}
        <Stack.Screen name="welcome" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="register" options={{ headerShown: false }} />
        <Stack.Screen name="forgot-password" options={{ headerShown: false }} />
        <Stack.Screen name="otp-verification" options={{ headerShown: false }} />
        <Stack.Screen name="profile-choice" options={{ headerShown: false, animation: 'fade' }} />
        <Stack.Screen name="basic-info" options={{ headerShown: false }} />
        <Stack.Screen name="religion-info" options={{ headerShown: false }} />
        <Stack.Screen name="location-info" options={{ headerShown: false }} />
        <Stack.Screen name="professional-info" options={{ headerShown: false }} />
        <Stack.Screen name="family-info" options={{ headerShown: false }} />
        <Stack.Screen name="photo-upload" options={{ headerShown: false }} />
        <Stack.Screen name="partner-preferences" options={{ headerShown: false }} />

{/* Main authenticated app — ONLY mounted after login + not in profile setup flow. */}
        {userToken && !inProfileSetup && (
          <>
            {/* App screens */}
            <Stack.Screen name="match" options={{ presentation: 'card', headerShown: false }} />
            <Stack.Screen
              name="modal"
              options={{ presentation: 'modal', title: 'Detail', headerShown: true }}
            />
          </>
        )}
      </Stack>
    </>
  );
}
