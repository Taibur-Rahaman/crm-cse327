# CRM System - Project Summary

## Overview
A full-featured CRM (Customer Relationship Management) system built with modern web technologies including Next.js, TypeScript, TailwindCSS, and WebRTC.

## Completed Features

### 1. OAuth2 Authentication System ✓
**Location**: `lib/auth.ts`, `components/auth/LoginForm.tsx`
- OAuth2 Authorization Code flow with PKCE implementation
- JWT token management (access & refresh tokens)
- Automatic token refresh with interceptors
- Demo mode for testing without OAuth2 provider
- Session management with cookies
- Protected route middleware

**Key Components**:
- `LoginForm` - Handles OAuth2 and demo login
- `AuthContext` - Global authentication state
- `auth.ts` - OAuth2 utilities and token management

### 2. Dashboard with Issue Tracking ✓
**Location**: `app/dashboard/`, `components/issues/`, `components/dashboard/`

**Features**:
- Real-time statistics widgets showing:
  - Total open issues
  - Issues in progress
  - Closed issues
  - Total contacts
- Complete CRUD operations for issues
- Issue properties:
  - Title and description
  - Status: Open, In Progress, Resolved, Closed
  - Priority: Low, Medium, High, Urgent
  - Assignee tracking
  - Timestamps
- Modern table interface with inline actions
- Modal-based create/edit forms
- Color-coded status and priority badges

**Key Components**:
- `IssueList` - Issue table with CRUD operations
- `IssueModal` - Create/edit issue form
- `StatCard` - Dashboard statistics widget
- `DashboardPage` - Main dashboard view

### 3. Audio & Video Calling System ✓
**Location**: `components/calls/`, `hooks/useWebRTC.ts`

**Features**:
- WebRTC-based peer-to-peer calls
- Support for both audio-only and video calls
- Real-time call controls:
  - Mute/unmute audio
  - Enable/disable video
  - End call
- Call status display (Calling, Connected, Ended)
- Picture-in-picture local video preview
- STUN server integration for NAT traversal
- Media stream management
- Participant information display

**Key Components**:
- `CallInterface` - Call UI with controls
- `useWebRTC` - Custom hook for WebRTC logic
- RTCPeerConnection management
- MediaStream handling

### 4. Contacts / Client Management ✓
**Location**: `components/contacts/`, `app/dashboard/contacts/`

**Features**:
- Complete contact directory
- Search functionality
- Contact properties:
  - Name, email, phone
  - Company and position
  - Custom tags
  - Notes
  - Interaction history
- Card-based grid layout
- Modal-based create/edit forms
- Tag management system
- Delete with confirmation

**Key Components**:
- `ContactList` - Contact directory with search
- `ContactModal` - Create/edit contact form
- Grid layout with card design

## Project Structure

```
crm-cse327/
├── app/                          # Next.js App Router
│   ├── auth/
│   │   └── callback/
│   │       └── page.tsx         # OAuth2 callback handler
│   ├── dashboard/
│   │   ├── calls/
│   │   │   └── page.tsx         # Calls page
│   │   ├── contacts/
│   │   │   └── page.tsx         # Contacts page
│   │   ├── issues/
│   │   │   └── page.tsx         # Issues page
│   │   ├── layout.tsx           # Dashboard layout with sidebar
│   │   └── page.tsx             # Main dashboard
│   ├── login/
│   │   └── page.tsx             # Login page
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout with AuthProvider
│   └── page.tsx                 # Home page (redirects)
│
├── components/
│   ├── auth/
│   │   └── LoginForm.tsx        # OAuth2 & demo login
│   ├── calls/
│   │   └── CallInterface.tsx    # Call UI with controls
│   ├── contacts/
│   │   ├── ContactList.tsx      # Contact directory
│   │   └── ContactModal.tsx     # Contact form modal
│   ├── dashboard/
│   │   ├── Sidebar.tsx          # Navigation sidebar
│   │   └── StatCard.tsx         # Statistics widget
│   ├── issues/
│   │   ├── IssueList.tsx        # Issue table
│   │   └── IssueModal.tsx       # Issue form modal
│   └── ui/
│       ├── Button.tsx           # Reusable button
│       ├── Input.tsx            # Form inputs (Input, TextArea, Select)
│       └── Modal.tsx            # Modal dialog
│
├── contexts/
│   └── AuthContext.tsx          # Authentication context & provider
│
├── hooks/
│   └── useWebRTC.ts            # WebRTC hook for calls
│
├── lib/
│   ├── api.ts                   # Axios client with auth interceptors
│   ├── auth.ts                  # OAuth2 & PKCE utilities
│   └── websocket.ts             # Socket.IO client
│
├── types/
│   └── index.ts                 # TypeScript type definitions
│
├── .env.local.example           # Environment variables template
├── .eslintignore               # ESLint ignore rules
├── mock-backend.js             # Example backend server
├── README.md                    # Project documentation
└── package.json                 # Dependencies and scripts
```

## Technology Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS 4
- **UI Icons**: Heroicons v2
- **HTTP Client**: Axios
- **Real-time**: Socket.IO Client
- **WebRTC**: Native Browser APIs
- **State**: React Context + Hooks

