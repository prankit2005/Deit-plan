import React, { useState } from "react";
import { Dumbbell, Sparkles, Crown } from "lucide-react";
import { motion } from "framer-motion";

const Plans = () => {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: "Basic Plan",
      monthly: 499,
      yearly: 3999,
      features: [
        "Personalized Diet Plan",
        "Basic Workout Routine",
        "BMI & Calories Tracker",
      ],
      icon: <Dumbbell className="w-10 h-10 text-yellow-500" />,
      color: "from-yellow-100 to-white",
    },
    {
      name: "Pro Plan",
      monthly: 999,
      yearly: 7999,
      features: [
        "Everything in Basic",
        "AI Chat Assistant Access",
        "Weekly Progress Reports",
        "Priority Support",
      ],
      icon: <Sparkles className="w-10 h-10 text-blue-500" />,
      color: "from-blue-100 to-white",
    },
    {
      name: "Elite Plan",
      monthly: 1999,
      yearly: 15999,
      features: [
        "Everything in Pro",
        "1-on-1 Trainer Guidance",
        "Custom Nutrition Plans",
        "Exclusive Challenges",
      ],
      icon: <Crown className="w-10 h-10 text-purple-500" />,
      color: "from-purple-100 to-white",
    },
  ];

  return (
    <div className="bg-yellow-50 min-h-screen py-24 px-6 text-gray-800">
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-5xl font-bold text-gray-700 mb-4">
          Choose Your Fitness Plan
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Whether you're starting your journey or going pro, we have a plan that fits your lifestyle.
        </p>

        {/* Toggle Switch */}
        <div className="flex justify-center items-center mt-8 gap-3">
          <span className={`${!isYearly ? "text-yellow-600 font-semibold" : "text-gray-500"}`}>
            Monthly
          </span>
          <div
            onClick={() => setIsYearly(!isYearly)}
            className={`w-14 h-7 flex items-center rounded-full p-1 cursor-pointer transition-all duration-300 ${
              isYearly ? "bg-yellow-500" : "bg-gray-300"
            }`}
          >
            <motion.div
              layout
              className="w-5 h-5 bg-white rounded-full shadow-md"
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              style={{ marginLeft: isYearly ? "auto" : 0 }}
            />
          </div>
          <span className={`${isYearly ? "text-yellow-600 font-semibold" : "text-gray-500"}`}>
            Yearly
          </span>

          {isYearly && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="ml-2 bg-yellow-300 text-yellow-900 px-3 py-1 rounded-full text-sm font-semibold shadow-sm"
            >
              Save 20%
            </motion.span>
          )}
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {plans.map((plan, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
            className={`bg-gradient-to-br ${plan.color} rounded-2xl shadow-lg p-8 text-center hover:scale-105 transition-all duration-300`}
          >
            <div className="flex justify-center mb-4">{plan.icon}</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">{plan.name}</h3>

            <p className="text-xl font-semibold text-yellow-600 mb-6">
              {isYearly
                ? `₹${plan.yearly.toLocaleString()} / year`
                : `₹${plan.monthly.toLocaleString()} / month`}
            </p>

            <ul className="space-y-3 text-gray-700 mb-6">
              {plan.features.map((f, idx) => (
                <li key={idx}>✅ {f}</li>
              ))}
            </ul>
            <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-6 py-2 rounded-lg shadow-md transition-all duration-300">
              Get Started
            </button>
          </motion.div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="text-center mt-24 bg-gray-900 text-white py-16 rounded-2xl mx-auto max-w-5xl">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Transform Your Body?
        </h2>
        <p className="text-gray-300 mb-8">
          Join SmartFit AI today and take the first step toward your healthiest self.
        </p>
        <button className="bg-yellow-400 text-black font-semibold px-8 py-3 rounded-full hover:bg-yellow-300 transition">
          Start Free Trial
        </button>
      </div>
    </div>
  );
};

export default Plans;
