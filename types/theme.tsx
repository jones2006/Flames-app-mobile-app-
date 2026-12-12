import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

const IS_DARK_KEY = "@love_flame_is_dark";

type ThemeContextType = {
  isDark: boolean;
  isLoaded: boolean;
  setIsDark: (value: boolean) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType>({
  isDark: false,
  isLoaded: false,
  setIsDark: () => {},
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDarkState] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loadTheme = async () => {
      try {
        const saved = await AsyncStorage.getItem(IS_DARK_KEY);
        if (saved !== null) {
          setIsDarkState(saved === "true");
        }
      } catch (error) {
        console.warn("Failed to load theme:", error);
      } finally {
        setIsLoaded(true);
      }
    };

    loadTheme();
  }, []);

  const setIsDark = (value: boolean) => {
    setIsDarkState(value);
    AsyncStorage.setItem(IS_DARK_KEY, String(value)).catch(() => {});
  };

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <ThemeContext.Provider value={{ isDark, isLoaded, setIsDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useAppTheme() {
  return useContext(ThemeContext);
}
