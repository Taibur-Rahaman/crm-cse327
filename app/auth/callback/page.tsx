"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { exchangeCodeForTokens, setAuthTokens } from '@/lib/auth';

export default function OAuthCallbackPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const url = new URL(window.location.href);
    const code = url.searchParams.get('code');
    const state = url.searchParams.get('state');

    if (!code) {
      // schedule state update to avoid synchronous setState inside effect
      setTimeout(() => setError('Authorization code missing'), 0);
      return;
    }

    (async () => {
      try {
        const tokens = await exchangeCodeForTokens(code);
        setAuthTokens(tokens);
        // clear PKCE items
        sessionStorage.removeItem('pkce_code_verifier');
        sessionStorage.removeItem('pkce_state');
        router.replace('/dashboard');
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        setError(message);
      }
    })();
  }, [router]);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="p-6 bg-white rounded shadow">
          <h2 className="text-lg font-bold">Login failed</h2>
          <p className="mt-2 text-sm text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );
}

