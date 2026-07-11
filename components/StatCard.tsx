export function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="grid grid-cols-[4.5rem_1fr] items-start gap-3 py-3 text-left sm:grid-cols-[5rem_1fr] lg:grid-cols-[4.5rem_1fr]">
      <p className="text-lg font-black leading-6 text-slate-950 dark:text-white sm:text-xl lg:text-lg">{value}</p>
      <p className="text-pretty text-[0.78rem] font-medium leading-5 text-slate-600 dark:text-slate-300 sm:text-sm lg:text-[0.82rem]">{label}</p>
    </div>
  );
}
