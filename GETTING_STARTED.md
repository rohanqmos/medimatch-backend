/**
 * Getting Started Guide
 * MediMatch Project Setup
 */

# Getting Started with MediMatch

## Project Setup

### 1. Clone and Install Dependencies

```bash
cd medimatch
npm install
# or
yarn install
```

### 2. Environment Setup

Create `.env` file in root directory:

```env
# API Configuration
EXPO_PUBLIC_API_URL=http://localhost:5000/api
EXPO_PUBLIC_API_TIMEOUT=30000
EXPO_PUBLIC_ENV=development
EXPO_PUBLIC_LOG_LEVEL=info

# Optional: Firebase/Third-party integrations
# EXPO_PUBLIC_FIREBASE_API_KEY=...
# EXPO_PUBLIC_STRIPE_PUBLIC_KEY=...
```

For production:

```env
EXPO_PUBLIC_API_URL=https://api.medimatch.com
EXPO_PUBLIC_ENV=production
EXPO_PUBLIC_LOG_LEVEL=error
```

### 3. Start Development Server

```bash
npm start
# or
expo start
```

Choose:
- `i` - Open iOS simulator
- `a` - Open Android emulator
- `w` - Open web browser

## File Structure Quick Reference

```
src/
├── api/              ← HTTP client & endpoints
├── screens/          ← Full-page components
├── components/       ← Reusable UI components
├── services/         ← Business logic
├── hooks/            ← Custom React hooks
├── context/          ← Global state (Auth, Theme)
├── types/            ← TypeScript interfaces
├── constants/        ← Colors, strings, config
├── utils/            ← Helper functions
├── features/         ← Feature modules (Chat, Matches, etc)
└── assets/           ← Images, fonts, icons
```

## Key Concepts

### Authentication Flow

1. User enters credentials → **LoginScreen**
2. Component calls → **useAuth().login()**
3. Hook calls → **AuthContext**
4. Context calls → **AuthService.login()**
5. Service calls → **AuthApi.login()**
6. API calls → **apiClient.post()**
7. Token stored → **StorageService.setToken()**
8. Token injected → **TokenInterceptor**

### Making API Calls

```typescript
import { useApi } from '@/hooks';
import { MatchApi } from '@/api/endpoints';

const MyComponent = () => {
  const { data, isLoading, error } = useApi(
    () => MatchApi.getSuggestions()
  );

  if (isLoading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return <View>{/* Render data */}</View>;
};
```

### Using Authentication

```typescript
import { useAuth } from '@/hooks';

const MyComponent = () => {
  const { user, isLoading, login, logout } = useAuth();

  if (!user) {
    return <Text>Not logged in</Text>;
  }

  return (
    <View>
      <Text>Welcome, {user.fullName}</Text>
      <Button onPress={logout} title="Logout" />
    </View>
  );
};
```

### Creating Reusable Components

```typescript
// src/components/common/MyComponent.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS, SPACING } from '@/constants/theme';

interface MyComponentProps {
  title: string;
  onPress?: () => void;
}

const MyComponent: React.FC<MyComponentProps> = ({ title, onPress }) => {
  return (
    <View style={styles.container}>
      {/* Component JSX */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: SPACING.MD,
    backgroundColor: COLORS.BG_PRIMARY,
  },
});

export default MyComponent;
```

## Common Tasks

### Add New Screen

1. Create file: `src/screens/[feature]/MyScreen.tsx`
2. Add route in: `src/app/`
3. Import in navigation setup

### Add New API Endpoint

1. Add type in: `src/types/[feature].types.ts`
2. Add endpoint in: `src/api/endpoints/[feature].api.ts`
3. Export from: `src/api/endpoints/index.ts`
4. Use in component via hook

### Add New Feature

1. Create folder: `src/features/[featureName]/`
2. Structure:
   ```
   src/features/[featureName]/
   ├── screens/
   ├── components/
   ├── services/
   ├── types/
   └── hooks/
   ```
3. Export from feature index

### Handle Errors

```typescript
import { ErrorMessage } from '@/components/common';

const MyComponent = () => {
  const [error, setError] = useState<string | null>(null);

  const handleAction = async () => {
    try {
      // Do something
    } catch (err: any) {
      setError(err?.message || 'Something went wrong');
    }
  };

  return (
    <>
      {error && <ErrorMessage message={error} onRetry={handleAction} />}
    </>
  );
};
```

## Testing

```bash
npm test
# or
yarn test
```

## Building for Production

### Android

```bash
eas build --platform android
```

### iOS

```bash
eas build --platform ios
```

## Troubleshooting

### Issues with AsyncStorage

Make sure you have installed:
```bash
npm install @react-native-async-storage/async-storage
```

### Issues with Axios

```bash
npm install axios
```

### Issues with TypeScript

```bash
npm install typescript
```

## Resources

- [React Native Docs](https://reactnative.dev)
- [Expo Router Docs](https://expo.dev/routing)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Axios Docs](https://axios-http.com)

## Support

For issues or questions, create an issue in the repository.

---

**Happy Coding! 🚀**
