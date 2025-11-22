"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Thermometer, Droplets, Wind, RefreshCw, AlertTriangle, CheckCircle, TrendingUp, TrendingDown, Activity } from "lucide-react";

interface SensorData {
  temperature: number;
  humidity: number;
  co2: number;
  pm25: number;
  status: "Good" | "Moderate" | "Poor";
}

interface HistoricalData {
  time: string;
  temperature: number;
  humidity: number;
  co2: number;
  pm25: number;
}

export default function DashboardPage() {
  const [data, setData] = useState<SensorData | null>(null);
  const [history, setHistory] = useState<HistoricalData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/sensor");
      if (!res.ok) throw new Error("Failed to fetch data");
      const json: SensorData = await res.json();
      setData(json);
      const newEntry: HistoricalData = {
        time: new Date().toLocaleTimeString(),
        temperature: json.temperature,
        humidity: json.humidity,
        co2: json.co2,
        pm25: json.pm25,
      };
      setHistory((prev) => [...prev.slice(-9), newEntry]);
      setError(null);
    } catch (err) {
      console.error("API ERROR →", err);
      setError("Unable to load sensor data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Good": return "text-green-400";
      case "Moderate": return "text-yellow-400";
      case "Poor": return "text-red-400";
      default: return "text-gray-400";
    }
  };

  const getProgressColor = (value: number, max: number) => {
    const percentage = (value / max) * 100;
    if (percentage < 50) return "bg-green-500";
    if (percentage < 80) return "bg-yellow-500";
    return "bg-red-500";
  };

  const getTrend = (current: number, previous: number) => {
    if (current > previous) return { icon: TrendingUp, color: "text-red-400", text: "Increasing" };
    if (current < previous) return { icon: TrendingDown, color: "text-green-400", text: "Decreasing" };
    return { icon: TrendingUp, color: "text-gray-400", text: "Stable" };
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-7xl mx-auto"
    >
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text drop-shadow-2xl flex items-center">
          <Activity className="mr-3 text-cyan-400 drop-shadow-lg" size={40} /> {/* Bold icon for logo feel */}
          Dashboard
        </h1>
        <button
          onClick={fetchData}
          className="flex items-center px-4 py-2 bg-gradient-to-r from-gray-700 to-gray-600 hover:from-gray-600 hover:to-gray-500 rounded-lg transition-all duration-300 shadow-2xl hover:shadow-xl border border-gray-500"
          disabled={loading}
          aria-label="Refresh data"
        >
          <RefreshCw className={`mr-2 ${loading ? "animate-spin" : ""}`} size={18} />
          Refresh
        </button>
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-900 border border-red-700 text-red-200 p-4 rounded-lg mb-6 flex items-center shadow-2xl"
        >
          <AlertTriangle className="mr-2 drop-shadow-lg" size={20} />
          {error}
        </motion.div>
      )}

      {loading && !data ? (
        <div className="text-center text-gray-400">
          <RefreshCw className="animate-spin mx-auto mb-4 drop-shadow-lg" size={48} />
          Loading sensor data...
        </div>
      ) : data ? (
        <>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-r from-gray-800 to-gray-700 p-6 rounded-xl shadow-2xl mb-8 flex items-center justify-between border border-gray-600"
          >
            <div className="flex items-center space-x-4">
              {data.status === "Good" ? (
                <CheckCircle className="text-green-400 drop-shadow-2xl" size={40} />
              ) : (
                <AlertTriangle className="text-yellow-400 drop-shadow-2xl" size={40} />
              )}
              <div>
                <h2 className="text-2xl font-bold">Air Quality Status</h2>
                <p className={`text-lg ${getStatusColor(data.status)} font-semibold`}>{data.status}</p>
              </div>
            </div>
            <p className="text-sm text-gray-400">Last updated: {new Date().toLocaleTimeString()}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-blue-900/60 to-blue-800/60 p-6 rounded-xl shadow-2xl hover:shadow-blue-500/40 transition-all duration-300 border-2 border-blue-700/50 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/20 rounded-full blur-xl"></div> {/* Graphic flair */}
              <div className="flex items-center mb-4 relative z-10">
                <Thermometer className="text-blue-400 mr-3 drop-shadow-2xl" size={32} />
                <h3 className="text-xl font-bold">Temperature</h3>
              </div>
              <p className="text-3xl font-extrabold mb-2 relative z-10">{data.temperature} °C</p>
              <div className="w-full bg-gray-700 rounded-full h-4 shadow-inner relative z-10">
                <div
                  className={`h-4 rounded-full ${getProgressColor(data.temperature, 40)} shadow-2xl`}
                  style={{ width: `${(data.temperature / 40) * 100}%` }}
                ></div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-br from-green-900/60 to-green-800/60 p-6 rounded-xl shadow-2xl hover:shadow-green-500/40 transition-all duration-300 border-2 border-green-700/50 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-green-500/20 rounded-full blur-xl"></div>
              <div className="flex items-center mb-4 relative z-10">
                <Droplets className="text-green-400 mr-3 drop-shadow-2xl" size={32} />
                <h3 className="text-xl font-bold">Humidity</h3>
              </div>
              <p className="text-3xl font-extrabold mb-2 relative z-10">{data.humidity} %</p>
              <div className="w-full bg-gray-700 rounded-full h-4 shadow-inner relative z-10">
                <div
                  className={`h-4 rounded-full ${getProgressColor(data.humidity, 100)} shadow-2xl`}
                  style={{ width: `${data.humidity}%` }}
                ></div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-br from-red-900/60 to-red-800/60 p-6 rounded-xl shadow-2xl hover:shadow-red-500/40 transition-all duration-300 border-2 border-red-700/50 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-red-500/20 rounded-full blur-xl"></div>
              <div className="flex items-center mb-4 relative z-10">
                <Wind className="text-red-400 mr-3 drop-shadow-2xl" size={32} />
                <h3 className="text-xl font-bold">CO₂ Levels</h3>
              </div>
              <p className="text-3xl font-extrabold mb-2 relative z-10">{data.co2} ppm</p>
              <div className="w-full bg-gray-700 rounded-full h-4 shadow-inner relative z-10">
                <div
                  className={`h-4 rounded-full ${getProgressColor(data.co2, 1000)} shadow-2xl`}
                  style={{ width: `${(data.co2 / 1000) * 100}%` }}
                ></div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="bg-gradient-to-br from-purple-900/60 to-purple-800/60 p-6 rounded-xl shadow-2xl hover:shadow-purple-500/40 transition-all duration-300 border-2 border-purple-700/50 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-purple-500/20 rounded-full blur-xl"></div>
              <div className="flex items-center mb-4 relative z-10">
                <TrendingUp className="text-purple-400 mr-3 drop-shadow-2xl" size={32} />
                <h3 className="text-xl font-bold">PM2.5</h3>
              </div>
              <p className="text-3xl font-extrabold mb-2 relative z-10">{data.pm25} µg/m³</p>
              <div className="w-full bg-gray-700 rounded-full h-4 shadow-inner relative z-10">
                <div
                  className={`h-4 rounded-full ${getProgressColor(data.pm25, 50)} shadow-2xl`}
                  style={{ width: `${(data.pm25 / 50) * 100}%` }}
                ></div>
              </div>
            </motion.div>
          </div>

          {/* Trend Summary (Alternative to Chart) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-gradient-to-br from-gray-800 to-gray-700 p-6 rounded-xl shadow-2xl border border-gray-600"
          >
            <h3 className="text-2xl font-semibold mb-4 flex items-center">
              <TrendingUp className="mr-2 text-cyan-400" size={24} />
              Recent Trends (Compared to Previous Reading)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {history.length > 1 && (
                <>
                  <div className="flex items-center space-x-2">
                    {(() => {
                      const trend = getTrend(data.temperature, history[history.length - 2].temperature);
                      const Icon = trend.icon;
                      return (
                        <>
                          <Icon className={`${trend.color} drop-shadow-lg`} size={20} />
                          <span className="text-sm">Temperature: {trend.text}</span>
                        </>
                      );
                    })()}
                  </div>
                  <div className="flex items-center space-x-2">
                    {(() => {
                      const trend = getTrend(data.humidity, history[history.length - 2].humidity);
                      const Icon = trend.icon;
                      return (
                        <>
                          <Icon className={`${trend.color} drop-shadow-lg`} size={20} />
                          <span className="text-sm">Humidity: {trend.text}</span>
                        </>
                      );
                    })()}
                  </div>
                  <div className="flex items-center space-x-2">
                    {(() => {
                      const trend = getTrend(data.co2, history[history.length - 2].co2);
                      const Icon = trend.icon;
                      return (
                        <>
                          <Icon className={`${trend.color} drop-shadow-lg`} size={20} />
                          <span className="text-sm">CO₂: {trend.text}</span>
                        </>
                      );
                    })()}
                  </div>
                  <div className="flex items-center space-x-2">
                    {(() => {
                      const trend = getTrend(data.pm25, history[history.length - 2].pm25);
                      const Icon = trend.icon;
                      return (
                        <>
                          <Icon className={`${trend.color} drop-shadow-lg`} size={20} />
                          <span className="text-sm">PM2.5: {trend.text}</span>
                        </>
                      );
                    })()}
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </>
      ) : null}
    </motion.div>
  );
}