### Authentication
- OAuth2 Authorization Code Flow
- PKCE (Proof Key for Code Exchange)
- JWT tokens
- Cookie-based session storage

### Communication
- REST API (Axios)
- WebSocket (Socket.IO)
- WebRTC (Peer-to-peer)

## File Descriptions

### Core Configuration
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.ts` - TailwindCSS configuration
- `next.config.ts` - Next.js configuration
- `.env.local.example` - Environment variables template

### Type Definitions (`types/index.ts`)
- `User`, `AuthTokens`, `OAuth2Config` - Authentication types
- `Issue`, `IssueFormData` - Issue management types
- `Contact`, `ContactFormData` - Contact management types
- `Call`, `CallState` - WebRTC call types
- `DashboardStats` - Dashboard statistics types
- `WSMessage` - WebSocket message types

### Authentication System
- `lib/auth.ts`:
  - `generatePKCE()` - Generate PKCE challenge
  - `initiateOAuth2Login()` - Start OAuth2 flow
  - `exchangeCodeForTokens()` - Exchange auth code for tokens
  - `refreshAccessToken()` - Refresh expired tokens
  - Token storage and retrieval functions

- `lib/api.ts`:
  - Axios instance with auth interceptors
  - Automatic token refresh on 401
  - API endpoints for issues, contacts, users

### UI Components
- **Button**: Variants (primary, secondary, danger, success), sizes, loading state
- **Input**: Text input, textarea, select with labels and error states
- **Modal**: Reusable modal dialog with backdrop
- **StatCard**: Dashboard statistics widget with trends

### Business Logic
- **IssueList**: Issue management with CRUD operations
- **ContactList**: Contact management with search
- **CallInterface**: WebRTC call UI
- **useWebRTC**: WebRTC state management and peer connection

## API Integration

### Expected Backend Endpoints
```
GET    /api/issues          - List all issues
POST   /api/issues          - Create issue
PUT    /api/issues/:id      - Update issue
DELETE /api/issues/:id      - Delete issue
GET    /api/issues/stats    - Get statistics

GET    /api/contacts        - List contacts (with search)
POST   /api/contacts        - Create contact
PUT    /api/contacts/:id    - Update contact
DELETE /api/contacts/:id    - Delete contact

GET    /api/users/me        - Get current user
```

### WebSocket Events
```
issue_created   - New issue notification
issue_updated   - Issue update notification
issue_deleted   - Issue deletion notification
call_signal     - WebRTC signaling
```

## Setup Instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment**:
   ```bash
   cp .env.local.example .env.local
   ```
   
3. **Update OAuth2 credentials** in `.env.local`:
   - `NEXT_PUBLIC_OAUTH_CLIENT_ID`
   - `NEXT_PUBLIC_OAUTH_AUTH_ENDPOINT`
   - `NEXT_PUBLIC_OAUTH_TOKEN_ENDPOINT`
   - `NEXT_PUBLIC_OAUTH_REDIRECT_URI`

4. **Run development server**:
   ```bash
   npm run dev
   ```

5. **(Optional) Run mock backend**:
   ```bash
   npm install express socket.io cors
   node mock-backend.js
   ```

## Usage Guide

### Authentication
1. Navigate to `http://localhost:3000`
2. Click "Sign in with OAuth2" (requires OAuth2 provider)
   - OR -
   Click "Use Demo Mode" for testing

### Dashboard
- View real-time statistics
- Quick access to issues, contacts, and calls
- Navigate using the sidebar

### Issue Management
1. Click "Create Issue" to add new issue
2. Fill in title, description, status, priority
3. Edit issues using the pencil icon
4. Delete issues using the trash icon

### Contact Management
1. Click "Add Contact" to create new contact
2. Use search bar to filter contacts
3. Add tags for organization
4. Edit or delete using card actions

### Making Calls
1. Navigate to Calls page
2. Click "Audio Call" or "Video Call"
3. Grant camera/microphone permissions
4. Use controls to mute/unmute
5. Click "End Call" to terminate

## Browser Permissions
The application requires:
- Camera access (for video calls)
- Microphone access (for audio/video calls)

## Security Features
- PKCE for OAuth2 security
- Automatic token refresh
- Protected routes
- HTTPS required for production WebRTC

## Development Notes
- Demo mode uses mock tokens for testing
- WebRTC uses Google STUN servers
- Mock backend provided for API testing
- TypeScript strict mode enabled
- ESLint configured for code quality

## Future Enhancements
- Backend API implementation
- Database integration
- Email notifications
- File attachments
- Team collaboration
- Analytics dashboard
- Mobile responsive improvements
- Dark mode support
- Internationalization

## Performance Optimizations
- Next.js App Router for optimal loading
- Component lazy loading
- Optimized images
- TailwindCSS for minimal CSS
- TypeScript for type safety

## Deployment Considerations
- Configure production OAuth2 redirect URIs
- Set up proper CORS for backend
- Use HTTPS for WebRTC
- Configure environment variables
- Set up proper token storage (HTTP-only cookies)

## Browser Compatibility
- Chrome/Edge (latest) ✓
- Firefox (latest) ✓
- Safari (latest) ✓
- WebRTC supported browsers required

---

**Status**: Ready for development and testing
**Build Status**: Compiling successfully
**Linting**: Passing (with mock-backend ignored)
