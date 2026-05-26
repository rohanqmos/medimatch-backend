/**
 * Quick Reference - API Endpoints
 * All backend endpoints expected for MediMatch
 */

# MediMatch API Endpoints

## Authentication Endpoints

```
POST   /auth/login                # Login with email & password
POST   /auth/register             # Register new account
POST   /auth/logout               # Logout (clears token)
POST   /auth/refresh              # Refresh access token
POST   /auth/verify-email         # Verify email with OTP
POST   /auth/resend-otp           # Resend OTP to email
POST   /auth/forgot-password      # Request password reset
POST   /auth/reset-password       # Reset password with token
```

## User Endpoints

```
GET    /users/profile             # Get current user profile
PUT    /users/profile             # Update user profile
POST   /users/avatar              # Upload/change avatar
POST   /users/photos              # Upload multiple photos
DELETE /users/photos/:id          # Delete photo
GET    /users/preferences         # Get user preferences
PUT    /users/preferences         # Update preferences
GET    /users/:id                 # Get another user's profile (limited)
```

## Match Endpoints

```
GET    /matches                   # Get user's matches (paginated)
GET    /matches/suggestions       # Get suggested profiles to like
POST   /matches/like              # Like a user
POST   /matches/super-like        # Super like a user
POST   /matches/pass              # Pass/skip a user
GET    /matches/connections       # Get connected matches
DELETE /matches/:id               # Disconnect from a match
```

## Chat Endpoints

```
GET    /chat/conversations        # Get all conversations (paginated)
POST   /chat/conversations        # Start new conversation
GET    /chat/conversations/:id    # Get conversation details
GET    /chat/conversations/:id/messages  # Get messages (paginated)
POST   /chat/conversations/:id/messages  # Send message
PUT    /chat/conversations/:id    # Mark conversation as read
PUT    /chat/messages/:id/read    # Mark message as read
DELETE /chat/conversations/:id    # Delete conversation
POST   /chat/block                # Block user
DELETE /chat/block/:id            # Unblock user
```

## Subscription Endpoints

```
GET    /subscriptions/plans       # Get available subscription plans
GET    /subscriptions/active      # Get user's active subscription
POST   /subscriptions/purchase    # Purchase subscription
PUT    /subscriptions/upgrade     # Upgrade subscription
DELETE /subscriptions/cancel      # Cancel subscription
POST   /payments/initiate         # Initiate payment
POST   /payments/verify           # Verify payment
GET    /payments/history          # Get payment history
```

## Notification Endpoints

```
GET    /notifications             # Get all notifications (paginated)
PUT    /notifications/:id/read    # Mark notification as read
DELETE /notifications/:id         # Delete notification
PUT    /notifications/preferences # Update notification preferences
GET    /notifications/preferences # Get notification preferences
POST   /notifications/subscribe   # Subscribe to push notifications
```

## Request/Response Examples

### Login Request
```json
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "rememberMe": true
}
```

### Login Response (Success)
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "user123",
      "email": "user@example.com",
      "fullName": "John Doe",
      "avatar": "https://...",
      "verified": true
    },
    "tokens": {
      "accessToken": "eyJhbGc...",
      "refreshToken": "eyJhbGc...",
      "expiresIn": 3600,
      "tokenType": "Bearer"
    }
  },
  "timestamp": "2024-01-01T00:00:00Z"
}
```

### Error Response
```json
{
  "success": false,
  "statusCode": 401,
  "message": "Invalid credentials",
  "error": {
    "code": "INVALID_CREDENTIALS",
    "details": {
      "email": "Email or password is incorrect"
    }
  },
  "timestamp": "2024-01-01T00:00:00Z"
}
```

### Get Suggestions Request
```json
GET /matches/suggestions?page=1&limit=10
Authorization: Bearer <accessToken>
```

### Get Suggestions Response
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Suggestions retrieved",
  "data": {
    "items": [
      {
        "id": "match1",
        "user": {
          "id": "user456",
          "name": "Jane Doe",
          "age": 26,
          "avatar": "https://...",
          "photos": ["https://...", "https://..."],
          "location": "Mumbai"
        },
        "compatibility": 92,
        "distance": 5,
        "hasCommonInterests": true,
        "tags": ["Travel", "Reading"]
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 150,
      "pages": 15
    }
  },
  "timestamp": "2024-01-01T00:00:00Z"
}
```

## Authentication Headers

All protected endpoints require:

```
Authorization: Bearer <accessToken>
Content-Type: application/json
```

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 204 | No Content - Successful, no response body |
| 400 | Bad Request - Invalid parameters |
| 401 | Unauthorized - Token missing/invalid |
| 403 | Forbidden - No permission |
| 404 | Not Found - Resource not found |
| 409 | Conflict - Duplicate resource |
| 500 | Server Error |
| 503 | Service Unavailable |

## Pagination

All list endpoints support pagination:

```
GET /endpoint?page=1&limit=20&sort=createdAt&order=desc

Response includes:
{
  "data": {
    "items": [...],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 150,
      "pages": 8
    }
  }
}
```

## Rate Limiting

Expected headers in responses:
```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1234567890
```

## Implementation Notes

- All timestamps are ISO 8601 format
- All IDs are MongoDB ObjectIds (24-char hex strings)
- Pagination starts at page 1 (not 0)
- Default limit is 20 items per page
- Filtering is query parameter based
- Token expiry is in seconds

---

**See frontend implementation in:** `src/api/endpoints/`
