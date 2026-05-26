/**
 * Project Structure Summary
 * MediMatch - Complete Production-Ready Architecture
 */

# MediMatch Project Structure

## 📁 Complete Folder Structure

```
medimatch/
│
├── src/
│   │
│   ├── 🔐 api/                    # HTTP Communication Layer
│   │   ├── client.ts              # Axios instance with interceptors
│   │   ├── endpoints/
│   │   │   ├── auth.api.ts         # Login, Register, Token refresh
│   │   │   ├── user.api.ts         # Profile, Preferences
│   │   │   ├── match.api.ts        # Matches, Like, Pass
│   │   │   └── index.ts
│   │   └── interceptors/
│   │       ├── token.interceptor.ts # JWT injection & refresh
│   │       └── error.interceptor.ts # Error standardization
│   │
│   ├── 📱 screens/                # Full-page screens
│   │   ├── auth/
│   │   │   ├── LoginScreen.tsx
│   │   │   ├── RegisterScreen.tsx
│   │   │   └── ForgotPasswordScreen.tsx
│   │   ├── main/
│   │   │   ├── HomeScreen.tsx
│   │   │   ├── ExploreScreen.tsx
│   │   │   └── MatchesScreen.tsx
│   │   └── profile/
│   │       ├── ProfileScreen.tsx
│   │       └── EditProfileScreen.tsx
│   │
│   ├── 🎨 components/             # Reusable UI Components
│   │   ├── common/
│   │   │   ├── Button.tsx          # Reusable button
│   │   │   ├── Input.tsx           # Text input with validation
│   │   │   ├── Loading.tsx         # Loading spinner
│   │   │   ├── ErrorMessage.tsx    # Error display
│   │   │   └── index.ts
│   │   ├── cards/
│   │   │   ├── ProfileCard.tsx
│   │   │   ├── MatchCard.tsx
│   │   │   └── ChatCard.tsx
│   │   ├── modals/
│   │   │   ├── ConfirmModal.tsx
│   │   │   └── ShareModal.tsx
│   │   └── auth/
│   │       ├── OtpInput.tsx
│   │       └── SocialLogin.tsx
│   │
│   ├── ⚙️ services/               # Business Logic Layer
│   │   ├── auth/
│   │   │   └── auth.service.ts     # Login, Logout, Auth logic
│   │   ├── storage/
│   │   │   └── storage.service.ts  # Token & data persistence
│   │   └── api/
│   │       ├── match.service.ts    # Match business logic
│   │       ├── user.service.ts     # User business logic
│   │       └── chat.service.ts     # Chat business logic
│   │
│   ├── 🪝 hooks/                  # Custom React Hooks
│   │   ├── useAuth.ts              # Auth context hook
│   │   ├── useApi.ts               # Generic API hook
│   │   ├── useTheme.ts             # Theme management
│   │   └── index.ts
│   │
│   ├── 🌍 context/                # React Context (Global State)
│   │   ├── AuthContext.tsx         # Authentication state
│   │   ├── ThemeContext.tsx        # Theme state
│   │   └── MatchContext.tsx        # Match state
│   │
│   ├── 📊 state/                  # State Management (Redux optional)
│   │   ├── slices/
│   │   │   ├── authSlice.ts
│   │   │   ├── matchSlice.ts
│   │   │   └── ...
│   │   └── store.ts
│   │
│   ├── 📘 types/                  # TypeScript Interfaces
│   │   ├── index.ts               # Export all types
│   │   ├── auth.types.ts          # Auth interfaces
│   │   ├── user.types.ts          # User interfaces
│   │   ├── match.types.ts         # Match interfaces
│   │   ├── chat.types.ts          # Chat interfaces
│   │   ├── subscription.types.ts  # Subscription interfaces
│   │   ├── notification.types.ts  # Notification interfaces
│   │   ├── api.types.ts           # API request/response types
│   │   └── common.types.ts        # Common types
│   │
│   ├── 🎯 constants/              # Application Constants
│   │   ├── strings.ts             # All hardcoded strings
│   │   ├── theme.ts               # Design tokens (colors, spacing)
│   │   └── config.ts              # App configuration
│   │
│   ├── 🛠️ utils/                  # Utility Functions
│   │   ├── validators.ts          # Email, password validation
│   │   ├── formatters.ts          # Date, currency formatting
│   │   ├── logger.ts              # Logging utility
│   │   ├── helpers.ts             # Helper functions
│   │   └── index.ts
│   │
│   ├── 🧭 navigation/             # Navigation Setup
│   │   ├── RootNavigator.tsx      # Root navigation
│   │   ├── AuthNavigator.tsx      # Auth flow
│   │   └── MainNavigator.tsx      # Main app flow
│   │
│   ├── ⚙️ config/                 # Configuration
│   │   ├── env.ts                 # Environment variables
│   │   ├── api.config.ts          # API configuration
│   │   └── app.config.ts          # App configuration
│   │
│   ├── 🎪 features/               # Feature Modules (Scalable)
│   │   ├── chat/
│   │   │   ├── screens/           # Chat screens
│   │   │   ├── components/        # Chat components
│   │   │   ├── services/          # Chat services
│   │   │   ├── types/             # Chat types
│   │   │   ├── hooks/             # Chat hooks
│   │   │   └── index.ts           # Feature export
│   │   │
│   │   ├── matches/
│   │   │   ├── screens/
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   ├── types/
│   │   │   ├── hooks/
│   │   │   └── index.ts
│   │   │
│   │   ├── subscriptions/
│   │   │   ├── screens/
│   │   │   ├── components/
│   │   │   ├── services/
│   │   │   ├── types/
│   │   │   └── index.ts
│   │   │
│   │   └── notifications/
│   │       ├── screens/
│   │       ├── components/
│   │       ├── services/
│   │       ├── types/
│   │       └── index.ts
│   │
│   ├── 📦 assets/                 # Static Assets
│   │   ├── images/                # PNG, JPG images
│   │   ├── icons/                 # SVG, custom icons
│   │   └── fonts/                 # Custom fonts
│   │
│   ├── 🏗️ app/                    # Expo Router App Directory
│   │   ├── _layout.tsx            # Root layout
│   │   ├── (auth)/                # Auth routes
│   │   │   ├── _layout.tsx
│   │   │   ├── login.tsx
│   │   │   ├── register.tsx
│   │   │   └── forgot-password.tsx
│   │   │
│   │   └── (main)/                # Main app routes
│   │       ├── _layout.tsx        # Bottom tab navigator
│   │       ├── index.tsx          # Home screen
│   │       ├── explore.tsx        # Explore/Browse
│   │       ├── matches.tsx        # Matches list
│   │       ├── chat.tsx           # Chat list
│   │       └── profile.tsx        # User profile
│   │
│   └── ARCHITECTURE.md            # Detailed architecture guide
│
├── 📋 GETTING_STARTED.md          # Quick start guide
├── 📚 FEATURE_MODULE_EXAMPLE.md   # Feature module template
├── 🔧 DEPENDENCIES.md             # Dependencies list
├── .env.example                   # Environment template
├── package.json
├── tsconfig.json
├── expo-env.d.ts
├── app.json
├── .gitignore
└── README.md
```

