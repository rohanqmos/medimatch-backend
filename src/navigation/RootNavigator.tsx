import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../hooks/useAuth';
import Loading from '../components/common/Loading';

// Import screens
import WelcomeScreen from '../screens/auth/WelcomeScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';

// Profile Setup Screens
import BasicInfoScreen from '../screens/profile/BasicInfoScreen';
import ReligionInfoScreen from '../screens/profile/ReligionInfoScreen';
import LocationInfoScreen from '../screens/profile/LocationInfoScreen';
import ProfessionalInfoScreen from '../screens/profile/ProfessionalInfoScreen';
import FamilyInfoScreen from '../screens/profile/FamilyInfoScreen';

const Stack = createNativeStackNavigator();

export const RootNavigator = () => {
  const { userToken, isLoading } = useAuth();

  if (isLoading) {
    return <Loading fullScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {userToken ? (
          // Main App with Profile Setup Flow
          <>
            <Stack.Screen name="Main" component={MainPlaceholderScreen} />
          </>
        ) : (
          // Auth Flow
          <>
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
            <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
          </>
        )}
        <Stack.Screen name="BasicInfo" component={BasicInfoScreen} />
        <Stack.Screen name="ReligionInfo" component={ReligionInfoScreen} />
        <Stack.Screen name="LocationInfo" component={LocationInfoScreen} />
        <Stack.Screen name="ProfessionalInfo" component={ProfessionalInfoScreen} />
        <Stack.Screen name="FamilyInfo" component={FamilyInfoScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

// Placeholder for main screen since we only have auth screens fully implemented
const MainPlaceholderScreen = () => {
  return null;
};
