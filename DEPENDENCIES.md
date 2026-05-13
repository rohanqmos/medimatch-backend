/**
 * Required Dependencies for MediMatch
 * Add these to your package.json
 */

{
  "name": "medimatch",
  "version": "1.0.0",
  "main": "expo-router/entry",
  "scripts": {
    "start": "expo start",
    "android": "expo start --android",
    "ios": "expo start --ios",
    "web": "expo start --web",
    "test": "jest",
    "type-check": "tsc --noEmit",
    "lint": "eslint . --ext .ts,.tsx",
    "build:android": "eas build --platform android",
    "build:ios": "eas build --platform ios",
    "submit:android": "eas submit --platform android",
    "submit:ios": "eas submit --platform ios"
  },
  "dependencies": {
    "react": "18.2.0",
    "react-native": "0.73.0",
    "expo": "~50.0.0",
    "expo-router": "~3.0.0",
    "expo-constants": "~15.0.0",
    "expo-linking": "~6.0.0",
    "expo-splash-screen": "~0.27.0",
    "expo-status-bar": "~1.11.0",
    "expo-system-ui": "~3.0.0",
    "expo-updates": "~0.25.0",
    
    "react-native-gesture-handler": "~2.14.0",
    "react-native-reanimated": "~3.6.0",
    "react-native-screens": "~3.29.0",
    "react-native-safe-area-context": "4.8.2",
    "react-native-tab-view": "3.5.2",
    "react-native-pager-view": "6.2.3",
    
    "@react-native-async-storage/async-storage": "^1.21.0",
    "@react-native-community/hooks": "^3.0.0",
    
    "axios": "^1.6.0",
    
    "@react-navigation/native": "^6.0.0",
    "@react-navigation/bottom-tabs": "^6.0.0",
    "@react-navigation/stack": "^6.0.0",
    "@react-navigation/native-stack": "^6.0.0",
    
    "nativewind": "^2.0.0",
    "tailwindcss": "^3.0.0",
    
    "react-native-image-picker": "^7.0.0",
    "react-native-image-crop-picker": "^0.38.0",
    "react-native-svg": "13.14.0",
    "react-native-svg-transformer": "1.1.0",
    
    "zustand": "^4.4.0",
    "redux": "^4.2.0",
    "react-redux": "^8.1.0",
    "redux-thunk": "^2.4.0",
    
    "react-native-toast-notifications": "^3.3.0",
    "react-native-share": "^10.0.0",
    "date-fns": "^2.30.0",
    "lodash": "^4.17.0",
    "uuid": "^9.0.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-native": "^0.73.0",
    "@react-native-community/eslint-config": "^3.2.0",
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "@typescript-eslint/parser": "^6.0.0",
    "typescript": "~5.3.0",
    "eslint": "^8.0.0",
    "jest": "^29.0.0",
    "@testing-library/react-native": "^12.0.0",
    "babel-jest": "^29.0.0",
    "babel-preset-expo": "~10.0.0"
  },
  "resolutions": {
    "react": "18.2.0",
    "react-native": "0.73.0"
  }
}

/**
 * Install Command:
 * 
 * npm install
 * 
 * or
 * 
 * yarn install
 * 
 * ============================================================================
 * OPTIONAL DEPENDENCIES (if needed)
 * ============================================================================
 * 
 * For Firebase (Analytics, Messaging):
 * npm install firebase expo-notifications @react-native-firebase/analytics
 * 
 * For Stripe (Payments):
 * npm install @stripe/stripe-react-native expo-payments-stripe
 * 
 * For Sentry (Error Tracking):
 * npm install @sentry/react-native
 * 
 * For Realm (Local Database):
 * npm install realm
 * 
 * For Socket.io (Real-time Chat):
 * npm install socket.io-client
 * 
 * For Video Call (WebRTC):
 * npm install react-native-webrtc
 * 
 * ============================================================================
 */
