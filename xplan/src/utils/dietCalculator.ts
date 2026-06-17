export interface DietResult {
  bmi: number;
  bmiLabel: string;
  maintainCalories: number;
  plans: {
    muscle: { calories: number; protein: number; carbs: number; fat: number; description: string };
    fatLoss: { calories: number; protein: number; carbs: number; fat: number; description: string };
    weightLoss: { calories: number; protein: number; carbs: number; fat: number; description: string };
    maintain: { calories: number; protein: number; carbs: number; fat: number; description: string };
  };
}

export function calculateDiet(weightKg: number, heightCm: number): DietResult {
  const heightM = heightCm / 100;
  const bmi = parseFloat((weightKg / (heightM * heightM)).toFixed(1));

  let bmiLabel = '';
  if (bmi < 18.5) bmiLabel = '偏瘦';
  else if (bmi < 24) bmiLabel = '正常';
  else if (bmi < 28) bmiLabel = '偏胖';
  else bmiLabel = '肥胖';

  const maintainCalories = Math.round((weightKg * 24 * 1.2 + 200) / 50) * 50;

  return {
    bmi,
    bmiLabel,
    maintainCalories,
    plans: {
      muscle: {
        calories: maintainCalories + 400,
        protein: Math.round(weightKg * 2.0),
        carbs: Math.round((maintainCalories + 400) * 0.50 / 4),
        fat: Math.round((maintainCalories + 400) * 0.25 / 9),
        description: '每日热量盈余约400大卡，蛋白质按每公斤体重2.0克计算。建议分5-6餐进食，训练后30分钟内补充碳水+蛋白质。',
      },
      fatLoss: {
        calories: maintainCalories - 400,
        protein: Math.round(weightKg * 2.2),
        carbs: Math.round((maintainCalories - 400) * 0.35 / 4),
        fat: Math.round((maintainCalories - 400) * 0.30 / 9),
        description: '每日热量缺口约400大卡，保持高蛋白防止肌肉流失。碳水集中在训练前后摄入。',
      },
      weightLoss: {
        calories: maintainCalories - 600,
        protein: Math.round(weightKg * 1.8),
        carbs: Math.round((maintainCalories - 600) * 0.30 / 4),
        fat: Math.round((maintainCalories - 600) * 0.30 / 9),
        description: '较大热量缺口，优先保证蛋白质摄入。建议配合有氧运动，每天至少30分钟。',
      },
      maintain: {
        calories: maintainCalories,
        protein: Math.round(weightKg * 1.5),
        carbs: Math.round(maintainCalories * 0.45 / 4),
        fat: Math.round(maintainCalories * 0.25 / 9),
        description: '维持当前体重和体态。均衡三大营养素，保持规律训练即可。',
      },
    },
  };
}
