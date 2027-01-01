import { AuthIcon } from '../atoms/AuthIcon';
import { FormField } from '../molecules/FormField';
import { AuthForm } from '../organisms/AuthForm';
import { AuthLayout } from '../templates/AuthLayout';

export function LoginPage() {
  return (
    <AuthLayout bannerSrc="/images/banner-login.png" bannerAlt="Desenvolvedora em uma rede de conexões digitais verdes">
      <AuthForm title="Login" description="Boas-vindas! Faça seu login." submitLabel="Login" showPasswordRecovery footer={
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="text-[15px]">Ainda não tem conta?</p>
          <a href="/cadastro" className="flex items-center gap-3 text-lg text-accent hover:underline">Crie seu cadastro!<AuthIcon variant="register" /></a>
        </div>
      }>
        <FormField id="login-identifier" name="identifier" label="Email ou usuário" placeholder="usuario123" autoComplete="username" required />
        <FormField id="login-password" name="password" label="Senha" placeholder="******" type="password" autoComplete="current-password" required />
      </AuthForm>
    </AuthLayout>
  );
}
