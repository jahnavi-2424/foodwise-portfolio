import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <section className="flex min-h-[70vh] items-center justify-center">
      <div className="w-full max-w-2xl rounded-[2rem] bg-[var(--surface)] p-12 text-center shadow-soft dark:bg-slate-900">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">404 error</p>
        <h1 className="mt-6 text-5xl font-semibold text-slate-900 dark:text-slate-100">Page not found</h1>
        <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-400">Looks like you took a wrong turn. Return to the dashboard or explore the app.</p>
        <Link to="/" className="btn-primary mt-8 inline-flex">Back to Home</Link>
      </div>
    </section>
  );
};

export default NotFound;
