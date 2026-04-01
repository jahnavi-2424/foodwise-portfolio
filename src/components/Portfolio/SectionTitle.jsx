const SectionTitle = ({ title, subtitle }) => (
  <div className="space-y-2">
    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">{subtitle}</p>
    <h2 className="text-3xl font-semibold text-slate-900 dark:text-slate-100 sm:text-4xl">{title}</h2>
  </div>
);

export default SectionTitle;
