interface AuthIconProps {
  variant: 'arrow' | 'login' | 'register';
}

const ICON_PATHS = {
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  login: 'M14 4h6v16h-6M3 12h12m-5-5 5 5-5 5',
  register: 'M9 5H5v16h14V5h-4M9 3h6v4H9zM8 11h8M8 15h8',
};

export function AuthIcon({ variant }: AuthIconProps) {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <path d={ICON_PATHS[variant]} />
    </svg>
  );
}
