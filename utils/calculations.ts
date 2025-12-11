import { UserProfile, Gender, Goal, Frequency, CalculatedStats } from '../types';

export const calculateStats = (profile: UserProfile): CalculatedStats => {
  const age = Number(profile.age);
  const weight = Number(profile.weight);
  const height = Number(profile.height);
  const gender = profile.gender;
  const frequency = Number(profile.frequency);
  const goal = profile.goal;

  // 1. BMI Calculation
  const heightInMeters = height / 100;
  const bmiValue = weight / (heightInMeters * heightInMeters);
  const bmi = bmiValue.toFixed(1);
  
  let bmiCategory = 'Normal';
  if (bmiValue < 18.5) bmiCategory = 'Underweight';
  else if (bmiValue < 25) bmiCategory = 'Normal Weight';
  else if (bmiValue < 30) bmiCategory = 'Overweight';
  else if (bmiValue < 35) bmiCategory = 'Obesity Class I';
  else bmiCategory = 'Obesity Class II+';

  // 2. Max Heart Rate (Tanaka formula is more precise, but standard 220-age is requested/common)
  // Tanaka: 208 - (0.7 * age)
  // Standard: 220 - age
  const maxHeartRate = 220 - age;

  // 3. Ideal Body Weight (Devine Formula)
  // Men: 50kg + 2.3kg per inch over 5ft
  // Women: 45.5kg + 2.3kg per inch over 5ft
  // 5ft = 60 inches = 152.4 cm
  const heightInInches = height / 2.54;
  let idealWeightVal = 0;
  
  if (heightInInches > 60) {
    const inchesOver60 = heightInInches - 60;
    if (gender === Gender.Male) {
      idealWeightVal = 50 + (2.3 * inchesOver60);
    } else {
      idealWeightVal = 45.5 + (2.3 * inchesOver60);
    }
  } else {
    // Fallback for short stature
    idealWeightVal = 22 * (heightInMeters * heightInMeters); // BMI 22 assumption
  }
  const idealWeight = `${Math.round(idealWeightVal)} - ${Math.round(idealWeightVal * 1.1)} kg`;

  // 4. BMR Calculation (Mifflin-St Jeor Equation)
  let bmr: number;
  if (gender === Gender.Male) {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  // 5. TDEE Calculation
  let activityMultiplier = 1.2;
  if (frequency === 3) activityMultiplier = 1.375; 
  else if (frequency === 4) activityMultiplier = 1.45; 
  else if (frequency === 5) activityMultiplier = 1.55; 
  else if (frequency === 6) activityMultiplier = 1.65; 

  let tdee = bmr * activityMultiplier;
  let targetCalories = tdee;
  let protein = weight * 2; 

  // 6. Goal Adjustments
  if (goal === Goal.FatLoss) {
    targetCalories = tdee - 500;
    protein = weight * 2.2; 
  } else if (goal === Goal.MuscleGain) {
    targetCalories = tdee + 300;
    protein = weight * 2.0;
  } else if (goal === Goal.Strength) {
    targetCalories = tdee + 250;
    protein = weight * 2.0;
  } else if (goal === Goal.Endurance) {
    targetCalories = tdee + 100; 
    protein = weight * 1.8; 
  }

  // 7. Split Naming Logic
  let splitName = "Custom Split";
  if (frequency === 3) splitName = "Full Body Reconstruction";
  else if (frequency === 4) splitName = "Upper / Lower Hypertrophy";
  else if (frequency === 5) splitName = "PPL (Push/Pull/Legs)";
  else if (frequency === 6) splitName = "Arnold Split (Antagonist)";

  return {
    calories: Math.round(targetCalories),
    protein: Math.round(protein),
    splitName,
    bmi,
    bmiCategory,
    idealWeight,
    maxHeartRate
  };
};