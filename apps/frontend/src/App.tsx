import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';

export function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/';

  if (path === '/cadastro') return <RegisterPage />;
  if (path === '/' || path === '/login') return <LoginPage />;

  return (
    <main className="grid min-h-svh place-content-center gap-6 p-6 text-center">
      <h1 className="text-3xl font-semibold">Página não encontrada</h1>
      <a className="text-accent underline" href="/login">Voltar para o login</a>
    </main>
  );
}
