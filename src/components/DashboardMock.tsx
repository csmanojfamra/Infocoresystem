// Pure HTML/CSS product preview used in the hero — no images, so it is crisp and fast on every screen.
const bars = [38, 52, 45, 61, 58, 72, 68, 84, 79, 92, 88, 100];

export function DashboardMock() {
  return (
    <div
      className="relative rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl shadow-brand-900/10 sm:p-4"
      role="img"
      aria-label="Infotech Core System dashboard showing deposits, loans, members and collection trends"
    >
      <div className="flex items-center gap-1.5 border-b border-slate-100 pb-3">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
        <span className="ml-3 truncate rounded-md bg-slate-100 px-2 py-0.5 text-[10px] text-slate-500">
          app.infotechcoresystem.com/dashboard
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 pt-3 sm:grid-cols-4 sm:gap-3 lg:grid-cols-2 xl:grid-cols-4">
        {[
          { k: "Total deposits", v: "₹48.6 Cr", d: "+12.4%" },
          { k: "Loans outstanding", v: "₹31.2 Cr", d: "+8.1%" },
          { k: "Active members", v: "18,420", d: "+640" },
          { k: "Today's collection", v: "₹9.84 L", d: "126 agents" },
        ].map((s) => (
          <div key={s.k} className="rounded-xl border border-slate-100 bg-slate-50/60 p-2.5 sm:p-3">
            <p className="text-[10px] font-medium text-slate-500 sm:text-[11px]">{s.k}</p>
            <p className="mt-1 text-sm font-bold text-slate-900 sm:text-base">{s.v}</p>
            <p className="text-[10px] font-medium text-accent-600">{s.d}</p>
          </div>
        ))}
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-5 lg:grid-cols-1 xl:grid-cols-5">
        <div className="rounded-xl border border-slate-100 p-3 sm:col-span-3 lg:col-span-1 xl:col-span-3">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold text-slate-700">Deposit growth (12 months)</p>
            <span className="rounded bg-brand-50 px-1.5 py-0.5 text-[10px] font-medium text-brand-700">All branches</span>
          </div>
          <div className="mt-3 flex h-24 items-end gap-1 sm:h-28">
            {bars.map((h, i) => (
              <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-brand-600 to-brand-400" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-slate-100 p-3 sm:col-span-2 lg:col-span-1 xl:col-span-2">
          <p className="text-[11px] font-semibold text-slate-700">Portfolio mix</p>
          <ul className="mt-3 space-y-2">
            {[
              { k: "Gold loan", w: "w-[72%]", c: "bg-amber-400" },
              { k: "Personal", w: "w-[54%]", c: "bg-brand-500" },
              { k: "Business", w: "w-[41%]", c: "bg-accent-500" },
              { k: "Against FD", w: "w-[23%]", c: "bg-slate-400" },
            ].map((r) => (
              <li key={r.k}>
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>{r.k}</span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-slate-100">
                  <div className={`h-1.5 rounded-full ${r.c} ${r.w}`} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Floating agent-app card */}
      <div className="absolute -bottom-8 -left-4 hidden w-48 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl sm:block lg:-left-10">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Agent app · synced</p>
        <p className="mt-1 text-sm font-bold text-slate-900">₹1,500 collected</p>
        <p className="text-[11px] text-slate-500">Daily deposit · A/c 20418</p>
        <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-accent-50 px-2 py-0.5 text-[10px] font-medium text-accent-700">
          ✓ SMS receipt sent
        </p>
      </div>
    </div>
  );
}
