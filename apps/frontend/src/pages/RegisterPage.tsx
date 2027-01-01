import { AuthIcon } from '../atoms/AuthIcon';
import { FormField } from '../molecules/FormField';
import { AuthForm } from '../organisms/AuthForm';
import { AuthLayout } from '../templates/AuthLayout';

export function RegisterPage() {
  return (
    <AuthLayout bannerSrc="/images/banner-register.png" bannerAlt="Desenvolvedora usando um notebook em uma rede de conexões digitais verdes">
      <AuthForm title="Cadastro" description="Olá! Preencha seus dados." submitLabel="Cadastrar" footer={
        <div className="flex flex-wrap items-center justify-center gap-2 text-lg">
          <p>Já tem conta?</p>
          <a href="/login" className="flex items-center gap-3 text-accent hover:underline">Faça seu login!<AuthIcon variant="login" /></a>
        </div>
      }>
        <FormField id="register-name" name="name" label="Nome" placeholder="Nome completo" autoComplete="name" required />
        <FormField id="register-email" name="email" label="Email" placeholder="Digite seu email" type="email" autoComplete="email" required />
        <FormField id="register-password" name="password" label="Senha" placeholder="******" type="password" autoComplete="new-password" required />
      </AuthForm>
    </AuthLayout>
  );
}
