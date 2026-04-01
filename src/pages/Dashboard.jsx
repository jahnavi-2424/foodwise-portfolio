import { useEffect, useMemo, useState } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { loadFromStorage } from '../utils/storage.js';
import { getHealthScore } from '../utils/health.js';

const Dashboard = () => {
  const [foodLog, setFoodLog] = useState([]);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    setFoodLog(loadFromStorage('foodwise-food-log', []));
    setProfile(loadFromStorage('foodwise-user', null));
  }, []);

  const totals = useMemo(
    () =>
      foodLog.reduce(
        (acc, item) => ({
          calories: acc.calories + item.calories,
          protein: acc.protein + item.protein,
          carbs: acc.carbs + item.carbs,
          fat: acc.fat + item.fat,
        }),
        { calories: 0, protein: 0, carbs: 0, fat: 0 }
      ),
    [foodLog]
  );

  const macroData = useMemo(
    () => [
      { name: 'Protein', value: totals.protein, fill: '#22c55e' },
      { name: 'Carbs', value: totals.carbs, fill: '#38bdf8' },
      { name: 'Fat', value: totals.fat, fill: '#f59e0b' },
    ],
    [totals]
  );

  const weeklyData = useMemo(() => {
    const base = totals.calories || 1200;
    return [
      { day: 'Mon', calories: Math.max(0, Math.round(base * 0.75)) },
      { day: 'Tue', calories: Math.max(0, Math.round(base * 0.85)) },
      { day: 'Wed', calories: Math.max(0, Math.round(base * 0.9)) },
      { day: 'Thu', calories: Math.max(0, Math.round(base * 0.95)) },
      { day: 'Fri', calories: Math.max(0, totals.calories) },
      { day: 'Sat', calories: Math.max(0, Math.round(base * 0.8)) },
      { day: 'Sun', calories: Math.max(0, Math.round(base * 0.88)) },
    ];
  }, [totals.calories]);

  const healthScore = getHealthScore(totals);

  return (
    <section className="space-y-8 py-10">
      <div className="rounded-[2rem] bg-[var(--surface)] p-8 shadow-soft dark:bg-slate-900">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Dashboard</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-slate-100">Nutrition analytics</h2>
          </div>
          <div className="rounded-3xl bg-slate-50 px-5 py-4 text-sm text-slate-700 dark:bg-slate-950 dark:text-slate-200">
            Profile goal: <span className="font-semibold text-slate-900 dark:text-slate-100">{profile?.goal || 'Not set'}</span>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="card-base p-6">
          <p className="text-sm text-slate-500 dark:text-slate-400">Daily calories</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900 dark:text-slate-100">{totals.calories}</p>
        </div>
        <div className="card-base p-6">
          <p className="text-sm text-slate-500 dark:text-slate-400">Macro balance</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900 dark:text-slate-100">{totals.protein}g / {totals.carbs}g / {totals.fat}g</p>
        </div>
        <div className="card-base p-6">
          <p className="text-sm text-slate-500 dark:text-slate-400">Health score</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900 dark:text-slate-100">{healthScore}%</p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.95fr_0.95fr]">
        <div className="card-base p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Macro breakdown</h3>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-200">Updated live</span>
          </div>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={macroData} dataKey="value" nameKey="name" innerRadius={60} outerRadius={100} paddingAngle={4}>
                  {macroData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}g`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-base p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Weekly calories</h3>
            <span className="text-sm text-slate-500 dark:text-slate-400">Trend view</span>
          </div>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" vertical={false} />
                <XAxis dataKey="day" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip />
                <Legend />
                <Bar dataKey="calories" fill="#22c55e" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card-base p-6">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Key insights</h3>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-950">
            <p className="text-sm text-slate-500 dark:text-slate-400">Protein goal</p>
            <p className="mt-3 text-2xl font-semibold text-slate-900 dark:text-slate-100">{totals.protein}g</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-950">
            <p className="text-sm text-slate-500 dark:text-slate-400">Carbs consumed</p>
            <p className="mt-3 text-2xl font-semibold text-slate-900 dark:text-slate-100">{totals.carbs}g</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-950">
            <p className="text-sm text-slate-500 dark:text-slate-400">Fat intake</p>
            <p className="mt-3 text-2xl font-semibold text-slate-900 dark:text-slate-100">{totals.fat}g</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
