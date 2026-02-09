import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bot,
  HeartPulse,
  Salad,
  User,
  Flame,
  Sparkles,
} from "lucide-react";

const Home = () => {
  return (
    <div className="bg-linear-to-br from-yellow-50 via-white to-yellow-100 text-gray-800 overflow-hidden">
      {/* ---------- HERO SECTION ---------- */}
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=1470&q=80')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

        {/* Glow Orbs */}
        <div className="absolute top-0 left-10 w-96 h-96 bg-yellow-400/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-10 w-80 h-80 bg-yellow-300/30 rounded-full blur-2xl animate-pulse"></div>

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 max-w-5xl px-6 text-white"
        >
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1 }}
            className="text-6xl md:text-7xl font-extrabold mb-6 leading-tight drop-shadow-lg"
          >
            Transform Your{" "}
            <span className="text-yellow-400 drop-shadow-[0_0_10px_#facc15]">
              Body
            </span>{" "}
            & Mind
          </motion.h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 font-medium leading-relaxed">
            Join{" "}
            <span className="text-yellow-400 font-semibold">SmartFit AI</span> —
            your intelligent coach that personalizes your{" "}
            <b>workouts, meals, and progress</b> to help you reach your goals
            faster than ever.
          </p>

          {/* Buttons */}
          <div className="flex justify-center gap-6 flex-wrap">
            <Link to="/fitnessplan">
              <motion.button
                whileHover={{ scale: 1.07 }}
                className="bg-yellow-400 hover:bg-yellow-300 text-black font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-yellow-500/30 flex items-center gap-2 transition-all duration-300"
              >
                Start Now <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>

            <motion.button
              whileHover={{ scale: 1.07 }}
              className="border-2 border-yellow-400 text-yellow-400 font-semibold px-8 py-3 rounded-full hover:bg-yellow-400 hover:text-black transition-all duration-300"
            >
              AI Consult
            </motion.button>
          </div>
        </motion.div>

        {/* Floating Emojis */}
        <motion.div
          className="absolute top-20 left-16 text-yellow-400 text-4xl font-bold opacity-60"
          animate={{ y: [0, 20, 0] }}
          transition={{ repeat: Infinity, duration: 4 }}
        >
          💪
        </motion.div>
        <motion.div
          className="absolute bottom-20 right-16 text-yellow-400 text-4xl font-bold opacity-60"
          animate={{ y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 4 }}
        >
          🏋️
        </motion.div>
      </section>

      {/* ---------- STATS SECTION ---------- */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-24 text-white text-center relative overflow-hidden">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-extrabold mb-12"
        >
          Our Impact in Numbers
        </motion.h2>

        <div className="grid md:grid-cols-4 gap-10 max-w-6xl mx-auto px-6">
          {[
            { value: "50K+", label: "Active Users" },
            { value: "120K+", label: "Workouts Tracked" },
            { value: "85%", label: "Goal Success Rate" },
            { value: "24/7", label: "AI Coach Support" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.08 }}
              className="bg-gray-800/70 backdrop-blur-md py-10 rounded-2xl shadow-lg hover:shadow-yellow-400/30 border border-yellow-400/20 transition"
            >
              <motion.h3
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1, delay: i * 0.2 }}
                className="text-4xl font-extrabold text-yellow-400 mb-2 drop-shadow-[0_0_10px_#facc15]"
              >
                {stat.value}
              </motion.h3>
              <p className="text-gray-300 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ---------- SMART TOOLS SECTION ---------- */}
      <section className="py-24 bg-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-50/30 via-white to-yellow-100/40"></div>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-extrabold text-gray-800 mb-6 relative z-10"
        >
          Smart Fitness Tools
        </motion.h2>
        <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto font-medium relative z-10">
          Everything you need to plan, track, and optimize your workouts —
          powered by next-gen AI.
        </p>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto px-6 relative z-10">
          {[
            {
              icon: <Salad className="text-green-600 w-10 h-10" />,
              title: "AI Meal Planner",
              desc: "Smart nutrition planning tailored to your goals and preferences.",
            },
            {
              icon: <HeartPulse className="text-red-600 w-10 h-10" />,
              title: "Health Monitor",
              desc: "Track heart rate, calories, and body metrics in real-time.",
            },
            {
              icon: <Bot className="text-blue-600 w-10 h-10" />,
              title: "AI Personal Trainer",
              desc: "24/7 adaptive training coach that evolves with your progress.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10, scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-8 rounded-3xl shadow-xl border border-yellow-100 hover:shadow-yellow-400/30 transition-all duration-300"
            >
              <div className="p-6 inline-flex rounded-full bg-yellow-50 shadow-inner mb-6">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold mb-2 text-gray-800">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ---------- CTA SECTION ---------- */}
      <section className="relative bg-gradient-to-r from-yellow-500 to-yellow-400 py-24 text-center text-black overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1571019613914-85f342c1d4b1?auto=format&fit=crop&w=1500&q=80')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-500/90 to-yellow-400/80"></div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 max-w-3xl mx-auto px-6"
        >
          <h2 className="text-5xl font-extrabold mb-4 drop-shadow-md">
            Start Your Fitness Journey <span className="text-white">Today</span>
          </h2>
          <p className="text-gray-800 mb-8 max-w-2xl mx-auto text-lg font-medium">
            Get access to AI-powered fitness coaching, nutrition tracking, and
            daily motivation from SmartFit AI.
          </p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="bg-black text-yellow-400 font-semibold px-10 py-4 rounded-full hover:bg-gray-900 transition shadow-lg hover:shadow-yellow-500/30"
          >
           <Link to="/signup"> Begin Now</Link>
          </motion.button>
        </motion.div>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer className="bg-gray-100 py-10 text-center text-gray-600 text-sm">
        <div className="flex justify-center items-center gap-2 mb-2">
          <User className="w-4 h-4" />
          <span>
            Powered by{" "}
            <span className="text-yellow-600 font-semibold">SmartFit AI</span> —
            Built with ❤️ for every fitness lover.
          </span>
        </div>
        © {new Date().getFullYear()} SmartFit. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;
