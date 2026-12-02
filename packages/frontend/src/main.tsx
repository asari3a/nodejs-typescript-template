import { createRouter, RouterProvider } from '@tanstack/react-router';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AuthProvider, useAuth } from 'react-oidc-context';

import { routeTree } from './routeTree.gen';

import './App.css';

const authority = import.meta.env.VITE_COGNITO_ISSUER;
const clientId = import.meta.env.VITE_COGNITO_CLIENT_ID;

if (!authority || !clientId) {
  throw new Error('Cognito の issuer URL と App Client ID を設定してください');
}

const router = createRouter({ routeTree });

function AppRouter() {
  const auth = useAuth();

  if (auth.isLoading) {
    return <p>認証状態を確認しています…</p>;
  }

  if (auth.error) {
    return <p role="alert">ログインに失敗しました: {auth.error.message}</p>;
  }

  return <RouterProvider router={router} />;
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('rootが見つかりません');
}

const root = createRoot(rootElement);
root.render(
  <StrictMode>
    <AuthProvider
      authority={authority}
      client_id={clientId}
      redirect_uri={`${window.location.origin}/callback`}
      response_type="code"
      scope="openid email profile"
      onSigninCallback={() => window.location.replace('/auth-test')}
    >
      <AppRouter />
    </AuthProvider>
  </StrictMode>,
);
