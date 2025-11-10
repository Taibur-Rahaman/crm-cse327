# Quick Start Guide - CRM System

## Instant Setup (5 minutes)

### 1. Start the Application
```bash
npm run dev
```

### 2. Open in Browser
Navigate to: `http://localhost:3000`

### 3. Login
- **Demo Mode** (Recommended for testing):
  1. Click "Use Demo Mode"
  2. Enter any email/password
  3. Click "Sign In (Demo)"

- **OAuth2 Mode** (Requires configuration):
  1. Configure `.env.local` with your OAuth2 credentials
  2. Click "Sign in with OAuth2"

## First Look at Features

### Dashboard
✓ See issue statistics
✓ View recent issues
✓ Quick navigation

### Issues
1. Click "Issues" in sidebar
2. Click "Create Issue" button
3. Fill the form:
   - Title: "Test Issue"
   - Description: "Testing the system"
   - Status: Open
   - Priority: Medium
4. Click "Create"
5. Try editing and deleting

### Contacts
1. Click "Contacts" in sidebar
2. Click "Add Contact" button
3. Fill the form:
   - Name: "John Doe"
   - Email: "john@example.com"
   - Phone: "+1-555-0100"
   - Company: "Test Corp"
4. Add tags: "VIP", "Client"
5. Click "Create"
6. Use search to filter

### Calls
1. Click "Calls" in sidebar
2. Click "Audio Call" or "Video Call"
3. **Allow camera/microphone permissions** when prompted
4. Try the controls:
   - Mute/Unmute
   - Enable/Disable Video
   - End Call

## Testing WebRTC
The call system works peer-to-peer. For full testing:
1. Open two browser windows
2. Start a call in one window
3. The connection will simulate as "connected" after 2 seconds
4. Test audio/video controls

## Common Issues & Solutions

### "Cannot access camera/microphone"
**Solution**: Grant browser permissions in settings

### "OAuth2 error"
**Solution**: Use Demo Mode or configure `.env.local` correctly

### "Module not found" errors
**Solution**: Run `npm install` again

### Page not loading
**Solution**: 
1. Check if dev server is running
2. Clear browser cache
3. Restart dev server

## Features Checklist

Try everything:
- [ ] Login with Demo Mode
- [ ] View Dashboard statistics
- [ ] Create a new issue
- [ ] Edit an existing issue
- [ ] Delete an issue
- [ ] Add a new contact
- [ ] Search contacts
- [ ] Add tags to contact
- [ ] Start an audio call
- [ ] Start a video call
- [ ] Toggle audio during call
- [ ] Toggle video during call
- [ ] End a call
- [ ] Navigate between pages
- [ ] Logout

## What's Included

### ✓ OAuth2 Authentication
- Secure login with PKCE
- JWT tokens
- Auto token refresh
- Demo mode for testing

### ✓ Issue Tracking
- Create, edit, delete issues
- Status tracking (Open, In Progress, Resolved, Closed)
- Priority levels (Low, Medium, High, Urgent)
- Real-time updates ready

### ✓ Contact Management
- Full contact directory
- Search and filter
- Custom tags
- Company/position tracking

### ✓ Audio/Video Calls
- WebRTC peer-to-peer
- Audio and video support
- Call controls
- Real-time status

### ✓ Modern UI
- Clean, responsive design
- TailwindCSS styling
- Smooth animations
- Mobile-friendly

## Next Steps

### For Development
1. Review `PROJECT_SUMMARY.md` for detailed info
2. Check `README.md` for full documentation
3. Explore `types/index.ts` for data structures
4. See `lib/api.ts` for API integration

### For Backend Integration
1. Implement the API endpoints (see `mock-backend.js`)
2. Set up WebSocket server
3. Configure OAuth2 provider
4. Update environment variables

### For Production
1. Run `npm run build`
2. Configure production environment
3. Set up SSL/HTTPS
4. Configure OAuth2 redirect URIs
5. Deploy to hosting platform

## File Structure Quick Reference
```
app/              - Pages and routing
components/       - React components
lib/              - Utilities and API
types/            - TypeScript types
contexts/         - React contexts
hooks/            - Custom hooks
```

## Support

Check these files for help:
- `README.md` - Full documentation
- `PROJECT_SUMMARY.md` - Technical details
- `.env.local.example` - Configuration template

## Tips

1. **Use Demo Mode** for quick testing
2. **Grant permissions** for camera/mic
3. **Check console** for errors
4. **Use browser DevTools** for debugging
5. **Read type definitions** in `types/index.ts`

## Quick Commands

```bash
# Start development
npm run dev

# Build for production
npm run build

# Run production build
npm start

# Lint code
npm run lint

# Install dependencies
npm install
```

---

**Ready to go!** 🚀

Start exploring at `http://localhost:3000`
