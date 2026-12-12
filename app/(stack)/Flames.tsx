import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import images from "../../types/images";
import { useAppTheme } from "../../types/theme";
import calculateFlames, { FlamesResult } from "../../utilis/Flames";

const resultDetails: Record<
  FlamesResult,
  { emoji: string; description: string; image: any }
> = {
  Friends: {
    emoji: "👫",
    description: "A beautiful friendship could be waiting for you!",
    image: images.friends,
  },
  Love: {
    emoji: "❤️",
    description: "Looks like there is a special connection between you!",
    image: images.lovers,
  },
  Affection: {
    emoji: "💕",
    description: "A bond filled with care, warmth and affection!",
    image: images.affention,
  },
  Marriage: {
    emoji: "💍",
    description: "The FLAMES result says marriage!",
    image: images.marriage,
  },
  Enemies: {
    emoji: "⚡",
    description: "A little rivalry makes things interesting!",
    image: images.enemy,
  },
  Siblings: {
    emoji: "🫶",
    description: "A fun and caring bond, just like siblings!",
    image: images.siblings,
  },
};

export default function Flames() {
  const { isDark } = useAppTheme();

  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [result, setResult] = useState<FlamesResult | null>(null);

  const bg = isDark ? "#140F13" : "#FFF8FA";
  const card = isDark ? "#211820" : "#FFFFFF";
  const primary = "#FF4787";
  const title = isDark ? "#FF9DBD" : "#D83F79";
  const subtitle = isDark ? "#DDB9C8" : "#9B4968";
  const border = isDark ? "#513344" : "#F2DCE4";
  const inputBg = isDark ? "#2A1D26" : "#FFF5F8";

  const handleCalculate = () => {
    Keyboard.dismiss();

    const first = name1.trim();
    const second = name2.trim();

    if (!first || !second) {
      Alert.alert(
        "Missing Name",
        "Please enter both names to calculate FLAMES.",
      );
      return;
    }

    const normalize = (value: string) => value.toLowerCase().replace(/\s/g, "");

    if (normalize(first) === normalize(second)) {
      Alert.alert("Same Names", "Please enter two different names.");
      return;
    }

    const calculatedResult = calculateFlames(first, second);
    setResult(calculatedResult);
  };

  const handleReset = () => {
    setName1("");
    setName2("");
    setResult(null);
    Keyboard.dismiss();
  };

  const resultInfo = result ? resultDetails[result] : null;

  return (
    <View style={{ flex: 1, backgroundColor: bg }}>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{
              paddingHorizontal: 22,
              paddingBottom: 35,
            }}
          >
            {/* Header */}
            <View className="mt-3 flex-row items-center">
              <TouchableOpacity
                onPress={() => router.back()}
                activeOpacity={0.8}
                style={{
                  backgroundColor: card,
                  borderColor: border,
                }}
                className="h-11 w-11 items-center justify-center rounded-xl border"
              >
                <Text style={{ color: title }} className="text-2xl">
                  ‹
                </Text>
              </TouchableOpacity>

              <Text
                style={{ color: title }}
                className="ml-4 text-xl font-extrabold"
              >
                FLAMES 🔥
              </Text>
            </View>

            {/* Title */}
            <View className="mb-7 mt-8 items-center">
              <Image
                source={images.logo}
                resizeMode="contain"
                className="h-[110px] w-[110px]"
              />

              <Text
                style={{ color: title }}
                className="mt-3 text-[27px] font-extrabold"
              >
                Love Calculator
              </Text>

              <Text
                style={{ color: subtitle }}
                className="mt-2 text-center text-sm"
              >
                Enter two names and discover your FLAMES result.
              </Text>
            </View>

            {/* Name Inputs */}
            <View
              style={{
                backgroundColor: card,
                borderColor: border,
              }}
              className="rounded-[24px] border p-5"
            >
              <Text style={{ color: title }} className="mb-2 text-sm font-bold">
                Your Name
              </Text>

              <TextInput
                value={name1}
                onChangeText={(value) => {
                  setName1(value);
                  setResult(null);
                }}
                placeholder="Enter your name"
                placeholderTextColor={subtitle}
                selectionColor={primary}
                returnKeyType="next"
                autoCapitalize="words"
                style={{
                  backgroundColor: inputBg,
                  color: title,
                  borderColor: border,
                }}
                className="h-[55px] rounded-2xl border px-4 text-[15px] pl-5"
              />

              <View className="my-5 items-center">
                <Text className="text-2xl">💗</Text>
              </View>

              <Text style={{ color: title }} className="mb-2 text-sm font-bold">
                Crush's Name
              </Text>

              <TextInput
                value={name2}
                onChangeText={(value) => {
                  setName2(value);
                  setResult(null);
                }}
                placeholder="Enter crush name"
                placeholderTextColor={subtitle}
                selectionColor={primary}
                returnKeyType="done"
                autoCapitalize="words"
                onSubmitEditing={handleCalculate}
                style={{
                  backgroundColor: inputBg,
                  color: title,
                  borderColor: border,
                }}
                className="h-[55px] rounded-2xl border px-4 text-[15px] pl-5"
              />

              {/* Calculate */}
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={handleCalculate}
                style={{ backgroundColor: primary }}
                className="mt-6 h-[54px] items-center justify-center rounded-2xl"
              >
                <Text className="text-[15px] font-extrabold text-white">
                  Calculate FLAMES ❤️
                </Text>
              </TouchableOpacity>
            </View>

            {/* Result */}
            <Text
              style={{ color: title }}
              className="mb-3 mt-8 text-xl font-extrabold"
            >
              Your Result ✨
            </Text>

            <View
              style={{
                backgroundColor: card,
                borderColor: border,
              }}
              className="min-h-[260px] items-center justify-center rounded-[24px] border p-5"
            >
              {resultInfo ? (
                <>
                  <Image
                    source={resultInfo.image}
                    resizeMode="contain"
                    className="h-[145px] w-[145px]"
                  />

                  <Text
                    style={{ color: title }}
                    className="mt-3 text-[25px] font-extrabold"
                  >
                    {resultInfo.emoji} {result}
                  </Text>

                  <Text
                    style={{ color: subtitle }}
                    className="mt-2 text-center text-sm leading-5"
                  >
                    {resultInfo.description}
                  </Text>

                  <TouchableOpacity
                    onPress={handleReset}
                    activeOpacity={0.8}
                    style={{
                      backgroundColor: inputBg,
                      borderColor: border,
                    }}
                    className="mt-5 rounded-full border px-6 py-3"
                  >
                    <Text
                      style={{ color: title }}
                      className="text-sm font-bold"
                    >
                      Try Again ↻
                    </Text>
                  </TouchableOpacity>
                </>
              ) : (
                <>
                  <Text className="text-5xl">💝</Text>

                  <Text
                    style={{ color: title }}
                    className="mt-4 text-lg font-bold"
                  >
                    Waiting for your names
                  </Text>

                  <Text
                    style={{ color: subtitle }}
                    className="mt-2 text-center text-sm"
                  >
                    Your FLAMES result will appear here.
                  </Text>
                </>
              )}
            </View>

            {/* Footer */}
            <Text
              style={{ color: subtitle }}
              className="mt-6 text-center text-sm"
            >
              Just for fun! Love is more than a calculation 💗
            </Text>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}
