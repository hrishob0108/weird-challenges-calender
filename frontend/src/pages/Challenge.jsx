// src/pages/Challenge.jsx
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const challenges = [
  "Wear socks on your hands for 10 minutes 🧦",
  "Talk in rhymes for an hour 🎤",
  "Eat dessert before your main meal 🍰",
  "Write a haiku about your lunch 🍱",
  "Do 5 jumping jacks whenever someone says 'Hello' 🤸‍♂️",
  "Walk backwards for 2 minutes 🚶‍♂️",
  "Invent a handshake with yourself ✋🤚",
];

export default function Challenge() {
  const [challenge, setChallenge] = useState("");
  const [completed, setCompleted] = useState([]);

  // Load completed challenges from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("completedChallenges")) || [];
    setCompleted(saved);

    // Pick initial random challenge
    setChallenge(challenges[Math.floor(Math.random() * challenges.length)]);
  }, []);

  // Save completed challenges to localStorage whenever updated
  useEffect(() => {
    localStorage.setItem("completedChallenges", JSON.stringify(completed));
  }, [completed]);

  const handleNewChallenge = () => {
    setChallenge(challenges[Math.floor(Math.random() * challenges.length)]);
  };

  const handleComplete = () => {
    if (!completed.includes(challenge)) {
      setCompleted([...completed, challenge]);
    }
    handleNewChallenge();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white px-4">
      <motion.div
        key={challenge}
        initial={{ opacity: 0, rotateY: 90 }}
        animate={{ opacity: 1, rotateY: 0 }}
        exit={{ opacity: 0, rotateY: -90 }}
        transition={{ duration: 0.6 }}
        className="bg-gray-800 shadow-xl rounded-2xl p-10 max-w-lg text-center"
      >
        <h1 className="text-3xl font-bold mb-6">Today's Weird Challenge 🎉</h1>
        <p className="text-xl mb-8">{challenge}</p>

        <div className="flex gap-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleComplete}
            className="px-6 py-3 rounded-xl bg-green-500 text-white font-semibold"
          >
            ✅ Mark as Done
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleNewChallenge}
            className="px-6 py-3 rounded-xl bg-blue-500 text-white font-semibold"
          >
            🎲 New Random
          </motion.button>
        </div>
      </motion.div>

      {/* Completed section */}
      <div className="mt-10 max-w-lg w-full">
        <h2 className="text-xl font-semibold mb-4">Completed Challenges ✅</h2>
        {completed.length === 0 ? (
          <p className="text-gray-400">No challenges completed yet!</p>
        ) : (
          <ul className="space-y-2">
            {completed.map((c, i) => (
              <li
                key={i}
                className="bg-gray-700 p-3 rounded-lg text-left shadow-sm"
              >
                {c}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
