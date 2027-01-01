interface SocialSignInProps {
  OnSelect: (provider: string) => void;
}

const PROVIDERS = [
  { name: 'Github', image: '/images/github.png' },
  { name: 'Gmail', image: '/images/gmail.png' },
];

export function SocialSignIn({ OnSelect }: SocialSignInProps) {
  return (
    <div className="mt-8">
      <div className="flex items-center gap-4 text-center text-sm before:h-px before:flex-1 before:bg-field after:h-px after:flex-1 after:bg-field">
        <span>ou entre com outras contas</span>
      </div>
      <div className="mt-2 flex justify-center gap-6">
        {PROVIDERS.map((provider) => (
          <button key={provider.name} type="button" onClick={() => OnSelect(provider.name)} className="flex cursor-pointer flex-col items-center gap-1 rounded text-[13px] hover:text-accent" aria-label={`Entrar com ${provider.name}`}>
            <img src={provider.image} alt="" width="32" height="32" className="size-8 object-contain" />
            {provider.name}
          </button>
        ))}
      </div>
    </div>
  );
}
