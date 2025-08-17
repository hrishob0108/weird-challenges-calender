import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

function Navbar() {
  const linkClasses =
    "relative px-4 py-2 rounded-lg transition-colors duration-300";

  return (
    <motion.nav
      className="bg-gray-900 shadow-lg sticky top-0 z-50"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo / Brand */}
        <motion.h1
          className="text-2xl font-extrabold text-indigo-400 cursor-pointer"
          whileHover={{ scale: 1.1, rotate: -2 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          Weird Calendar
        </motion.h1>

        {/* Navigation Links */}
        <div className="flex space-x-6 text-lg font-medium">
          {[
            { to: "/", label: "Home" },
            { to: "/calendar", label: "Calendar" },
            { to: "/challenge", label: "Challenge" },
            { to: "/settings", label: "Settings" },
          ].map((link, index) => (
            <motion.div
              key={link.to}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `${linkClasses} ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-md"
                      : "text-gray-300 hover:text-indigo-400"
                  }`
                }
              >
                {link.label}
              </NavLink>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}

export default Navbar;
