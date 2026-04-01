import { useNavigate } from 'react-router-dom';

const features = [
  { title: 'Personal Nutrition', description: 'Save your profile and get tailored macros and food suggestions.' },
  { title: 'Food Tracking', description: 'Log meals, track calories, protein, carbs, and fat in real time.' },
  { title: 'Smart Recommendations', description: 'Get food suggestions based on your goal and daily intake.' },
  { title: 'Water & Health Score', description: 'Monitor hydration and see your nutrition score at a glance.' },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <section className="overflow-hidden py-10 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <span className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-200">
              Welcome to FoodWise</span>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-slate-900 dark:text-slate-100 sm:text-5xl">
              Smart Food & Nutrition Assistant for a healthier you.
            </h1>
            <p className="max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300">
              FoodWise helps you build a premium daily nutrition routine with tailored profile insights, food tracking, dynamic recommendations, and charts that keep you motivated.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button onClick={() => navigate('/profile')} className="btn-primary">Get Started</button>
              <button onClick={() => navigate('/tracker')} className="btn-ghost">Explore Tracker</button>
            </div>
          </div>

          <div className="card-base relative overflow-hidden px-8 py-10">
            <div className="absolute inset-0 bg-hero-light opacity-70 dark:bg-hero-dark" />
            <div className="relative space-y-6">
              <div className="rounded-3xl bg-white/90 p-6 shadow-soft dark:bg-slate-900/90">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Daily snapshot</h2>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Track progress with beautiful charts and smart macros.</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-slate-50 p-4 text-center dark:bg-slate-950">
                    <p className="text-3xl font-bold text-emerald-600">1.8K</p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Calories</p>
                  </div>
                  <div className="rounded-3xl bg-slate-50 p-4 text-center dark:bg-slate-950">
                    <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">72g</p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Protein</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {features.map((feature) => (
                  <div key={feature.title} className="rounded-3xl bg-white/90 p-5 shadow-soft dark:bg-slate-900/90">
                    <h3 className="font-semibold text-slate-900 dark:text-slate-100">{feature.title}</h3>
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          <div className="card-base p-8">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Designed for your goals</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">Adjust your nutrition, track meals, and stay accountable with a clean, premium interface.</p>
          </div>
          <div className="card-base p-8">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Responsive experience</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">Mobile-ready layouts ensure you can manage food and progress anywhere.</p>
          </div>
          <div className="card-base p-8">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Data persistence</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">User data and food logs save locally so your nutrition journey stays consistent.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
