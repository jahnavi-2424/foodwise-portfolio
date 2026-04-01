import { NavLink } from 'react-router-dom';

const links = [
  { to: '/foodwise', label: 'FoodWise' },
  { to: '/foodwise/profile', label: 'Profile' },
  { to: '/foodwise/tracker', label: 'Tracker' },
  { to: '/foodwise/dashboard', label: 'Dashboard' },
];

const FoodWiseNavbar = ({ theme, setTheme }) => {
  return (
    <header className="border-b border-slate-200/80 bg-[var(--surface)]/95 backdrop-blur-lg dark:border-slate-700/80 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 md:px-8">
        <div>
          <NavLink to="/foodwise" className="inline-flex items-center gap-3 text-xl font-semibold text-emerald-600 transition hover:text-emerald-500 dark:text-emerald-300">
            <span className="rounded-2xl bg-emerald-100 px-3 py-2 text-base dark:bg-emerald-500/10">🥗</span>
            FoodWise
          </NavLink>
          <p className="text-sm text-slate-500 dark:text-slate-400">Smart Nutrition Assistant</p>
        </div>

        <nav className="flex flex-wrap items-center gap-3">
          <NavLink
            to="/"
            className="rounded-2xl px-4 py-2 text-sm font-medium text-slate-600 transition hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-300"
          >
            Portfolio
          </NavLink>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-2xl px-4 py-2 text-sm font-medium transition ${
                  isActive ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'text-slate-600 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-300'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-400"
          >
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default FoodWiseNavbar;
