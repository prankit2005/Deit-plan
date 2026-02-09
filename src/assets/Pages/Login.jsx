import React from "react";
import { motion } from "framer-motion";
import { Mail, Lock, ArrowRight } from "lucide-react";

const Login = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center"
      >
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Welcome Back 👋
        </h2>
        <p className="text-gray-500 mb-6">Login to your account</p>

        <form className="flex flex-col gap-5">
          {/* Email Field */}
          <div>
            <label className="text-gray-700 text-sm font-semibold block text-left mb-1">
              Email
            </label>
            <div className="flex items-center border border-gray-300 rounded-full px-3 py-2 focus-within:ring-2 focus-within:ring-yellow-400">
              <Mail size={18} className="text-gray-400 mr-2" />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full outline-none bg-transparent text-gray-700"
                required
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="text-gray-700 text-sm font-semibold block text-left mb-1">
              Password
            </label>
            <div className="flex items-center border border-gray-300 rounded-full px-3 py-2 focus-within:ring-2 focus-within:ring-yellow-400">
              <Lock size={18} className="text-gray-400 mr-2" />
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full outline-none bg-transparent text-gray-700"
                required
              />
            </div>
          </div>

          {/* Login Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="mt-4 bg-yellow-400 hover:bg-yellow-500 transition text-white font-semibold py-2 rounded-full flex items-center justify-center gap-2"
          >
            Login <ArrowRight size={18} />
          </motion.button>
        </form>

        {/* Extra Links */}
        <p className="text-gray-500 text-sm mt-6">
          Don’t have an account?{" "}
          <a
            href="#"
            className="text-yellow-500 hover:underline font-semibold"
          >
            Sign up
          </a>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
