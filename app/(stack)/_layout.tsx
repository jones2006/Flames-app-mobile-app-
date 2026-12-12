import { Stack } from "expo-router";
import colors from "../../types/color";
import { useAppTheme } from "../../types/theme";

export default function StackLayout() {
  const { isDark } = useAppTheme();

  const bgColor = isDark ? colors.Darkbg : colors.lightbg;

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "default",
        contentStyle: {
          backgroundColor: bgColor,
        },
      }}
    >
      {/* Existing screens */}
      <Stack.Screen name="About" />
      <Stack.Screen name="Flames" />

      {/* Match features */}
      <Stack.Screen name="thumbmatch" />
      <Stack.Screen name="namematch" />
      <Stack.Screen name="birthdaymatch" />
      <Stack.Screen name="numbermatch" />

      {/* New features */}
      <Stack.Screen name="lovequotes" />
      <Stack.Screen name="couplequiz" />
    </Stack>
  );
}
