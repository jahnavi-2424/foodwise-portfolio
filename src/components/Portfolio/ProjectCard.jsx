import { useNavigate } from 'react-router-dom';

const ProjectCard = () => {
  const navigate = useNavigate();

  return (
    <div className="rounded-[2rem] bg-white p-8 shadow-soft transition hover:-translate-y-1 hover:shadow-xl dark:bg-slate-900">
      <div className="space-y-4">
        <p className="text-sm font-semibold text-emerald-600">Featured project</p>
        <h3 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">FoodWise – Smart Food & Nutrition Assistant</h3>
        <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
          A React-based nutrition tracking app with dashboard, food logging, and smart recommendations.
        </p>
        <button
          type="button"
          onClick={() => navigate('/foodwise')}
          className="btn-primary mt-4 inline-flex"
        >
          Enter Project
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
