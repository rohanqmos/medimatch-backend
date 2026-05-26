import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../hooks/useAuth';
import Loading from '../components/common/Loading';

import WelcomeScreen            from '../screens/auth/WelcomeScreen';
import LoginScreen              from '../screens/auth/LoginScreen';
import ForgotPasswordScreen     from '../screens/auth/ForgotPasswordScreen';
import RegisterScreen           from '../screens/auth/RegisterScreen';
import OTPVerificationScreen    from '../screens/auth/OTPVerificationScreen';
import ProfileChoiceScreen      from '../screens/profile/ProfileChoiceScreen';
import BasicInfoScreen          from '../screens/profile/BasicInfoScreen';
import ReligionInfoScreen       from '../screens/profile/ReligionInfoScreen';
import LocationInfoScreen       from '../screens/profile/LocationInfoScreen';
import ProfessionalInfoScreen   from '../screens/profile/ProfessionalInfoScreen';
import FamilyInfoScreen         from '../screens/profile/FamilyInfoScreen';
import PhotoUploadScreen        from '../screens/profile/PhotoUploadScreen';
import PartnerPreferencesScreen from '../screens/profile/PartnerPreferencesScreen';
import MatchScreen              from '../screens/match/MatchScreen';

const Stack = createNativeStackNavigator();

/**
 * RootNavigator
 * Top-level React Native Navigation Tree — and this is all it does.
 *
 * Primary navigation is handled by app/_layout.tsx (Expo Router).
 * UseRootNavigator is only mounted inside App.tsx as the initial entry.
 *
 * ┌─────────────────────────────────────────────────────┐
 * │  !userToken           userToken                      │
 * │  ───────────────      ─────────────────────────────  │
 * │  Welcome → Login → Register → OTP → ProfileChoice    │
 * │  → BasicInfo → Religion → Location → Professional    │
 * │  → Family → PhotoUpload → PartnerPreferences        │
 * │  ↓                                        ↓         │
 * │  Repeat (back)                     MatchScreen       │
 * └─────────────────────────────────────────────────────┘
 */
export const RootNavigator = () => {
  const { userToken, isLoading } = useAuth();

  if (isLoading) return <Loading fullScreen />;

  /**
   * When userToken exists RootNavigator collapses to [] and the
   * expo-router _layout mounts the matching tabs. When no token
   * RootNavigator presents the auth onboarding tree.
   */
  return (
    <NavigationContainer
      theme={{
        ...DefaultTheme,
        colors: { ...DefaultTheme.colors, background: '#FFFFFF', primary: '#E67E22' },
      }}
    >
      <Stack.Navigator
        initialRouteName={userToken ? 'MatchDrawer' : 'Welcome'}
        screenOptions={{ headerShown: false, animation: 'fade_from_bottom' }}
      >
        {!userToken ? (
          <>
            {/* ── UNAUTHENTICATED ── Auth + sign-up flow */}
            <Stack.Screen name="Welcome"          component={WelcomeScreen} />
            <Stack.Screen name="Login"            component={LoginScreen} />
            <Stack.Screen name="Register"         component={RegisterScreen} />
            <Stack.Screen name="OTPVerification"  component={OTPVerificationScreen} />
            <Stack.Screen name="ForgotPassword"   component={ForgotPasswordScreen} />
            <Stack.Screen name="ProfileChoice"    component={ProfileChoiceScreen} />
            <Stack.Screen name="BasicInfo"        component={BasicInfoScreen} />
            <Stack.Screen name="ReligionInfo"     component={ReligionInfoScreen} />
            <Stack.Screen name="LocationInfo"     component={LocationInfoScreen} />
            <Stack.Screen name="ProfessionalInfo" component={ProfessionalInfoScreen} />
            <Stack.Screen name="FamilyInfo"       component={FamilyInfoScreen} />
            <Stack.Screen name="PhotoUpload"      component={PhotoUploadScreen} />
            <Stack.Screen name="PartnerPreferences" component={PartnerPreferencesScreen} />
          </>
        ) : (
          <>
            {/* ── AUTHENTICATED ── Main app match tab */}
            <Stack.Screen name="MatchDrawer" component={MatchStandalone} options={{ gestureEnabled: false }} />
            {/* Profile screens accessible from in-app */}
            <Stack.Screen name="ProfileChoice"       component={ProfileChoiceScreen} />
            <Stack.Screen name="BasicInfo"           component={BasicInfoScreen} />
            <Stack.Screen name="ReligionInfo"        component={ReligionInfoScreen} />
            <Stack.Screen name="LocationInfo"        component={LocationInfoScreen} />
            <Stack.Screen name="ProfessionalInfo"    component={ProfessionalInfoScreen} />
            <Stack.Screen name="FamilyInfo"          component={FamilyInfoScreen} />
            <Stack.Screen name="PhotoUpload"         component={PhotoUploadScreen} />
            <Stack.Screen name="PartnerPreferences"  component={PartnerPreferencesScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

/**
 * Wrap MatchScreen with a matching Unity layout so it acts as the
 * primary tab surface when RootNavigator handles the main stack.
 */
const MatchStandalone: React.FC = () => {
  return <MatchScreen />;
};

export default RootNavigator;
