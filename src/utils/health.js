export const calculateBMI = (weight, height) => {
  if (!weight || !height) return 0;
  const meters = height / 100;
  return Number((weight / (meters * meters)).toFixed(1));
};

export const bmiCategory = (bmi) => {
  if (bmi === 0) return 'No data';
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Healthy';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
};

export const getHealthScore = (totals) => {
  const { calories, protein } = totals;
  const calorieScore = Math.max(0, 50 - (calories - 1800) / 30);
  const proteinScore = Math.min(30, protein * 0.6);
  const base = 40;
  const total = Math.round(Math.max(0, Math.min(100, base + calorieScore + proteinScore)));
  return total;
};

export const getRecommendation = (goal, dataset) => {
  if (!goal) return dataset.slice(0, 3);
  const lowerCaseGoal = goal.toLowerCase();
  if (lowerCaseGoal.includes('loss')) {
    return dataset.filter((item) => item.calories <= 220).slice(0, 3);
  }
  if (lowerCaseGoal.includes('gain')) {
    return dataset.filter((item) => item.protein >= 18).slice(0, 3);
  }
  return dataset.filter((item) => item.calories <= 350 && item.protein >= 10).slice(0, 3);
};
