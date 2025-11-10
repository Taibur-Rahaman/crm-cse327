# Architecture Documentation

## System Architecture Overview

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (Next.js)                    │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │    Pages     │  │  Components  │  │   Contexts   │  │
│  │  (App Dir)   │  │    (UI +     │  │    (State)   │  │
│  │              │  │   Business)  │  │              │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
│         │                  │                  │          │
│         └──────────────────┴──────────────────┘          │
│                         │                                │
│                         ▼                                │
│  ┌─────────────────────────────────────────────────┐   │
│  │         Lib Layer (API, Auth, Utils)             │   │
│  └─────────────────────────────────────────────────┘   │
│                         │                                │
└─────────────────────────┼────────────────────────────────┘
                          │
          ┌───────────────┴───────────────┐
          │                               │
          ▼                               ▼
┌──────────────────┐          ┌──────────────────┐
│   REST API       │          │   WebSocket      │
│   (HTTP/Axios)   │          │   (Socket.IO)    │
└──────────────────┘          └──────────────────┘
          │                               │
          └───────────────┬───────────────┘
                          │
                          ▼
          ┌──────────────────────────────┐
          │   Backend Server (Express)    │
          │   - API Routes               │
          │   - WebSocket Server         │
          │   - OAuth2 Provider          │
          └──────────────────────────────┘
                          │
                          ▼
          ┌──────────────────────────────┐
          │   Database (PostgreSQL/      │
          │   MongoDB/MySQL)             │
          └──────────────────────────────┘
```

## Component Architecture

### 1. Authentication Flow

```
User → LoginForm → OAuth2/Demo
                      ↓
              Generate PKCE Challenge
                      ↓
              Redirect to OAuth Provider
                      ↓
              User Authorizes
                      ↓
              Callback → Exchange Code
                      ↓
              Receive JWT Tokens
                      ↓
              Store in Cookies
                      ↓
              Redirect to Dashboard
```

### 2. Data Flow

```
Component → Hook/Context → API Client → Interceptor → Backend
    ↑                                                      ↓
    └──────────────── Response ←──────────────────────────┘
```

### 3. WebRTC Call Flow

```
User A                                    User B
   │                                         │
   ├─ Start Call                             │
   ├─ Get Local Media Stream                 │
   ├─ Create Peer Connection                 │
   ├─ Create Offer                           │
   ├─ Send via Signaling Server ────────────→│
   │                                          ├─ Receive Offer
   │                                          ├─ Create Peer Connection
   │                                          ├─ Set Remote Description
   │                                          ├─ Create Answer
   │                                          ├─ Send Answer
   │←──────────────────────────────────────── │
   ├─ Set Remote Description                 │
   ├─ ICE Candidates Exchange ←──────────────→
   │                                          │
   └─ Connected P2P ─────────────────────────┘
```

## Directory Structure Deep Dive

### `/app` - Application Pages (Next.js App Router)

**Purpose**: Route handling and page components

```
app/
├── layout.tsx              # Root layout with AuthProvider
├── page.tsx                # Home page (redirects)
├── globals.css             # Global styles
├── login/
│   └── page.tsx           # Login page
├── auth/
│   └── callback/
│       └── page.tsx       # OAuth2 callback handler
└── dashboard/
    ├── layout.tsx         # Dashboard layout with sidebar
    ├── page.tsx           # Main dashboard
    ├── issues/
    │   └── page.tsx       # Issues page
    ├── contacts/
    │   └── page.tsx       # Contacts page
    └── calls/
        └── page.tsx       # Calls page
```

### `/components` - React Components

**Purpose**: Reusable and feature-specific components

```
components/
├── auth/
│   └── LoginForm.tsx      # Login UI (OAuth2 + Demo)
├── calls/
│   └── CallInterface.tsx  # Call UI with controls
├── contacts/
│   ├── ContactList.tsx    # Contact directory
│   └── ContactModal.tsx   # Add/Edit contact
├── dashboard/
│   ├── Sidebar.tsx        # Navigation sidebar
│   └── StatCard.tsx       # Statistics widget
├── issues/
│   ├── IssueList.tsx      # Issue table
│   └── IssueModal.tsx     # Add/Edit issue
└── ui/
    ├── Button.tsx         # Button component
    ├── Input.tsx          # Form inputs
    ├── Modal.tsx          # Modal dialog
    ├── Spinner.tsx        # Loading spinner
    └── index.ts           # Barrel export
```

### `/lib` - Business Logic & Utilities

**Purpose**: Core functionality and utilities

```
lib/
├── auth.ts               # OAuth2 + PKCE implementation
├── api.ts                # Axios client with interceptors
├── websocket.ts          # Socket.IO client
├── utils.ts              # Helper functions
└── constants.ts          # App constants
```

### `/contexts` - React Context

**Purpose**: Global state management

```
contexts/
└── AuthContext.tsx       # Authentication state
```

### `/hooks` - Custom React Hooks

**Purpose**: Reusable stateful logic

```
hooks/
└── useWebRTC.ts          # WebRTC call management
```

### `/types` - TypeScript Definitions

**Purpose**: Type safety across the app

```
types/
└── index.ts              # All type definitions
```

## Key Design Patterns

### 1. **Compound Component Pattern**

Used in `Modal`, `Input` components for flexible composition.

```typescript
// Modal can be used with any content
<Modal isOpen={true} onClose={handleClose}>
  <CustomContent />
