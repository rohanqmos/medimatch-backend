/**
 * ARCHITECTURE GUIDE & FILE STRUCTURE DOCUMENTATION
 * MediMatch - Production-Ready React Native Matrimony App
 * 
 * ============================================================================
 * FOLDER STRUCTURE
 * ============================================================================
 * 
 * src/
 * ├── api/                        # API Layer - All backend communication
 * │   ├── client.ts               # HTTP client with interceptors
 * │   ├── endpoints/               # API endpoint definitions
 * │   │   ├── auth.api.ts          # Auth endpoints
 * │   │   ├── user.api.ts          # User profile endpoints
 * │   │   ├── match.api.ts         # Match endpoints
 * │   │   └── index.ts
 * │   └── interceptors/            # Request/Response handlers
 * │       ├── token.interceptor.ts # Auto token injection & refresh
 * │       └── error.interceptor.ts # Error standardization
 * │
 * ├── screens/                     # Screen components (full page)
 * │   ├── auth/                    # Authentication screens
 * │   │   ├── LoginScreen.tsx
 * │   │   ├── RegisterScreen.tsx
 * │   │   └── ForgotPasswordScreen.tsx
 * │   ├── main/                    # Main app screens
 * │   │   ├── HomeScreen.tsx
 * │   │   ├── ExploreScreen.tsx
 * │   │   ├── MatchesScreen.tsx
 * │   │   └── ChatScreen.tsx
 * │   └── profile/                 # Profile screens
 * │       ├── ProfileScreen.tsx
 * │       ├── EditProfileScreen.tsx
 * │       └── SettingsScreen.tsx
 * │
 * ├── components/                  # Reusable UI components
 * │   ├── common/                  # Generic components used everywhere
 * │   │   ├── Button.tsx           # Reusable button component
 * │   │   ├── Input.tsx            # Input field with validation
 * │   │   ├── Loading.tsx          # Loading spinner
 * │   │   ├── ErrorMessage.tsx     # Error display
 * │   │   └── index.ts
 * │   ├── auth/                    # Auth-specific components
 * │   │   ├── OtpInput.tsx
 * │   │   └── SocialLogin.tsx
 * │   ├── cards/                   # Card components
 * │   │   ├── ProfileCard.tsx      # User profile card for swiping
 * │   │   ├── MatchCard.tsx        # Match card in matches list
 * │   │   └── ChatCard.tsx         # Conversation card
 * │   └── modals/                  # Modal/popup components
 * │       ├── ConfirmModal.tsx
 * │       └── ShareModal.tsx
 * │
 * ├── services/                    # Business logic & external services
 * │   ├── auth/                    # Authentication service
 * │   │   └── auth.service.ts      # Login, register, logout logic
 * │   ├── api/                     # API service abstractions
 * │   │   ├── match.service.ts
 * │   │   ├── user.service.ts
 * │   │   └── chat.service.ts
 * │   └── storage/                 # Local storage service
 * │       └── storage.service.ts   # Token & data persistence
 * │
 * ├── hooks/                       # Custom React hooks
 * │   ├── useAuth.ts               # Auth state & methods
 * │   ├── useApi.ts                # Generic API call hook
 * │   ├── useTheme.ts              # Theme management
 * │   └── index.ts
 * │
 * ├── context/                     # React Context for state management
 * │   ├── AuthContext.tsx          # Global auth state
 * │   ├── MatchContext.tsx         # Match suggestions & swipe state
 * │   └── ThemeContext.tsx         # Theme state
 * │
 * ├── state/                       # State management (Redux/Zustand optional)
 * │   ├── slices/                  # Redux slices if using Redux
 * │   └── store.ts
 * │
 * ├── types/                       # TypeScript interfaces & types
 * │   ├── index.ts
 * │   ├── auth.types.ts            # Auth related types
 * │   ├── user.types.ts            # User profile types
 * │   ├── match.types.ts           # Match types
 * │   ├── chat.types.ts            # Chat/messaging types
 * │   ├── subscription.types.ts    # Subscription types
 * │   ├── api.types.ts             # API request/response types
 * │   ├── notification.types.ts    # Notification types
 * │   └── common.types.ts          # Common types
 * │
 * ├── constants/                   # Application constants
 * │   ├── strings.ts               # All hardcoded strings
 * │   ├── theme.ts                 # Design tokens, colors, spacing
 * │   └── config.ts                # App-wide configuration
 * │
 * ├── utils/                       # Utility functions
 * │   ├── validators.ts            # Email, password validation
 * │   ├── formatters.ts            # Date, currency formatting
 * │   ├── logger.ts                # Centralized logging
 * │   ├── helpers.ts               # Generic helper functions
 * │   └── index.ts
 * │
 * ├── navigation/                  # Navigation setup (Expo Router)
 * │   ├── RootNavigator.tsx        # Main navigation structure
 * │   ├── AuthNavigator.tsx        # Auth flow navigation
 * │   └── MainNavigator.tsx        # Main app navigation
 * │
 * ├── config/                      # Configuration files
 * │   ├── env.ts                   # Environment variables
 * │   ├── api.config.ts            # API configuration
 * │   └── app.config.ts            # App configuration
 * │
 * ├── assets/                      # Static assets
 * │   ├── images/                  # PNG, JPG images
 * │   ├── icons/                   # SVG, icon files
 * │   └── fonts/                   # Custom fonts
 * │
 * ├── features/                    # Feature-specific modules (scalable)
 * │   ├── chat/                    # Chat feature
 * │   │   ├── screens/
 * │   │   ├── components/
 * │   │   ├── services/
 * │   │   ├── types/
 * │   │   └── hooks/
 * │   ├── matches/                 # Matches feature
 * │   │   ├── screens/
 * │   │   ├── components/
 * │   │   ├── services/
 * │   │   ├── types/
 * │   │   └── hooks/
 * │   ├── subscriptions/           # Subscriptions/payments
 * │   │   ├── screens/
 * │   │   ├── components/
 * │   │   ├── services/
 * │   │   └── types/
 * │   └── notifications/           # Notifications
 * │       ├── screens/
 * │       ├── components/
 * │       ├── services/
 * │       └── types/
 * │
 * └── app/                         # Expo Router app directory
 *     ├── _layout.tsx              # Root layout
 *     ├── (auth)/                  # Auth routes
 *     │   ├── _layout.tsx
 *     │   ├── login.tsx
 *     │   └── register.tsx
 *     └── (main)/                  # Main app routes
 *         ├── _layout.tsx
 *         ├── index.tsx
 *         └── ...
 * 
 * ============================================================================
 * FILE NAMING CONVENTIONS
 * ============================================================================
 * 
 * Screens:              PascalCase + Screen suffix
 *                       Example: LoginScreen.tsx
 * 
 * Components:           PascalCase
 *                       Example: Button.tsx, ProfileCard.tsx
 * 
 * Types/Interfaces:     camelCase + .types.ts
 *                       Example: auth.types.ts, user.types.ts
 * 
 * Services:             camelCase + .service.ts
 *                       Example: auth.service.ts, match.service.ts
 * 
 * API Endpoints:        camelCase + .api.ts
 *                       Example: auth.api.ts, user.api.ts
 * 
 * Hooks:                useXxx (camelCase with use prefix)
 *                       Example: useAuth.ts, useApi.ts
 * 
 * Utils:                camelCase + .ts
 *                       Example: validators.ts, formatters.ts
 * 
 * ============================================================================
 * AUTHENTICATION FLOW
 * ============================================================================
 * 
 * 1. LOGIN SCREEN (src/screens/auth/LoginScreen.tsx)
 *    - User enters credentials
 *    - Form validation in component
 *    - Calls useAuth().login()
 * 
 * 2. useAuth HOOK (src/hooks/useAuth.ts)
 *    - Gets AuthContext
 *    - Returns { user, isLoading, login, logout, error }
 * 
 * 3. AuthContext (src/context/AuthContext.tsx)
 *    - Manages global auth state
 *    - Calls AuthService methods
 * 
 * 4. AuthService (src/services/auth/auth.service.ts)
 *    - Business logic for authentication
 *    - Calls AuthApi methods
 * 
 * 5. AuthApi (src/api/endpoints/auth.api.ts)
 *    - Makes HTTP calls to backend
 *    - Returns raw API response
 * 
 * 6. HTTP Client (src/api/client.ts)
 *    - Handles request/response interceptors
 *    - Injects auth tokens
 *    - Handles token refresh
 * 
 * 7. Storage Service (src/services/storage/storage.service.ts)
 *    - Stores tokens and user data
 *    - Persists data locally
 * 
 * ============================================================================
 * WHERE TO PUT WHAT
 * ============================================================================
 * 
 * LOGIN CODE:
 *   - Component (UI):      src/screens/auth/LoginScreen.tsx
 *   - Business Logic:      src/services/auth/auth.service.ts
 *   - API Call:            src/api/endpoints/auth.api.ts
 *   - Types:               src/types/auth.types.ts
 *   - State Management:    src/context/AuthContext.tsx
 * 
 * API CALLS:
 *   - Define in:           src/api/endpoints/[feature].api.ts
 *   - Wrap in Service:     src/services/[feature]/[feature].service.ts
 *   - Use in Component:    Via Hook (useApi) or Service directly
 * 
 * REUSABLE UI COMPONENTS:
 *   - Generic Components:  src/components/common/
 *   - Feature Components:  src/components/[feature]/
 *   - Card Components:     src/components/cards/
 *   - Modals:             src/components/modals/
 * 
 * NAVIGATION:
 *   - Setup in:            src/app/ (Expo Router)
 *   - Structure in:        src/navigation/
 *   - Link from Components: Use Expo Router navigation
 * 
 * AUTHENTICATION TOKENS:
 *   - Stored in:           src/services/storage/storage.service.ts
 *   - Injected in:         src/api/interceptors/token.interceptor.ts
 *   - Auto-refreshed in:   src/api/interceptors/token.interceptor.ts
 *   - Used in:             All API calls via HTTP client
 * 
 * FEATURE MODULES (Chat, Matches, etc):
 *   - Each feature is self-contained:
 *     src/features/[featureName]/
 *     ├── screens/
 *     ├── components/
 *     ├── services/
 *     ├── types/
 *     └── hooks/
 * 
 * ============================================================================
 * API INTEGRATION WITH MONGODB NODE.JS BACKEND
 * ============================================================================
 * 
 * Backend Expected Response Format:
 * {
 *   "success": true,
 *   "statusCode": 200,
 *   "message": "Success",
 *   "data": { ... },
 *   "timestamp": "2024-01-01T00:00:00Z"
 * }
 * 
 * Backend Error Response Format:
 * {
 *   "success": false,
 *   "statusCode": 400,
 *   "message": "Error message",
 *   "error": {
 *     "code": "ERROR_CODE",
 *     "message": "Detailed error"
 *   }
 * }
 * 
 * JWT Token Handling:
 * - Backend sends: accessToken, refreshToken, expiresIn
 * - Frontend stores in: AsyncStorage (secure)
 * - Sent in: Authorization: Bearer <token>
 * - Refresh: When 401 received
 * 
 * Request Headers:
 * Authorization: Bearer <accessToken>
 * Content-Type: application/json
 * 
 * ============================================================================
 * FUTURE FEATURES STRUCTURE
 * ============================================================================
 * 
 * CHAT FEATURE:
 *   src/features/chat/
 *   ├── screens/ChatListScreen.tsx, ChatDetailScreen.tsx
 *   ├── components/MessageBubble.tsx, ChatInput.tsx
 *   ├── services/chat.service.ts
 *   ├── types/chat.types.ts
 *   └── hooks/useChat.ts, useMessages.ts
 * 
 * MATCHES FEATURE:
 *   src/features/matches/
 *   ├── screens/ExploreScreen.tsx, MatchesListScreen.tsx
 *   ├── components/SwipeCard.tsx, MatchCard.tsx
 *   ├── services/match.service.ts
 *   ├── types/match.types.ts
 *   └── hooks/useSwipe.ts, useMatches.ts
 * 
 * SUBSCRIPTIONS FEATURE:
 *   src/features/subscriptions/
 *   ├── screens/PlansScreen.tsx, PaymentScreen.tsx
 *   ├── components/PlanCard.tsx, PaymentForm.tsx
 *   ├── services/subscription.service.ts, payment.service.ts
 *   ├── types/subscription.types.ts
 *   └── hooks/useSubscription.ts
 * 
 * NOTIFICATIONS FEATURE:
 *   src/features/notifications/
 *   ├── screens/NotificationsScreen.tsx
 *   ├── components/NotificationItem.tsx
 *   ├── services/notification.service.ts
 *   ├── types/notification.types.ts
 *   └── hooks/useNotifications.ts
 * 
 * ============================================================================
 * BEST PRACTICES
 * ============================================================================
 * 
 * 1. SEPARATION OF CONCERNS:
 *    - Screens: Only handle UI rendering and navigation
 *    - Services: Handle business logic and state
 *    - API: Handle HTTP communication only
 *    - Hooks: Provide reusable logic
 * 
 * 2. ERROR HANDLING:
 *    - Catch errors at service layer
 *    - Display user-friendly messages
 *    - Log errors for debugging
 *    - Provide retry mechanisms
 * 
 * 3. LOADING STATES:
 *    - Show loading indicator during API calls
 *    - Disable buttons during async operations
 *    - Show skeleton screens for better UX
 * 
 * 4. VALIDATION:
 *    - Validate on client before sending
 *    - Validate on server (always)
 *    - Show field-specific errors
 *    - Use centralized validators
 * 
 * 5. STATE MANAGEMENT:
 *    - Use Context for global state (auth, theme)
 *    - Use local state for component state
 *    - Use custom hooks for logic reuse
 *    - Avoid prop drilling
 * 
 * 6. TYPE SAFETY:
 *    - Use TypeScript for all files
 *    - Define types in src/types/
 *    - Use strict mode in tsconfig
 *    - Export types from endpoints
 * 
 * 7. API CALLS:
 *    - Centralize all API endpoints
 *    - Use interceptors for auth tokens
 *    - Handle token refresh automatically
 *    - Standardize error responses
 * 
 * 8. NAMING:
 *    - Use clear, descriptive names
 *    - Follow PascalCase for components
 *    - Follow camelCase for functions/variables
 *    - Use prefixes: use for hooks, is/has for booleans
 * 
 * ============================================================================
 * PRODUCTION DEPLOYMENT
 * ============================================================================
 * 
 * Environment Setup:
 * - Create .env.production with production API URL
 * - Use different API URLs for dev/staging/production
 * - Store sensitive data only in env variables
 * 
 * Build for Play Store:
 * eas build --platform android --auto-submit
 * 
 * Build for App Store:
 * eas build --platform ios --auto-submit
 * 
 * ============================================================================
 */
