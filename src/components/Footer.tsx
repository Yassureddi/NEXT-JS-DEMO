"use client";

type FooterProps = {
  total: number;
  completed: number;
};

export function Footer({ total, completed }: FooterProps) {
  const remaining = Math.max(total - completed, 0);

  return (
    <footer className="mt-10 rounded-3xl border border-slate-200 bg-white/70 p-6 text-sm text-slate-500">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-base font-medium text-slate-900">
          {completed === total && total > 0
            ? "Everything is done — great work!"
            : "Keep going, you’re almost there."}
        </p>
        <dl className="flex gap-6">
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-400">
              Remaining
            </dt>
            <dd className="text-base font-semibold text-amber-600">
              {remaining}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-400">
              Completed
            </dt>
            <dd className="text-base font-semibold text-green-600">
              {completed}/{total}
            </dd>
          </div>
        </dl>
      </div>
      <p className="mt-4 text-xs text-slate-400">
        Local data only. Refresh or close the tab without losing your todos.
      </p>
    </footer>
  );
}

