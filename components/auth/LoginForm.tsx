'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { initiateOAuth2Login, setAuthTokens } from '@/lib/auth';

export const LoginForm: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [useDemoMode, setUseDemoMode] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleOAuth2Login = async () => {
    setIsLoading(true);
    try {
      await initiateOAuth2Login();
    } catch (error) {
      console.error('OAuth2 login error:', error);
      setIsLoading(false);
    }
  };

  const handleDemoLogin = () => {
    // Demo mode: set mock tokens
    setIsLoading(true);
    setTimeout(() => {
      const demoTokens = {
        accessToken: 'demo-access-token-' + Date.now(),
        refreshToken: 'demo-refresh-token-' + Date.now(),
        expiresIn: 3600,
      };
      setAuthTokens(demoTokens);
      window.location.href = '/dashboard';
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">CRM System</h1>
          <p className="text-gray-600">Sign in to your account</p>
        </div>

        {!useDemoMode ? (
          <div className="space-y-4">
            <Button
              variant="primary"
              className="w-full"
              onClick={handleOAuth2Login}
              isLoading={isLoading}
            >
              Sign in with OAuth2
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or</span>
              </div>
            </div>

            <Button
              variant="secondary"
              className="w-full"
              onClick={() => setUseDemoMode(true)}
            >
              Use Demo Mode
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <Input
              type="email"
              label="Email"
              placeholder="demo@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              type="password"
              label="Password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button
              variant="primary"
              className="w-full"
              onClick={handleDemoLogin}
              isLoading={isLoading}
            >
              Sign In (Demo)
            </Button>
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => setUseDemoMode(false)}
            >
              Back to OAuth2
            </Button>
          </div>
        )}

        <p className="mt-6 text-center text-sm text-gray-600">
          Secure authentication using OAuth2 with PKCE
        </p>
      </div>
    </div>
  );
};