## 🔄 Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     UI Layer (Screens)                       │
│         LoginScreen, ExploreScreen, etc.                     │
└──────────────────────────┬──────────────────────────────────┘
                           │ Uses hooks & context
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                  Hooks & Context Layer                       │
│      useAuth(), useApi(), AuthContext, etc.                  │
└──────────────────────────┬──────────────────────────────────┘
                           │ Calls services
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                  Services Layer                              │
│   AuthService, MatchService, ChatService, etc.              │
│      (Business Logic & State Management)                     │
└──────────────────────────┬──────────────────────────────────┘
                           │ Calls API endpoints
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                  API Endpoints Layer                         │
│    AuthApi, UserApi, MatchApi, etc.                         │
│        (HTTP request definitions)                            │
└──────────────────────────┬──────────────────────────────────┘
                           │ Uses HTTP client
                           ↓
┌─────────────────────────────────────────────────────────────┐
│                  HTTP Client (Axios)                         │
│   - Token Interceptor                                       │
│   - Error Interceptor                                       │
│   - Auto Token Refresh                                      │
└──────────────────────────┬──────────────────────────────────┘
                           │ Makes HTTP requests
                           ↓
┌─────────────────────────────────────────────────────────────┐
│              Node.js Backend with MongoDB                    │
│         API Endpoints (REST / GraphQL)                       │
└─────────────────────────────────────────────────────────────┘
```

## 📋 File Naming Conventions

| Type | Convention | Example |
|------|-----------|---------|
| Screens | PascalCase + Screen | `LoginScreen.tsx` |
| Components | PascalCase | `Button.tsx`, `ProfileCard.tsx` |
| Hooks | useXxx (camelCase) | `useAuth.ts`, `useApi.ts` |
| Services | camelCase.service.ts | `auth.service.ts` |
| APIs | camelCase.api.ts | `auth.api.ts` |
| Types | camelCase.types.ts | `auth.types.ts` |
| Utils | camelCase.ts | `validators.ts` |
| Context | PascalContextCapitalCase.tsx | `AuthContext.tsx` |

## 🚀 Key Features

✅ **Type-Safe**: Full TypeScript support  
✅ **Scalable**: Feature-based modular architecture  
✅ **Maintainable**: Clear separation of concerns  
✅ **Production-Ready**: Error handling, loading states, validation  
✅ **Secure**: JWT token management, secure storage  
✅ **Backend-Compatible**: MongoDB + Node.js integration ready  
✅ **Mobile-Optimized**: React Native + Expo Router  
✅ **Easy to Extend**: Add features with self-contained modules  

## 🔐 Authentication Flow

```
User Input → LoginScreen
           ↓
           useAuth() hook
           ↓
           AuthContext reducer
           ↓
           AuthService.login()
           ↓
           AuthApi.login()
           ↓
           HTTP Client (POST /auth/login)
           ↓
           Backend validates & returns tokens
           ↓
           StorageService stores tokens
           ↓
           TokenInterceptor injects in all requests
           ↓
           User authenticated ✓
