// src/pages/Home.jsx
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Home() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Hero Section */}
      <motion.h1
        className="text-6xl font-extrabold text-center mb-4"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        🌟 Weird Calendar
      </motion.h1>

      <motion.p
        className="text-lg text-gray-300 text-center mb-8 max-w-2xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        Every day comes with a bizarre, fun, and unexpected challenge.  
        Embrace the weirdness, keep your streak alive, and make every day memorable!
      </motion.p>

      {/* CTA Button */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 120 }}
      >
        <Link
          to="/challenge"
          className="px-10 py-4 bg-indigo-600 hover:bg-indigo-500 text-xl font-semibold rounded-2xl shadow-lg transition-transform transform hover:scale-110"
        >
          Start Today’s Challenge 🚀
        </Link>
      </motion.div>

      {/* Feature Cards */}
      <motion.div
        className="mt-16 grid grid-cols-3 gap-8 text-center max-w-4xl"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0, y: 50 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { staggerChildren: 0.2, delayChildren: 1.2 },
          },
        }}
      >
        {[
          { title: "🎉 Daily Fun", desc: "Get a quirky task every single day." },
          { title: "🔥 Streaks", desc: "Keep track of how consistent you are." },
          { title: "🎨 Custom Themes", desc: "Choose a theme that matches your vibe." },
        ].map((feature, index) => (
          <motion.div
            key={index}
            className="p-6 bg-gray-800 rounded-2xl shadow-md hover:shadow-lg transition"
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <h3 className="text-2xl font-bold mb-2">{feature.title}</h3>
            <p className="text-gray-400">{feature.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default Home;
