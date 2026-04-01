const ProgressBar = ({ value = 0, label = 'Progress', color = 'bg-emerald-500' }) => {
  const width = Math.min(100, Math.max(0, value));
  return (
    <div className="space-y-3 rounded-3xl bg-slate-200/80 p-4 dark:bg-slate-800/80">
      <div className="flex items-center justify-between text-sm font-semibold text-slate-700 dark:text-slate-300">
        <span>{label}</span>
        <span>{width}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-300 dark:bg-slate-700">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${width}%` }} />
      </div>
    </div>
  );
};

export default ProgressBar;
