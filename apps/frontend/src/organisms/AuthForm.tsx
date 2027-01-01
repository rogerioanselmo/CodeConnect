import { useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { AuthIcon } from '../atoms/AuthIcon';
import { RememberMe } from '../atoms/RememberMe';
import { SocialSignIn } from '../molecules/SocialSignIn';

interface AuthFormProps {
  title: string;
  description: string;
  submitLabel: string;
  children: ReactNode;
  footer: ReactNode;
  showPasswordRecovery?: boolean;
}

export function AuthForm({ title, description, submitLabel, children, footer, showPasswordRecovery = false }: AuthFormProps) {
  const [message, SetMessage] = useState('');

  function HandleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    SetMessage('A autenticação ainda não está disponível. Tente novamente em breve.');
  }

  function HandleSocialSignIn(provider: string) {
    SetMessage(`O acesso com ${provider} ainda não está disponível.`);
  }

  function HandlePasswordRecovery() {
    SetMessage('A recuperação de senha ainda não está disponível.');
  }

  return (
    <>
      <h1 className="text-[32px] font-semibold leading-[1.5]">{title}</h1>
      <p className="mt-6 text-[22px] leading-8">{description}</p>
      <form onSubmit={HandleSubmit} className="mt-8">
        <div className="flex flex-col gap-4">{children}</div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <RememberMe />
          {showPasswordRecovery && <button type="button" onClick={HandlePasswordRecovery} className="cursor-pointer text-sm underline underline-offset-2 hover:text-accent">Esqueci a senha</button>}
        </div>
        <button type="submit" className="mt-8 flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-lg font-semibold text-surface transition-colors hover:bg-[#a4ffa9] active:bg-[#65e96d]">
          {submitLabel}<AuthIcon variant="arrow" />
        </button>
      </form>
      <SocialSignIn OnSelect={HandleSocialSignIn} />
      <div className="mt-8">{footer}</div>
      {message && <p role="status" className="mt-5 rounded border border-accent/40 p-3 text-sm leading-6">{message}</p>}
    </>
  );
}
