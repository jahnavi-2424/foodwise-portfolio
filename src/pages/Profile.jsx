import { useEffect, useMemo, useState } from 'react';
import { loadFromStorage, saveToStorage } from '../utils/storage.js';
import { bmiCategory, calculateBMI } from '../utils/health.js';

const defaultProfile = {
  name: '',
  age: '',
  weight: '',
  height: '',
  goal: 'Maintain',
};

const Profile = ({ showToast }) => {
  const [profile, setProfile] = useState(defaultProfile);

  useEffect(() => {
    const stored = loadFromStorage('foodwise-user', defaultProfile);
    setProfile(stored);
  }, []);

  const bmi = useMemo(() => calculateBMI(Number(profile.weight), Number(profile.height)), [profile.weight, profile.height]);
  const category = useMemo(() => bmiCategory(bmi), [bmi]);

  const handleChange = (field, value) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    saveToStorage('foodwise-user', profile);
    showToast('Profile saved successfully');
  };

  return (
    <section className="space-y-8 py-10">
      <div className="rounded-[2rem] bg-[var(--surface)] p-8 shadow-soft dark:bg-slate-900">
        <div className="mb-6">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Profile</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-slate-100">Personal health profile</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Enter your details and assess your BMI instantly.</p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-6 md:grid-cols-2">
          <label className="space-y-2">
            <span>Name</span>
            <input value={profile.name} onChange={(e) => handleChange('name', e.target.value)} placeholder="Jane Doe" />
          </label>
          <label className="space-y-2">
            <span>Age</span>
            <input value={profile.age} onChange={(e) => handleChange('age', e.target.value)} type="number" placeholder="28" />
          </label>
          <label className="space-y-2">
            <span>Weight (kg)</span>
            <input value={profile.weight} onChange={(e) => handleChange('weight', e.target.value)} type="number" placeholder="68" />
          </label>
          <label className="space-y-2">
            <span>Height (cm)</span>
            <input value={profile.height} onChange={(e) => handleChange('height', e.target.value)} type="number" placeholder="170" />
          </label>
          <label className="space-y-2 md:col-span-2">
            <span>Goal</span>
            <select value={profile.goal} onChange={(e) => handleChange('goal', e.target.value)}>
              <option>Maintain</option>
              <option>Weight Loss</option>
              <option>Muscle Gain</option>
            </select>
          </label>
          <div className="md:col-span-2">
            <button type="submit" className="btn-primary w-full">Save Profile</button>
          </div>
        </form>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card-base p-6">
          <p className="text-sm text-slate-500 dark:text-slate-400">BMI</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900 dark:text-slate-100">{bmi || '--'}</p>
        </div>
        <div className="card-base p-6">
          <p className="text-sm text-slate-500 dark:text-slate-400">Health category</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900 dark:text-slate-100">{category}</p>
        </div>
        <div className="card-base p-6">
          <p className="text-sm text-slate-500 dark:text-slate-400">Current goal</p>
          <p className="mt-4 text-4xl font-semibold text-slate-900 dark:text-slate-100">{profile.goal}</p>
        </div>
      </div>
    </section>
  );
};

export default Profile;
