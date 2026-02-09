import React from "react";
import { motion } from "framer-motion";
import { Dumbbell, HeartPulse, Salad, Sparkles, Users, Star, Brain, Link, Link2 } from "lucide-react";

const About = () => {
  return (
    <div className="relative bg-linear-to-br from-yellow-50 via-white to-yellow-100 text-gray-800 overflow-hidden">
      {/* ---------------- FLOATING LIGHTS ---------------- */}
      <motion.div
        animate={{ y: [0, 25, 0], opacity: [0.7, 1, 0.7] }}
        transition={{ repeat: Infinity, duration: 6 }}
        className="absolute top-20 left-16 w-36 h-36 bg-yellow-300/40 blur-3xl rounded-full"
      ></motion.div>
      <motion.div
        animate={{ y: [0, -25, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ repeat: Infinity, duration: 7 }}
        className="absolute bottom-32 right-16 w-40 h-40 bg-yellow-400/30 blur-3xl rounded-full"
      ></motion.div>

      {/* ---------------- HERO SECTION ---------------- */}
      <section className="relative h-[90vh] flex items-center justify-center text-white overflow-hidden">
        <motion.div
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1598971639058-9b6c8e3cbb7b?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center"
        ></motion.div>
        <div className="absolute inset-0 bg-linear-to-b from-black/80 via-yellow-900/30 to-black/80"></div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center px-6 max-w-4xl"
        >
          <h1 className="text-6xl md:text-7xl font-extrabold mb-6 drop-shadow-[0_0_15px_rgba(250,204,21,0.4)]">
            <span className="text-yellow-400">SmartFit AI</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 font-light leading-relaxed">
            The next generation of fitness — where <b>AI meets performance</b>.
            <br /> Smarter plans, real-time coaching, and total body transformation.
          </p>
          <motion.button
            whileHover={{ scale: 1.08 }}
            className="mt-10 bg-yellow-400 text-black px-10 py-4 rounded-full font-semibold hover:bg-yellow-300 transition-all shadow-lg hover:shadow-yellow-400/40"
          >
            Join the Revolution 🚀
          </motion.button>
        </motion.div>
      </section>

      {/* ---------------- STATS SECTION ---------------- */}
      <section className="bg-linear-to-r from-yellow-400 via-yellow-500 to-yellow-600 py-24 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=1600&q=80')] bg-cover opacity-10"></div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-extrabold mb-14"
        >
          Our Global Impact
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto px-6">
          {[
            { value: "15K+", label: "Active Users" },
            { value: "700K+", label: "Workouts Tracked" },
            { value: "2500+", label: "AI Insights Generated" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.1, rotate: 1 }}
              className="bg-white/15 backdrop-blur-xl p-12 rounded-3xl border border-yellow-300/30 shadow-lg hover:shadow-yellow-300/40 transition-all duration-300"
            >
              <h3 className="text-5xl font-extrabold mb-2 drop-shadow-md">{stat.value}</h3>
              <p className="text-lg font-medium opacity-90">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ---------------- FEATURES ---------------- */}
      <section className="py-24 bg-white text-center">
        <h2 className="text-5xl font-bold mb-12 text-gray-800">
          Why Choose <span className="text-yellow-500">SmartFit</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto px-6">
          {[
            {
              icon: <HeartPulse className="text-red-600 w-10 h-10" />,
              title: "AI Health Intelligence",
              desc: "Monitor your body metrics in real-time with smart sensors and AI insights.",
            },
            {
              icon: <Salad className="text-green-600 w-10 h-10" />,
              title: "Adaptive Meal Planning",
              desc: "Your meal plans evolve as your progress does — intelligent, personalized, and delicious.",
            },
            {
              icon: <Brain className="text-blue-600 w-10 h-10" />,
              title: "AI Motivation Engine",
              desc: "Our AI analyzes your habits and keeps you motivated 24/7 with progress feedback.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -6 }}
              transition={{ type: "spring", stiffness: 150 }}
              className="p-10 bg-gradient-to-br from-yellow-50 to-white border border-yellow-100 rounded-3xl shadow-xl hover:shadow-yellow-400/30 transition-all duration-300"
            >
              <div className="bg-yellow-100 inline-flex p-5 rounded-full mb-6 shadow-inner">{item.icon}</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ---------------- TEAM SECTION (3D CARDS) ---------------- */}
      <section className="relative bg-yellow-100 py-24 text-center overflow-hidden">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-extrabold mb-16 text-gray-800"
        >
          Meet Our Team
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto px-6">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              whileHover={{ rotateY: 180 }}
              transition={{ duration: 0.8 }}
              className="relative group w-full h-80 [transform-style:preserve-3d] cursor-pointer"
            >
              {/* Front Side */}
              <div className="absolute inset-0 bg-white rounded-3xl shadow-xl p-8 flex flex-col items-center justify-center [backface-visibility:hidden]">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-500 flex items-center justify-center mb-4">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Team Member {i}</h3>
                <p className="text-gray-500">AI Fitness Expert</p>
              </div>

              {/* Back Side */}
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500 to-yellow-400 text-black rounded-3xl p-8 flex flex-col items-center justify-center rotate-y-180 [backface-visibility:hidden]">
                <Star className="w-10 h-10 mb-2" />
                <p className="font-semibold mb-2">"Passion Fuels Progress!"</p>
                <span className="text-sm opacity-80">SmartFit Team</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ---------------- CTA SECTION ---------------- */}
      <section className="relative text-center py-28 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1571019613914-85f342c1d4b1?auto=format&fit=crop&w=1600&q=80"
          alt="CTA"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/80"></div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-3xl mx-auto px-6"
        >
          <h2 className="text-5xl md:text-6xl font-extrabold mb-6">
            Take Your Fitness to the <span className="text-yellow-400">Next Level</span>
          </h2>
          <p className="text-gray-300 mb-10 text-lg">
            Empower your mind and body with SmartFit AI — crafted for those who never stop improving.
          </p>
          
         <Link to="/signup">
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="bg-yellow-400 text-black font-semibold px-10 py-4 rounded-full hover:bg-yellow-300 transition shadow-lg hover:shadow-yellow-500/30"
          >
            Get Started Now
          </motion.button>
          </Link>
        
        </motion.div>
      </section>
    </div>
  );
};

export default About;