```

## 📦 State Management Strategy

- **AuthContext**: Global authentication state
- **ThemeContext**: App theme state
- **FeatureContexts**: Feature-specific state
- **Local State**: Component-level state with useState

## 🔗 API Integration

All API endpoints follow this structure:

```typescript
// Base request/response format
{
  success: boolean,
  statusCode: number,
  message: string,
  data: T,
  timestamp: string
}

// Error response
{
  success: false,
  statusCode: number,
  message: string,
  error: {
    code: string,
    details: Record<string, any>
  }
}

// With JWT tokens
Authorization: Bearer <accessToken>
```

## 🎯 Next Steps

1. **Setup Environment**: Copy `.env.example` to `.env`
2. **Install Dependencies**: `npm install`
3. **Review Architecture**: Read `ARCHITECTURE.md`
4. **Start Development**: `npm start`
5. **Add Features**: Follow `FEATURE_MODULE_EXAMPLE.md`

## 📚 Quick Links

- [ARCHITECTURE.md](./src/ARCHITECTURE.md) - Detailed architecture
- [GETTING_STARTED.md](./GETTING_STARTED.md) - Setup guide
- [FEATURE_MODULE_EXAMPLE.md](./FEATURE_MODULE_EXAMPLE.md) - Feature template
- [DEPENDENCIES.md](./DEPENDENCIES.md) - Dependencies list

---

**Ready to build MediMatch! 🚀**
