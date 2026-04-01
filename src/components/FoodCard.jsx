const FoodCard = ({ food, actionLabel, onAction, extraContent }) => {
  return (
    <div className="card-base p-5 transition hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{food.name}</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{food.category}</p>
        </div>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-200">
          {food.calories} kcal
        </span>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-slate-50 p-3 text-center text-xs font-semibold text-slate-600 dark:bg-slate-900 dark:text-slate-300">
          Protein <span className="block text-sm text-slate-900 dark:text-slate-100">{food.protein}g</span>
        </div>
        <div className="rounded-2xl bg-slate-50 p-3 text-center text-xs font-semibold text-slate-600 dark:bg-slate-900 dark:text-slate-300">
          Carbs <span className="block text-sm text-slate-900 dark:text-slate-100">{food.carbs}g</span>
        </div>
        <div className="rounded-2xl bg-slate-50 p-3 text-center text-xs font-semibold text-slate-600 dark:bg-slate-900 dark:text-slate-300">
          Fat <span className="block text-sm text-slate-900 dark:text-slate-100">{food.fat}g</span>
        </div>
      </div>

      {extraContent}

      {onAction && (
        <button
          type="button"
          onClick={() => onAction(food)}
          className="mt-5 w-full rounded-2xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-400"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default FoodCard;
