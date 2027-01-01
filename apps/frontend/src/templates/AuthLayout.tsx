import type { ReactNode } from 'react';

interface AuthLayoutProps {
  bannerSrc: string;
  bannerAlt: string;
  children: ReactNode;
}

export function AuthLayout({ bannerSrc, bannerAlt, children }: AuthLayoutProps) {
  return (
    <main className="flex min-h-svh items-center justify-center p-4 sm:p-8">
      <div className="grid w-full max-w-[996px] gap-8 rounded-[32px] bg-surface px-6 py-8 sm:px-10 md:grid-cols-[minmax(0,407fr)_minmax(0,346fr)] md:gap-[55px] md:px-[clamp(40px,7vw,78px)] md:py-14">
        <div className="relative min-h-48 overflow-hidden md:min-h-[628px]">
          <img className="absolute inset-0 h-full w-full object-cover object-[center_35%] md:object-center" src={bannerSrc} alt={bannerAlt} />
          <img className="absolute bottom-6 left-1/2 w-32 -translate-x-1/2 md:bottom-8" src="/images/logo.svg" alt="CodeConnect" width="128" height="40" />
        </div>
        <section className="min-w-0">{children}</section>
      </div>
    </main>
  );
}
