# CRM System - Modern Customer Relationship Management

A modern, feature-rich CRM system built with Next.js, TypeScript, and TailwindCSS. This application includes OAuth2 authentication, issue tracking, contact management, and real-time audio/video calling capabilities.

## Features

### 🔐 OAuth2 Authentication
- Secure login using OAuth2 Authorization Code flow with PKCE
- JWT-based access and refresh tokens
- Automatic token refresh
- Protected routes with authentication middleware

### 📊 Dashboard with Issue Tracking
- Real-time statistics widgets
- Issue management (Create, Read, Update, Delete)
- Status tracking (Open, In Progress, Resolved, Closed)
- Priority levels (Low, Medium, High, Urgent)
- Assignee management

### 📞 Audio & Video Calling System
- WebRTC-based 1-to-1 calls
- Audio and video calling support
- Call controls (mute, video toggle, end call)
- Real-time call status display
- STUN server integration for NAT traversal

### 👥 Contacts / Client Management
- Complete contact directory
- Search and filter functionality
- Contact details with tags
- Recent interactions tracking
- Integrated call functionality

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **UI Icons**: Heroicons
- **HTTP Client**: Axios
- **Real-time**: Socket.IO Client
- **WebRTC**: Native Browser APIs
- **State Management**: React Hooks
- **Authentication**: OAuth2 with PKCE

## Project Structure

```
crm-cse327/
├── app/                      # Next.js app directory
│   ├── auth/                 # Authentication pages
│   ├── dashboard/            # Dashboard pages
│   │   ├── issues/          # Issue tracking page
│   │   ├── contacts/        # Contacts page
│   │   └── calls/           # Calls page
│   ├── login/               # Login page
│   └── layout.tsx           # Root layout
├── components/              # React components
│   ├── auth/               # Authentication components
│   ├── calls/              # Call interface components
│   ├── contacts/           # Contact management components
│   ├── dashboard/          # Dashboard components
│   ├── issues/             # Issue tracking components
│   └── ui/                 # Reusable UI components
├── contexts/               # React contexts
│   └── AuthContext.tsx    # Authentication context
├── hooks/                  # Custom React hooks
│   └── useWebRTC.ts       # WebRTC hook
├── lib/                    # Utility libraries
│   ├── api.ts             # API client
│   ├── auth.ts            # Authentication utilities
│   └── websocket.ts       # WebSocket client
└── types/                  # TypeScript type definitions
    └── index.ts           # Main types
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A modern web browser with WebRTC support

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd crm-cse327
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.local.example .env.local
```

4. Update `.env.local` with your OAuth2 provider credentials:
```env
NEXT_PUBLIC_OAUTH_CLIENT_ID=your-client-id
NEXT_PUBLIC_OAUTH_AUTH_ENDPOINT=https://your-oauth-provider.com/authorize
NEXT_PUBLIC_OAUTH_TOKEN_ENDPOINT=https://your-oauth-provider.com/token
NEXT_PUBLIC_OAUTH_REDIRECT_URI=http://localhost:3000/auth/callback
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Demo Mode

The application includes a demo mode for testing without a real OAuth2 provider:
1. Go to the login page
2. Click "Use Demo Mode"
3. Sign in with any credentials

## Features Guide

### Authentication

- **OAuth2 Login**: Click "Sign in with OAuth2" to start the authorization flow
- **Demo Mode**: Use demo mode for testing without OAuth2 setup
- **Auto Redirect**: Unauthenticated users are redirected to login
- **Session Management**: Tokens are automatically refreshed

### Dashboard

- View summary statistics for issues and contacts
- Quick access to recent issues
- Real-time updates via WebSocket (when backend is connected)

### Issue Management

- **Create Issue**: Click "Create Issue" button
- **Edit Issue**: Click the edit icon on any issue
- **Delete Issue**: Click the delete icon (with confirmation)
- **Filter/Sort**: Issues can be filtered by status and priority

### Contact Management

- **Add Contact**: Click "Add Contact" button
- **Search**: Use the search bar to filter contacts
- **Tags**: Organize contacts with custom tags
- **Edit/Delete**: Manage contacts with inline actions

### Audio/Video Calls

- **Start Call**: Choose audio or video call type
- **Controls**: Mute/unmute audio, toggle video
- **End Call**: Terminate active calls
- **Permissions**: Grant camera/microphone permissions when prompted

## API Integration

The application is designed to work with a backend API. Key endpoints:

- `GET /api/issues` - Fetch all issues
- `POST /api/issues` - Create new issue
- `PUT /api/issues/:id` - Update issue
- `DELETE /api/issues/:id` - Delete issue
- `GET /api/contacts` - Fetch all contacts
- `POST /api/contacts` - Create new contact
- `GET /api/users/me` - Get current user

## WebSocket Events

Real-time updates are handled via WebSocket:

- `issue_created` - New issue created
- `issue_updated` - Issue updated
- `issue_deleted` - Issue deleted
- `call_signal` - WebRTC signaling

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Development

### Build for Production

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## Security Considerations

- OAuth2 with PKCE provides secure authentication
- JWT tokens stored in HTTP-only cookies (recommended for production)
- Automatic token refresh prevents session expiration
- Protected routes ensure authenticated access

## Future Enhancements

- [ ] Backend API implementation
- [ ] Database integration
- [ ] Email notifications
- [ ] File attachments for issues
- [ ] Team collaboration features
- [ ] Analytics dashboard
- [ ] Mobile responsive improvements
- [ ] Dark mode support

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.

## Author

**Md Taibur Rahaman** — [GitHub](https://github.com/Taibur-Rahaman)
