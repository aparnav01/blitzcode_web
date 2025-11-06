// import React, { createContext, useContext, useEffect, useState } from "react";

// const ThemeContext = createContext();

// export const ThemeProvider = ({ children }) => {
//   const [theme, setTheme] = useState("light");

//   // Load saved theme from localStorage
//   useEffect(() => {
//     const savedTheme = localStorage.getItem("theme") || "light";
//     setTheme(savedTheme);
//     document.documentElement.classList.add(savedTheme);
//   }, []);

//   // Update HTML class + save to localStorage
//   useEffect(() => {
//     document.documentElement.classList.remove(theme === "light" ? "dark" : "light");
//     document.documentElement.classList.add(theme);
//     localStorage.setItem("theme", theme);
//   }, [theme]);

//   const toggleTheme = () => {
//     setTheme((prev) => (prev === "light" ? "dark" : "light"));
//   };

//   return (
//     <ThemeContext.Provider value={{ theme, toggleTheme }}>
//       {children}
//     </ThemeContext.Provider>
//   );
// };

// // Custom hook for easy access
// export const useTheme = () => useContext(ThemeContext);

// import React, { createContext, useState, useEffect, useContext } from "react";

// // Create Context
// const ThemeContext = createContext();

// // Hook for using context
// export const useTheme = () => {
//   const context = useContext(ThemeContext);
//   if (!context) {
//     throw new Error('useTheme must be used within a ThemeProvider');
//   }
//   return context;
// };

// // Provider component
// export const ThemeProvider = ({ children }) => {
//   const [theme, setTheme] = useState("light");
//   const [isLoaded, setIsLoaded] = useState(false);

//   // Load saved theme from localStorage on mount
//   useEffect(() => {
//     const savedTheme = localStorage.getItem("theme");
//     const systemPreference = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
//     const initialTheme = savedTheme || systemPreference;
    
//     setTheme(initialTheme);
//     setIsLoaded(true);
    
//     // Apply theme to DOM immediately
//     document.documentElement.classList.remove('light', 'dark');
//     document.documentElement.classList.add(initialTheme);
//   }, []);

//   // Update DOM + save to localStorage when theme changes
//   useEffect(() => {
//     if (!isLoaded) return; // Don't run on initial load
    
//     document.documentElement.classList.remove('light', 'dark');
//     document.documentElement.classList.add(theme);
//     localStorage.setItem("theme", theme);
//   }, [theme, isLoaded]);

//   const toggleTheme = () => {
//     setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
//   };

//   const setLightTheme = () => setTheme("light");
//   const setDarkTheme = () => setTheme("dark");

//   return (
//     <ThemeContext.Provider 
//       value={{ 
//         theme, 
//         toggleTheme, 
//         setLightTheme, 
//         setDarkTheme, 
//         isLoaded 
//       }}
//     >
//       {children}
//     </ThemeContext.Provider>
//   );
// };

// import React, { createContext, useState, useEffect, useContext } from "react";

// // Create Context
// const ThemeContext = createContext();

// // Hook for using context
// export const useTheme = () => {
//   const context = useContext(ThemeContext);
//   if (!context) {
//     throw new Error('useTheme must be used within a ThemeProvider');
//   }
//   return context;
// };

// // Provider component
// export const ThemeProvider = ({ children }) => {
//   const [theme, setTheme] = useState("light");
//   const [isLoaded, setIsLoaded] = useState(false);

//   // Load saved theme from localStorage on mount
//   useEffect(() => {
//     const savedTheme = localStorage.getItem("theme");
//     const systemPreference = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
//     const initialTheme = savedTheme || systemPreference;
    
//     setTheme(initialTheme);
//     setIsLoaded(true);
    
//     // Apply theme to DOM immediately
//     document.documentElement.classList.remove('light', 'dark');
//     document.documentElement.classList.add(initialTheme);
//   }, []);

//   // Update DOM + save to localStorage when theme changes
//   useEffect(() => {
//     if (!isLoaded) return; // Don't run on initial load
    
//     document.documentElement.classList.remove('light', 'dark');
//     document.documentElement.classList.add(theme);
//     localStorage.setItem("theme", theme);
//   }, [theme, isLoaded]);

//   const toggleTheme = () => {
//     setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
//   };

//   const setLightTheme = () => setTheme("light");
//   const setDarkTheme = () => setTheme("dark");

//   return (
//     <ThemeContext.Provider 
//       value={{ 
//         theme, 
//         toggleTheme, 
//         setLightTheme, 
//         setDarkTheme, 
//         isLoaded 
//       }}
//     >
//       {children}
//     </ThemeContext.Provider>
//   );
// };



import React, { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  // Load saved theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.classList.add(savedTheme);
  }, []);

  // Update HTML class + save to localStorage
  useEffect(() => {
    document.documentElement.classList.remove(theme === "light" ? "dark" : "light");
    document.documentElement.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook for easy access
export const useTheme = () => useContext(ThemeContext);


