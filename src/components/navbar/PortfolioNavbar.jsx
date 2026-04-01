import { Link } from 'react-router-dom';

const PortfolioNavbar = () => {
  return (
    <header className="border-b border-slate-200/80 bg-[var(--surface)]/95 backdrop-blur-lg dark:border-slate-700/80 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 md:px-8">
        <div>
          <Link to="/" className="inline-flex items-center gap-3 text-xl font-semibold text-emerald-600 transition hover:text-emerald-500 dark:text-emerald-300">
            <span className="rounded-2xl bg-emerald-100 px-3 py-2 text-base dark:bg-emerald-500/10">👩‍💻</span>
            Yamba Jahnavi
          </Link>
          <p className="text-sm text-slate-500 dark:text-slate-400">Information Security Student</p>
        </div>

        <nav className="flex flex-wrap items-center gap-3">
          <a href="#home" className="rounded-2xl px-4 py-2 text-sm font-medium text-slate-600 transition hover:text-emerald-600 dark:text-emerald-300 dark:hover:text-emerald-300">
            Home
          </a>
          <a href="#about" className="rounded-2xl px-4 py-2 text-sm font-medium text-slate-600 transition hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-300">
            About
          </a>
          <a href="#projects" className="rounded-2xl px-4 py-2 text-sm font-medium text-slate-600 transition hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-300">
            Projects
          </a>
          <a href="#contact" className="rounded-2xl px-4 py-2 text-sm font-medium text-slate-600 transition hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-300">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
};

export default PortfolioNavbar;
