import React, { useState } from "react";
import { motion } from "framer-motion";
import { Dumbbell, HeartPulse, Flame, Salad, Sparkles } from "lucide-react";

const FitnessPlan = () => {
  const [goal, setGoal] = useState(null);

  const plans = {
    muscle: {
      title: "Muscle Gain Plan 💪",
      desc: "A 6-week hypertrophy-based training split with progressive overload and balanced nutrition for muscle growth.",
      workouts: [
        "Day 1: Chest + Triceps",
        "Day 2: Back + Biceps",
        "Day 3: Rest / Cardio",
        "Day 4: Shoulders + Abs",
        "Day 5: Legs + Core",
        "Day 6: Active Stretching",
      ],
      nutrition:
        "High protein (1.6–2g/kg), moderate carbs, healthy fats, and surplus calories.",
    },
    fatloss: {
      title: "Fat Loss Plan 🔥",
      desc: "An effective fat-burning schedule combining HIIT, calorie deficit diet, and endurance workouts.",
      workouts: [
        "Day 1: HIIT + Core",
        "Day 2: Upper Body Strength",
        "Day 3: Cardio + Abs",
        "Day 4: Lower Body",
        "Day 5: Yoga / Mobility",
        "Day 6: Long Walk or Cycling",
      ],
      nutrition:
        "Calorie deficit, lean protein, high fiber, avoid sugar and processed carbs.",
    },
    endurance: {
      title: "Endurance Plan 🏃‍♂️",
      desc: "Boost your stamina and cardiovascular fitness with structured aerobic training.",
      workouts: [
        "Day 1: Long Run",
        "Day 2: Cross Training",
        "Day 3: Strength + Core",
        "Day 4: Tempo Run",
        "Day 5: Rest / Mobility",
        "Day 6: Interval Run",
      ],
      nutrition:
        "Moderate carbs, lean proteins, hydration focus, and balanced micronutrients.",
    },
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-yellow-50 via-white to-yellow-100 text-gray-800 relative overflow-hidden">
      {/* Floating icons */}
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
        className="absolute top-24 left-10 text-yellow-400 opacity-30"
      >
        <Dumbbell size={60} />
      </motion.div>
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
        className="absolute bottom-20 right-16 text-yellow-500 opacity-40"
      >
        <Sparkles size={60} />
      </motion.div>

      {/* Header */}
      <section className="text-center pt-24 pb-12">
        <h1 className="text-5xl font-extrabold mb-4">
          Choose Your <span className="text-yellow-500">Fitness Goal</span>
        </h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Our AI trainer creates a personalized plan based on your selection.
        </p>
      </section>

      {/* Goal selection */}
      <section className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto px-6 pb-20">
        <motion.div
          whileHover={{ scale: 1.05 }}
          onClick={() => setGoal("muscle")}
          className={`p-10 rounded-3xl border-4 cursor-pointer shadow-lg transition-all ${
            goal === "muscle"
              ? "border-yellow-400 bg-yellow-100"
              : "border-transparent bg-white hover:border-yellow-300"
          }`}
        >
          <Dumbbell className="text-blue-600 w-12 h-12 mb-4 mx-auto" />
          <h3 className="text-2xl font-bold mb-2 text-center">Muscle Gain</h3>
          <p className="text-gray-600 text-center">
            Build size and strength with science-based training.
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          onClick={() => setGoal("fatloss")}
          className={`p-10 rounded-3xl border-4 cursor-pointer shadow-lg transition-all ${
            goal === "fatloss"
              ? "border-yellow-400 bg-yellow-100"
              : "border-transparent bg-white hover:border-yellow-300"
          }`}
        >
          <Flame className="text-red-600 w-12 h-12 mb-4 mx-auto" />
          <h3 className="text-2xl font-bold mb-2 text-center">Fat Loss</h3>
          <p className="text-gray-600 text-center">
            Burn calories fast and boost your metabolism.
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          onClick={() => setGoal("endurance")}
          className={`p-10 rounded-3xl border-4 cursor-pointer shadow-lg transition-all ${
            goal === "endurance"
              ? "border-yellow-400 bg-yellow-100"
              : "border-transparent bg-white hover:border-yellow-300"
          }`}
        >
          <HeartPulse className="text-green-600 w-12 h-12 mb-4 mx-auto" />
          <h3 className="text-2xl font-bold mb-2 text-center">Endurance</h3>
          <p className="text-gray-600 text-center">
            Improve stamina and cardiovascular health.
          </p>
        </motion.div>
      </section>

      {/* AI Plan Output */}
      {goal && (
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white max-w-5xl mx-auto rounded-3xl shadow-2xl p-10 mb-20 border border-yellow-200"
        >
          <h2 className="text-4xl font-bold mb-3 text-yellow-500">
            {plans[goal].title}
          </h2>
          <p className="text-gray-700 mb-6">{plans[goal].desc}</p>

          <h3 className="text-2xl font-semibold mb-3">Workout Split:</h3>
          <ul className="list-disc pl-6 text-gray-600 mb-6">
            {plans[goal].workouts.map((w, i) => (
              <li key={i} className="mb-1">
                {w}
              </li>
            ))}
          </ul>

          <h3 className="text-2xl font-semibold mb-2">Nutrition Guide:</h3>
          <p className="text-gray-600 mb-6">{plans[goal].nutrition}</p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            className="mt-4 bg-yellow-400 text-black px-8 py-4 rounded-full font-semibold hover:bg-yellow-300 transition"
          >
            Save Plan
          </motion.button>
        </motion.section>
      )}
    </div>
  );
};

export default FitnessPlan;
