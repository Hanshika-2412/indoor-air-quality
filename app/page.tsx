"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Thermometer, Droplets, Wind, Zap, Activity } from "lucide-react";

export default function HomePage() {
  return (
    <div className="relative h-screen flex flex-col items-center justify-center text-center overflow-hidden">
      {/* Enhanced Background Graphics (Fixed: Replaced SVG with simple gradients for parsing safety) */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800 opacity-90"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(59,130,246,0.2)_0%,_transparent_70%)] animate-pulse"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-800/10 to-transparent animate-pulse opacity-30"></div> {/* Subtle animated overlay for graphic feel */}

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mb-8"
      >
        <div className="flex items-center justify-center mb-4">
          <Activity className="text-cyan-400 mr-3 drop-shadow-lg" size={48} /> {/* Bold logo icon */}
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 text-transparent bg-clip-text drop-shadow-2xl">
            IAQ Monitor
          </h1>
        </div>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed font-medium">
          Real-time monitoring of temperature, humidity, CO₂, and PM2.5 levels for healthier indoor environments. Stay informed with live data and insights.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="relative z-10 flex flex-wrap justify-center gap-8 mb-8"
      >
        <div className="flex items-center space-x-3 bg-gray-800/50 p-4 rounded-xl shadow-lg border border-gray-600 hover:bg-gray-700/50 transition-all duration-300">
          <Thermometer className="text-blue-400 drop-shadow-lg" size={32} />
          <span className="text-lg font-semibold text-white">Temperature</span>
        </div>
        <div className="flex items-center space-x-3 bg-gray-800/50 p-4 rounded-xl shadow-lg border border-gray-600 hover:bg-gray-700/50 transition-all duration-300">
          <Droplets className="text-green-400 drop-shadow-lg" size={32} />
          <span className="text-lg font-semibold text-white">Humidity</span>
        </div>
        <div className="flex items-center space-x-3 bg-gray-800/50 p-4 rounded-xl shadow-lg border border-gray-600 hover:bg-gray-700/50 transition-all duration-300">
          <Wind className="text-red-400 drop-shadow-lg" size={32} />
          <span className="text-lg font-semibold text-white">CO₂ & PM2.5</span>
        </div>
        <div className="flex items-center space-x-3 bg-gray-800/50 p-4 rounded-xl shadow-lg border border-gray-600 hover:bg-gray-700/50 transition-all duration-300">
          <Zap className="text-purple-400 drop-shadow-lg" size={32} />
          <span className="text-lg font-semibold text-white">Real-Time Alerts</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8 }}
        className="relative z-10"
      >
        <Link
          href="/dashboard"
          className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-full text-lg font-bold transition-all duration-300 shadow-2xl hover:shadow-blue-500/50 hover:scale-110 border-2 border-blue-500/50"
        >
          Explore Dashboard
          <ArrowRight className="ml-3" size={24} />
        </Link>
      </motion.div>

      {/* Floating Graphics for Feel */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-blue-400 rounded-full animate-bounce opacity-60 shadow-lg"></div>
      <div className="absolute bottom-20 right-10 w-5 h-5 bg-purple-400 rounded-full animate-ping opacity-40 shadow-lg"></div>
      <div className="absolute top-1/2 left-1/4 w-3 h-3 bg-cyan-400 rounded-full animate-pulse opacity-50 shadow-lg"></div>
    </div>
  );
}
