import { createFileRoute } from '@tanstack/react-router';
import { useAuth } from 'react-oidc-context';

export const Route = createFileRoute('/auth-test')({
  component: AuthTestPage,
});

function AuthTestPage() {
  const auth = useAuth();

  return (
    <main className="space-y-4 p-6">
      <h1 className="text-2xl font-bold">Cognito ログイン確認</h1>

      {auth.isAuthenticated ? (
        <p>ログイン済み: {auth.user?.profile.email ?? auth.user?.profile.sub}</p>
      ) : (
        <button
          type="button"
          className="rounded bg-blue-600 px-4 py-2 text-white"
          onClick={() => void auth.signinRedirect()}
        >
          Cognito でログイン
        </button>
      )}
    </main>
  );
}
