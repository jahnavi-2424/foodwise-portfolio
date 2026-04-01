import { useEffect, useMemo, useState } from 'react';
import { foodData } from '../data/foodData.js';
import { getHealthScore, getRecommendation } from '../utils/health.js';
import { loadFromStorage, saveToStorage } from '../utils/storage.js';
import FoodCard from '../components/FoodCard.jsx';
import ProgressBar from '../components/ProgressBar.jsx';

const defaultCustomFood = { name: '', calories: '', protein: '', carbs: '', fat: '' };

const Tracker = ({ showToast }) => {
  const [foodLog, setFoodLog] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [customFood, setCustomFood] = useState(defaultCustomFood);
  const [waterCount, setWaterCount] = useState(0);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    setFoodLog(loadFromStorage('foodwise-food-log', []));
    setWaterCount(loadFromStorage('foodwise-water', 0));
    setProfile(loadFromStorage('foodwise-user', null));
  }, []);

  useEffect(() => {
    saveToStorage('foodwise-food-log', foodLog);
  }, [foodLog]);

  useEffect(() => {
    saveToStorage('foodwise-water', waterCount);
  }, [waterCount]);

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

  const filteredFoods = useMemo(
    () =>
      foodData.filter(
        (item) =>
          item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.category.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [searchTerm]
  );

  const recommendedFoods = getRecommendation(profile?.goal, foodData);
  const healthScore = getHealthScore(totals);

  const handleAddFood = (food) => {
    setFoodLog((prev) => [...prev, { ...food, logId: Date.now() }]);
    showToast(`${food.name} added to your log`);
  };

  const handleRemoveFood = (logId) => {
    setFoodLog((prev) => prev.filter((item) => item.logId !== logId));
    showToast('Food entry removed');
  };

  const handleAddCustomFood = (event) => {
    event.preventDefault();
    if (!customFood.name || !customFood.calories) return;
    const entry = {
      logId: Date.now(),
      name: customFood.name,
      calories: Number(customFood.calories),
      protein: Number(customFood.protein),
      carbs: Number(customFood.carbs),
      fat: Number(customFood.fat),
      category: 'Custom',
    };
    setFoodLog((prev) => [...prev, entry]);
    setCustomFood(defaultCustomFood);
    showToast('Custom meal added');
  };

  const handleWaterChange = (delta) => {
    setWaterCount((prev) => Math.max(0, Math.min(12, prev + delta)));
  };

  return (
    <section className="space-y-8 py-10">
      <div className="grid gap-6 xl:grid-cols-[0.9fr_0.8fr]">
        <div className="card-base p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Food Tracker</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-slate-100">Log meals and watch totals update live.</h2>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Total items: {foodLog.length}</p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="space-y-4 rounded-[2rem] bg-slate-50 p-6 dark:bg-slate-950">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Quick totals</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-white p-4 shadow-sm dark:bg-slate-900">
                  <p className="text-sm text-slate-500 dark:text-slate-400">Calories</p>
                  <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-slate-100">{totals.calories}</p>
                </div>
                <div className="rounded-3xl bg-white p-4 shadow-sm dark:bg-slate-900">
                  <p className="text-sm text-slate-500 dark:text-slate-400">Protein</p>
                  <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-slate-100">{totals.protein}g</p>
                </div>
                <div className="rounded-3xl bg-white p-4 shadow-sm dark:bg-slate-900">
                  <p className="text-sm text-slate-500 dark:text-slate-400">Carbs</p>
                  <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-slate-100">{totals.carbs}g</p>
                </div>
                <div className="rounded-3xl bg-white p-4 shadow-sm dark:bg-slate-900">
                  <p className="text-sm text-slate-500 dark:text-slate-400">Fat</p>
                  <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-slate-100">{totals.fat}g</p>
                </div>
              </div>
            </div>

            <div className="space-y-4 rounded-[2rem] bg-slate-50 p-6 dark:bg-slate-950">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Hydration goal</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Track how many glasses you've had today.</p>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleWaterChange(-1)}
                  className="rounded-3xl bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  -
                </button>
                <div className="text-center">
                  <p className="text-4xl font-semibold text-slate-900 dark:text-slate-100">{waterCount}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Glasses</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleWaterChange(1)}
                  className="rounded-3xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-400"
                >
                  +
                </button>
              </div>
              <ProgressBar value={(waterCount / 8) * 100} label="Hydration progress" color="bg-emerald-500" />
            </div>
          </div>
        </div>

        <div className="card-base p-8">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Smart recommendations</h3>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Personalized picks based on your current goal.</p>
          <div className="mt-6 space-y-4">
            {recommendedFoods.map((food) => (
              <FoodCard key={food.id} food={food} actionLabel="Add to log" onAction={handleAddFood} />
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-8 xl:grid-cols-[0.85fr_0.55fr]">
        <div className="card-base p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Food search</p>
              <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">Search meals or add custom foods</h2>
            </div>
            <div className="w-full max-w-sm">
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search food items"
              />
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {filteredFoods.slice(0, 6).map((food) => (
              <FoodCard key={food.id} food={food} actionLabel="Add to log" onAction={handleAddFood} />
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="card-base p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Manual food entry</h3>
            <form onSubmit={handleAddCustomFood} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  value={customFood.name}
                  onChange={(e) => setCustomFood({ ...customFood, name: e.target.value })}
                  placeholder="Food name"
                />
                <input
                  type="number"
                  value={customFood.calories}
                  onChange={(e) => setCustomFood({ ...customFood, calories: e.target.value })}
                  placeholder="Calories"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <input
                  type="number"
                  value={customFood.protein}
                  onChange={(e) => setCustomFood({ ...customFood, protein: e.target.value })}
                  placeholder="Protein"
                />
                <input
                  type="number"
                  value={customFood.carbs}
                  onChange={(e) => setCustomFood({ ...customFood, carbs: e.target.value })}
                  placeholder="Carbs"
                />
                <input
                  type="number"
                  value={customFood.fat}
                  onChange={(e) => setCustomFood({ ...customFood, fat: e.target.value })}
                  placeholder="Fat"
                />
              </div>
              <button type="submit" className="btn-primary w-full">Add custom meal</button>
            </form>
          </div>

          <div className="card-base p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Nutrition health score</h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">A unique score based on your calories and protein intake.</p>
            <div className="mt-4">
              <ProgressBar value={healthScore} label={`Health score`} color="bg-emerald-500" />
            </div>
          </div>
        </div>
      </div>

      <div className="card-base p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Meal log</p>
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">Food entries</h2>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">Delete items to keep your log accurate.</p>
        </div>

        <div className="mt-8 space-y-4">
          {foodLog.length === 0 ? (
            <div className="rounded-3xl bg-slate-50 p-8 text-center text-slate-500 dark:bg-slate-950 dark:text-slate-400">
              Start adding food to see your daily totals and charts.
            </div>
          ) : (
            foodLog.map((item) => (
              <div key={item.logId} className="flex flex-col gap-3 rounded-3xl bg-slate-50 p-5 dark:bg-slate-950 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">{item.name}</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Calories {item.calories} • Protein {item.protein}g • Carbs {item.carbs}g • Fat {item.fat}g</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveFood(item.logId)}
                  className="rounded-2xl bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-400"
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default Tracker;
