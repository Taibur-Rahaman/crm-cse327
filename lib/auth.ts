import Cookies from 'js-cookie';
import { AuthTokens, OAuth2Config } from '@/types';

// Generate PKCE challenge
import { generatePKCEPair, generateRandomState } from './pkceClient';

// OAuth2 Configuration (update with your actual OAuth provider)
export const oauth2Config: OAuth2Config = {
  clientId: process.env.NEXT_PUBLIC_OAUTH_CLIENT_ID || 'demo-client-id',
  authorizationEndpoint: process.env.NEXT_PUBLIC_OAUTH_AUTH_ENDPOINT || 'https://oauth-provider.com/authorize',
  tokenEndpoint: process.env.NEXT_PUBLIC_OAUTH_TOKEN_ENDPOINT || 'https://oauth-provider.com/token',
  redirectUri: process.env.NEXT_PUBLIC_OAUTH_REDIRECT_URI || 'http://localhost:3000/auth/callback',
  scope: 'openid profile email',
};

// Start OAuth2 login flow
export const initiateOAuth2Login = async () => {
  const { code_verifier, code_challenge } = await generatePKCEPair();

  const state = generateRandomState();
  // Store code verifier and state in session storage (client-side)
  sessionStorage.setItem('pkce_code_verifier', code_verifier);
  sessionStorage.setItem('pkce_state', state);
  // Ask server to prepare redirect (server will set pkce cookie fallback when possible)
  const resp = await fetch('/api/auth/authorize', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code_challenge, code_verifier, state }),
  });

  if (!resp.ok) {
    const txt = await resp.text();
    throw new Error('Failed to initiate auth: ' + txt);
  }

  const data = await resp.json();
  if (data?.redirect) {
    // Redirect browser to provider
    window.location.href = data.redirect;
  } else {
    throw new Error('No redirect URL from auth prepare');
  }
};

// Exchange authorization code for tokens
export const exchangeCodeForTokens = async (code: string): Promise<AuthTokens> => {
  const codeVerifier = sessionStorage.getItem('pkce_code_verifier');

  if (!codeVerifier) {
    throw new Error('PKCE code verifier not found');
  }

  // Use the server-side token exchange endpoint to avoid exposing client_secret
  const resp = await fetch('/api/auth/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, code_verifier: codeVerifier, redirect_uri: oauth2Config.redirectUri }),
  });
  if (!resp.ok) {
    const txt = await resp.text();
    throw new Error('Token exchange failed: ' + txt);
  }

  const data = await resp.json();
  
  return {
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
    expiresIn: data.expires_in,
  };
};

// Refresh access token
export const refreshAccessToken = async (refreshToken: string): Promise<AuthTokens> => {
  const response = await fetch(oauth2Config.tokenEndpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: refreshToken,
      client_id: oauth2Config.clientId,
    }),
  });
  
  if (!response.ok) {
    throw new Error('Token refresh failed');
  }
  
  const data = await response.json();
  
  return {
    accessToken: data.access_token,
    refreshToken: data.refresh_token || refreshToken,
    expiresIn: data.expires_in,
  };
};

// Token management
export const setAuthTokens = (tokens: AuthTokens) => {
  Cookies.set('access_token', tokens.accessToken, { expires: tokens.expiresIn / 86400 });
  Cookies.set('refresh_token', tokens.refreshToken, { expires: 30 }); // 30 days
};

export const getAccessToken = (): string | undefined => {
  return Cookies.get('access_token');
};

export const getRefreshToken = (): string | undefined => {
  return Cookies.get('refresh_token');
};

export const clearAuthTokens = () => {
  Cookies.remove('access_token');
  Cookies.remove('refresh_token');
  sessionStorage.removeItem('pkce_code_verifier');
};

export const isAuthenticated = (): boolean => {
  return !!getAccessToken();
};

// Helper to generate random state
// generateRandomState is provided by ./pkceClient; don't redefine here.

// Decode JWT (basic implementation)
export const decodeJWT = (token: string): unknown => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
};
