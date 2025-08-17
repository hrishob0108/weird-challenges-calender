import { useState } from "react";
import { motion } from "framer-motion";

function Settings() {
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <motion.h1
        className="text-3xl font-bold text-indigo-400 mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        ⚙️ Weird Settings
      </motion.h1>

      {/* Theme Toggle */}
      <motion.div
        className="bg-gray-800 p-6 rounded-2xl shadow-lg mb-6"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-xl font-semibold mb-2">🌙 Theme</h2>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg"
        >
          {darkMode ? "Switch to Light Mode ☀️" : "Switch to Dark Mode 🌑"}
        </button>
      </motion.div>

      {/* Notifications */}
      <motion.div
        className="bg-gray-800 p-6 rounded-2xl shadow-lg mb-6"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className="text-xl font-semibold mb-2">🔔 Notifications</h2>
        <button
          onClick={() => setNotifications(!notifications)}
          className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg"
        >
          {notifications ? "Disable Reminders ❌" : "Enable Reminders ✅"}
        </button>
      </motion.div>

      {/* Reset Streak */}
      <motion.div
        className="bg-gray-800 p-6 rounded-2xl shadow-lg mb-6"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h2 className="text-xl font-semibold mb-2">🔥 Streak</h2>
        <button className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg">
          Reset Streak
        </button>
      </motion.div>

      {/* Logout */}
      <motion.div
        className="bg-gray-800 p-6 rounded-2xl shadow-lg"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8 }}
      >
        <h2 className="text-xl font-semibold mb-2">👤 Account</h2>
        <button className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 rounded-lg">
          Logout
        </button>
      </motion.div>
    </div>
  );
}

export default Settings;
