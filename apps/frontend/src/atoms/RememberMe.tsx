export function RememberMe() {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-[15px] text-muted">
      <input type="checkbox" name="rememberMe" defaultChecked className="peer sr-only" />
      <span aria-hidden="true" className="flex size-6 items-center justify-center rounded-sm border-2 border-field text-transparent peer-checked:text-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-accent">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m5 12 4 4L19 5" /></svg>
      </span>
      Lembrar-me
    </label>
  );
}
