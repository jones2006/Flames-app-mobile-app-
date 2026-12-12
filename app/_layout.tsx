import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import colors from "../types/color";
import { ThemeProvider, useAppTheme } from "../types/theme";
import "./global.css";

SplashScreen.preventAutoHideAsync().catch(() => {});

function RootNavigator() {
  const { isDark, isLoaded } = useAppTheme();
  const bgColor = isDark ? colors.Darkbg : colors.lightbg;

  useEffect(() => {
    if (isLoaded) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [isLoaded]);

  if (!isLoaded) {
    return null;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "fade",
        contentStyle: { backgroundColor: bgColor },
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="(stack)" />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <RootNavigator />
    </ThemeProvider>
  );
}
