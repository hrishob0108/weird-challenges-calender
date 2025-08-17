import { useState } from "react";
import { motion } from "framer-motion";

function Calendar() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  // Calculate days in current displayed month
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();

  // Fill empty slots before the first day
  const blanks = Array(firstDay).fill(null);
  const daysArray = [...blanks, ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

  // Handlers for switching months
  const goToPrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const goToNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const today = new Date();

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 px-6 py-10">
      {/* Header with Month Navigation */}
      <div className="flex justify-between items-center max-w-4xl mx-auto mb-6">
        <button
          onClick={goToPrevMonth}
          className="px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition"
        >
          ← Prev
        </button>
        <h1 className="text-3xl font-bold text-indigo-400">
          {new Date(currentYear, currentMonth).toLocaleString("default", { month: "long" })} {currentYear}
        </h1>
        <button
          onClick={goToNextMonth}
          className="px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition"
        >
          Next →
        </button>
      </div>

      {/* Weekdays Header */}
      <div className="grid grid-cols-7 gap-3 max-w-4xl mx-auto">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="text-center font-semibold text-indigo-300">
            {day}
          </div>
        ))}

        {/* Days */}
        {daysArray.map((day, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => day && setSelectedDate(new Date(currentYear, currentMonth, day))}
            className={`h-16 flex items-center justify-center rounded-lg cursor-pointer transition-colors duration-300
              ${!day ? "" : "hover:bg-gray-700"}
              ${
                day === today.getDate() &&
                currentMonth === today.getMonth() &&
                currentYear === today.getFullYear()
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-800"
              }
              ${
                selectedDate.getDate() === day &&
                selectedDate.getMonth() === currentMonth &&
                selectedDate.getFullYear() === currentYear
                  ? "ring-2 ring-indigo-400"
                  : ""
              }`}
          >
            {day || ""}
          </motion.div>
        ))}
      </div>

      {/* Selected Date Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mt-8 text-center"
      >
        <h2 className="text-xl font-semibold">
          Selected Date:{" "}
          <span className="text-indigo-400">
            {selectedDate.toDateString()}
          </span>
        </h2>
        <p className="text-gray-400 mt-2">
          (Challenge for this day will appear here)
        </p>
      </motion.div>
    </div>
  );
}

export default Calendar;
