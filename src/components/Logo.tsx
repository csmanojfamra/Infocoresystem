export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
        <rect width="32" height="32" rx="8" className="fill-brand-600" />
        <path d="M9 22V10M16 22V14M23 22V8" stroke="white" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span className={`text-[15px] font-bold leading-tight tracking-tight ${light ? "text-white" : "text-slate-900"}`}>
        Infotech<span className={light ? "text-brand-400" : "text-brand-600"}>Core</span>
        <span className={`block text-[10px] font-medium uppercase tracking-[0.18em] ${light ? "text-slate-400" : "text-slate-500"}`}>
          System
        </span>
      </span>
    </span>
  );
}
