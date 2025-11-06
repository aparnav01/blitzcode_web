// import React from "react";
// import { useTheme } from "../context/ThemeContext";
// import { Sun, Moon } from "lucide-react"; // icon library

// const ThemeToggle = () => {
//   const { theme, toggleTheme } = useTheme();

//   return (
//     <button
//       onClick={toggleTheme}
//       className="flex items-center justify-center w-10 h-10 rounded-full 
//                  bg-gray-200 dark:bg-gray-700 hover:scale-110 transition"
//     >
//       {theme === "light" ? (
//         <Moon className="text-gray-800" size={20} />
//       ) : (
//         <Sun className="text-yellow-400" size={20} />
//       )}
//     </button>
//   );
// };

// export default ThemeToggle;

// import React from "react";
// import { useTheme } from  "../Component/ThemeContext";
// import { Sun, Moon } from "lucide-react";

// const ThemeToggle = () => {
//   const { theme, toggleTheme, isLoaded } = useTheme();

//   // Don't render until theme is loaded to prevent flash
//   if (!isLoaded) {
//     return (
//       <div className="p-2 rounded-full w-10 h-10 bg-gray-200 animate-pulse"></div>
//     );
//   }

//   return (
//     <button
//       onClick={toggleTheme}
//       className="p-2 rounded-full shadow-md bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-200 text-gray-800 dark:text-gray-200"
//       aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
//       title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
//     >
//       {theme === "light" ? (
//         <Moon size={20} className="transition-transform duration-200" />
//       ) : (
//         <Sun size={20} className="transition-transform duration-200" />
//       )}
//     </button>
//   );
// };

// export default ThemeToggle;


import React from "react";
import { useTheme } from "../Component/ThemeContext";
import { Sun, Moon } from "lucide-react"; // icon library

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="flex items-center justify-center w-10 h-10 rounded-full 
                 bg-gray-200 dark:bg-gray-700 hover:scale-110 transition"
    >
      {theme === "light" ? (
        <Moon className="text-gray-800" size={20} />
      ) : (
        <Sun className="text-yellow-400" size={20} />
      )}
    </button>
  );
};

export default ThemeToggle;
