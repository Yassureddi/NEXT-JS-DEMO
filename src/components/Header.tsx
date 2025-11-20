"use client";

type HeaderProps = {
  total: number;
  completed: number;
};

export function Header({ total, completed }: HeaderProps) {
  const remaining = Math.max(total - completed, 0);

  return (
    <header className="space-y-4 rounded-3xl bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-purple-500/10 p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
        Next.js + Tailwind
      </p>
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold text-slate-900">
          Next Demo Todo List
        </h1>
        <p className="text-base text-slate-600">
          Add, update, or check off your tasks. Everything stays on this device
          thanks to localStorage.
        </p>
      </div>
      <dl className="flex flex-wrap gap-6 text-sm text-slate-500">
        <div>
          <dt className="font-medium text-slate-900">Total</dt>
          <dd className="text-2xl font-semibold text-slate-900">{total}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-900">Completed</dt>
          <dd className="text-2xl font-semibold text-green-600">{completed}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-900">Remaining</dt>
          <dd className="text-2xl font-semibold text-amber-600">
            {remaining}
          </dd>
        </div>
      </dl>
    </header>
  );
}