</Modal>
```

### 2. **Custom Hook Pattern**

Encapsulates complex logic (e.g., `useWebRTC`)

```typescript
const { callState, startCall, endCall } = useWebRTC();
```

### 3. **Context + Provider Pattern**

Global state management for authentication

```typescript
<AuthProvider>
  <App />
</AuthProvider>
```

### 4. **Interceptor Pattern**

Automatic token refresh in API client

```typescript
apiClient.interceptors.response.use(
  response => response,
  async error => {
    // Auto refresh token on 401
  }
);
```

### 5. **Repository Pattern**

API methods organized by resource

```typescript
issuesAPI.getAll()
contactsAPI.create(data)
usersAPI.getMe()
```

## State Management

### Local State (useState)
- Component-specific UI state
- Form inputs
- Modal open/close

### Context State (AuthContext)
- User authentication
- User profile
- Login/logout actions

### Server State (API Calls)
- Issues data
- Contacts data
- Statistics

### WebRTC State (useWebRTC)
- Call state
- Media streams
- Peer connection

## Security Architecture

### 1. **Authentication**

```
OAuth2 Authorization Code + PKCE
    ↓
JWT Access Token (short-lived)
JWT Refresh Token (long-lived)
    ↓
Stored in HTTP-only Cookies (recommended)
    ↓
Automatic refresh on expiry
```

### 2. **Authorization**

- Route protection with authentication check
- Token validation on every API request
- Role-based access control ready

### 3. **Data Protection**

- Input validation
- XSS protection (React escaping)
- CSRF protection (tokens)
- Secure WebSocket connections

## Performance Optimizations

### 1. **Code Splitting**
- Next.js automatic code splitting
- Dynamic imports for heavy components
- Route-based chunking

### 2. **Image Optimization**
- Next.js Image component
- Automatic WebP conversion
- Lazy loading

### 3. **API Optimization**
- Request caching
- Debounced search
- Pagination support

### 4. **Rendering**
- Server Components where possible
- Client Components only when needed
- Memoization for expensive operations

## Scalability Considerations

### Horizontal Scaling
- Stateless authentication (JWT)
- WebSocket with sticky sessions
- Load balancer ready

### Vertical Scaling
- Efficient data structures
- Minimal re-renders
- Virtual scrolling for large lists

### Database
- Indexed queries
- Connection pooling
- Read replicas

## Testing Strategy (Recommended)

### Unit Tests
- Components (Jest + React Testing Library)
- Hooks (React Hooks Testing Library)
- Utilities (Jest)

### Integration Tests
- API integration
- WebSocket communication
- OAuth flow

### E2E Tests
- Critical user flows
- Cross-browser testing
- Mobile responsiveness

## Deployment Architecture

### Frontend
```
Next.js App
    ↓
Build (npm run build)
    ↓
Static + Server Assets
    ↓
Deploy to:
- Vercel (recommended)
- AWS Amplify
- Netlify
- Custom Node.js server
```

### Backend
```
Express Server
    ↓
Docker Container
    ↓
Deploy to:
- AWS ECS/EKS
- Google Cloud Run
- Heroku
- DigitalOcean
```

### WebRTC
```
STUN/TURN Servers
    ↓
- Google STUN (free)
- Coturn (self-hosted)
- Twilio TURN (paid)
```

## Monitoring & Logging

### Frontend
- Error boundaries
- Console logging (development)
- Analytics (production)

### Backend
- Winston/Pino logging
- Error tracking (Sentry)
- Performance monitoring (New Relic)

### WebRTC
- Connection quality metrics
- Call success/failure rates
- Bandwidth usage

## Future Architecture Improvements

1. **Microservices**: Split backend into services
2. **GraphQL**: Replace REST API
3. **Redis**: Caching layer
4. **Message Queue**: Async processing
5. **CDN**: Static asset delivery
6. **WebAssembly**: Performance-critical features

## Technology Decisions

### Why Next.js?
- Server-side rendering
- Built-in routing
- Image optimization
- Production-ready

### Why TypeScript?
- Type safety
- Better IDE support
- Refactoring confidence
- Documentation

### Why TailwindCSS?
- Utility-first
- Small bundle size
- Design consistency
- Rapid development

### Why WebRTC?
- Peer-to-peer
- Low latency
- No server bandwidth cost
- Native browser support

### Why Socket.IO?
- Real-time bidirectional
- Fallback support
- Room/namespace support
- Easy integration

## Conclusion

This architecture provides:
- ✓ Scalability
- ✓ Maintainability
- ✓ Security
- ✓ Performance
- ✓ Developer experience
- ✓ User experience

The modular design allows for easy feature additions and modifications without affecting existing functionality.
