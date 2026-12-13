import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import * as Sharing from "expo-sharing";
import { useRef, useState } from "react";
import {
  Alert,
  Keyboard,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ViewShot from "react-native-view-shot";
import { useAppTheme } from "../../types/theme";

export default function thumbMatch() {
  const router = useRouter();
  const { isDark } = useAppTheme();

  const viewShotRef = useRef<any>(null);
  const touchStartRef = useRef<number | null>(null);

  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");

  const [scanStep, setScanStep] = useState(0);
  const [isHolding, setIsHolding] = useState(false);

  const [duration1, setDuration1] = useState(0);
  const [percentage, setPercentage] = useState<number | null>(null);
  const [resultText, setResultText] = useState("");
  const [isSharing, setIsSharing] = useState(false);

  const bg = isDark ? "bg-[#140F13]" : "bg-[#FFF8FA]";
  const card = isDark ? "bg-[#211820]" : "bg-white";
  const text = isDark ? "text-white" : "text-[#292329]";
  const muted = isDark ? "text-[#B9AAB2]" : "text-[#8D7D85]";
  const border = isDark ? "border-[#382832]" : "border-[#F2DCE4]";
  const softPink = isDark ? "bg-[#38202D]" : "bg-[#FFE4ED]";

  const accent = "#FF4787";

  const startMatch = () => {
    Keyboard.dismiss();

    if (!name1.trim() || !name2.trim()) {
      Alert.alert("Missing Names", "Please enter both names ❤️");
      return;
    }

    if (name1.trim().toLowerCase() === name2.trim().toLowerCase()) {
      Alert.alert("Oops!", "Enter two different names.");
      return;
    }

    setPercentage(null);
    setResultText("");
    setDuration1(0);
    setScanStep(1);
    setIsHolding(false);
    touchStartRef.current = null;
  };

  const handlePressIn = () => {
    if (scanStep !== 1 && scanStep !== 2) return;

    touchStartRef.current = Date.now();
    setIsHolding(true);
  };

  const handlePressOut = () => {
    if (!touchStartRef.current) return;

    const duration = Date.now() - touchStartRef.current;

    touchStartRef.current = null;
    setIsHolding(false);

    if (duration < 500) {
      Alert.alert(
        "Hold a Little Longer!",
        "Keep your finger on the scanner for at least half a second ❤️",
      );
      return;
    }

    if (scanStep === 1) {
      setDuration1(duration);
      setScanStep(2);
      return;
    }

    if (scanStep === 2) {
      const difference = Math.abs(duration1 - duration);
      const longestDuration = Math.max(duration1, duration);

      const match = Math.round(
        Math.max(0, 100 - (difference / longestDuration) * 100),
      );

      setPercentage(match);

      if (match >= 90) setResultText("Perfect Match! 💕");
      else if (match >= 75) setResultText("Amazing Connection! 🥰");
      else if (match >= 50) setResultText("Good Chemistry! 💗");
      else if (match >= 30) setResultText("A Little Spark! ✨");
      else setResultText("Keep the Friendship Alive! 😊");

      setScanStep(3);
    }
  };

  const retryScan = () => {
    setPercentage(null);
    setResultText("");
    setDuration1(0);
    setScanStep(1);
    setIsHolding(false);
    touchStartRef.current = null;
  };

  const reset = () => {
    setName1("");
    setName2("");
    setPercentage(null);
    setResultText("");
    setDuration1(0);
    setScanStep(0);
    setIsHolding(false);
    touchStartRef.current = null;
  };

  const shareResult = async () => {
    if (percentage === null || isSharing) return;

    try {
      setIsSharing(true);

      const available = await Sharing.isAvailableAsync();

      if (!available) {
        Alert.alert("Unavailable", "Sharing is not available.");
        return;
      }

      const uri = await viewShotRef.current?.capture();

      if (!uri) {
        Alert.alert("Error", "Unable to create result image.");
        return;
      }

      await Sharing.shareAsync(uri, {
        mimeType: "image/png",
        dialogTitle: "Share Your Thumb Match",
        UTI: "public.png",
      });
    } catch (error) {
      console.log(error);
      Alert.alert("Share Failed", "Unable to share your result.");
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <SafeAreaView className={`flex-1 ${bg}`}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerClassName="px-5 pb-10"
      >
        {/* Header */}
        <View className="mb-7 mt-2 flex-row items-center justify-between">
          <TouchableOpacity
            onPress={() => router.back()}
            className={`h-11 w-11 items-center justify-center rounded-2xl border ${card} ${border}`}
          >
            <Ionicons
              name="arrow-back"
              size={22}
              color={isDark ? "#FFFFFF" : "#292329"}
            />
          </TouchableOpacity>

          <Text className={`text-base font-bold ${text}`}>Thumb Match</Text>

          <View className="h-11 w-11" />
        </View>

        {/* Hero */}
        <View className="mb-8 items-center">
          <View
            className={`mb-4 h-24 w-24 items-center justify-center rounded-[30px] ${softPink}`}
          >
            <Text className="text-5xl">💗</Text>
          </View>

          <Text className={`text-center text-2xl font-extrabold ${text}`}>
            Thumb Chemistry
          </Text>

          <Text className={`mt-2 text-center text-sm leading-6 ${muted}`}>
            Discover your connection through{"\n"}a fun two-person touch
            challenge!
          </Text>
        </View>

        {/* Name Entry */}
        {scanStep === 0 && (
          <View className={`rounded-3xl border p-5 ${card} ${border}`}>
            <Text className={`mb-5 text-base font-bold ${text}`}>
              Enter Your Names
            </Text>

            <Text className={`mb-2 text-xs ${muted}`}>First Person</Text>

            <View
              className={`mb-5 flex-row items-center rounded-2xl border px-3 ${bg} ${border}`}
            >
              <Ionicons name="person-outline" size={20} color={accent} />
              <TextInput
                value={name1}
                onChangeText={setName1}
                placeholder="Enter first name"
                placeholderTextColor={isDark ? "#9B8993" : "#A899A0"}
                maxLength={30}
                className={`flex-1 px-3 py-5 text-sm ${text}`}
              />
            </View>

            <View className="mb-5 items-center">
              <View
                className={`h-10 w-10 items-center justify-center rounded-full ${softPink}`}
              >
                <Text className="text-lg">❤️</Text>
              </View>
            </View>

            <Text className={`mb-2 text-xs ${muted}`}>Second Person</Text>

            <View
              className={`mb-6 flex-row items-center rounded-2xl border px-3 ${bg} ${border}`}
            >
              <Ionicons name="person-outline" size={20} color={accent} />
              <TextInput
                value={name2}
                onChangeText={setName2}
                placeholder="Enter second name"
                placeholderTextColor={isDark ? "#9B8993" : "#A899A0"}
                maxLength={30}
                className={`flex-1 px-3 py-5 text-sm ${text}`}
              />
            </View>

            <TouchableOpacity
              onPress={startMatch}
              activeOpacity={0.85}
              className="items-center rounded-2xl bg-[#FF4787] p-4"
            >
              <Text className="text-lg font-extrabold text-white">
                Start Thumb Match ❤️
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Fingerprint Scanner */}
        {(scanStep === 1 || scanStep === 2) && (
          <View
            className={`items-center rounded-3xl border p-5 ${card} ${border}`}
          >
            <View
              className={`mb-5 flex-row items-center rounded-full px-4 py-2 ${softPink}`}
            >
              <Ionicons name="scan-outline" size={16} color={accent} />
              <Text className="ml-2 text-xs font-extrabold text-[#FF4787]">
                {scanStep === 1 ? "PERSON 1 · STEP 1/2" : "PERSON 2 · STEP 2/2"}
              </Text>
            </View>

            <Text className={`text-center text-xl font-extrabold ${text}`}>
              {scanStep === 1
                ? `${name1.trim()}'s Turn`
                : `${name2.trim()}'s Turn`}
            </Text>

            <Text className={`mt-2 text-center text-sm leading-6 ${muted}`}>
              {scanStep === 1
                ? "Place your thumb on the scanner and hold it."
                : `${name1.trim()} completed! Now it's ${name2.trim()}'s turn.`}
            </Text>

            {/* Progress */}
            <View className="my-6 flex-row gap-2">
              <View className="h-1.5 w-14 rounded-full bg-[#FF4787]" />
              <View
                className={`h-1.5 w-14 rounded-full ${
                  scanStep === 2
                    ? "bg-[#FF4787]"
                    : isDark
                      ? "bg-[#493541]"
                      : "bg-[#F2DCE4]"
                }`}
              />
            </View>

            {/* Touch Button */}
            <Pressable
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
              className={`h-48 w-48 items-center justify-center rounded-full border-[8px] ${
                isHolding
                  ? "border-[#FF4787] bg-[#FFD5E5]"
                  : isDark
                    ? "border-[#66364C] bg-[#38202D]"
                    : "border-[#F5B8CD] bg-[#FFE4ED]"
              }`}
            >
              <View className="h-36 w-36 items-center justify-center rounded-full border-2 border-dashed border-[#FF4787]">
                <Ionicons name="finger-print" size={82} color={accent} />
              </View>
            </Pressable>

            <Text className="mt-6 text-base font-extrabold text-[#FF4787]">
              {isHolding ? "Scanning... ❤️" : "TOUCH & HOLD"}
            </Text>

            <Text className={`mt-2 text-center text-xs ${muted}`}>
              {isHolding
                ? "Keep holding your finger..."
                : "Keep your finger on the scanner for at least 0.5 seconds"}
            </Text>

            {/* Person Status */}
            <View
              className={`mt-7 w-full flex-row items-center rounded-2xl border p-4 ${bg} ${border}`}
            >
              <Ionicons
                name={scanStep === 2 ? "checkmark-circle" : "time-outline"}
                size={23}
                color={
                  scanStep === 2 ? "#35B879" : isDark ? "#B9AAB2" : "#8D7D85"
                }
              />

              <Text className={`ml-3 flex-1 text-sm font-semibold ${text}`}>
                {name1.trim()}
              </Text>

              <Text
                className={`text-xs font-bold ${scanStep === 2 ? "text-[#35B879]" : muted}`}
              >
                {scanStep === 2 ? "Completed" : "Waiting"}
              </Text>
            </View>

            <TouchableOpacity onPress={retryScan} className="mt-5 p-2">
              <Text className={`text-sm font-semibold ${muted}`}>
                Restart Scan
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Result */}
        {percentage !== null && (
          <View className={`rounded-3xl border p-5 ${card} ${border}`}>
            <ViewShot
              ref={viewShotRef}
              options={{
                format: "png",
                quality: 1,
                result: "tmpfile",
              }}
            >
              <View className={`items-center rounded-2xl p-5 ${card}`}>
                <Text className="text-2xl font-black tracking-widest text-[#FF4787]">
                  LOVE FLAME ❤️
                </Text>

                <Text
                  className={`mt-3 text-xs font-bold tracking-wider ${muted}`}
                >
                  THUMB MATCH RESULT
                </Text>

                <Text
                  className={`mt-5 text-center text-xl font-extrabold ${text}`}
                >
                  {name1.trim()} ❤️ {name2.trim()}
                </Text>

                <View
                  className={`my-6 h-36 w-36 items-center justify-center rounded-full border-[9px] border-[#FF4787] ${softPink}`}
                >
                  <Text className="text-4xl font-black text-[#FF4787]">
                    {percentage}%
                  </Text>
                </View>

                <Text className="text-center text-xl font-extrabold text-[#FF4787]">
                  {resultText}
                </Text>

                <Text className={`mt-5 text-center text-xs leading-5 ${muted}`}>
                  Your score is based on how similar your touch durations were.
                  Just for fun, not a biometric measurement!
                </Text>

                <View
                  className={`my-5 h-px w-full ${isDark ? "bg-[#382832]" : "bg-[#F2DCE4]"}`}
                />

                <Text className="text-xs font-bold text-[#FF4787]">
                  Made with ❤️ using Love Flame
                </Text>
              </View>
            </ViewShot>

            {/* Actions */}
            <View className="mt-6 flex-row gap-3">
              <TouchableOpacity
                onPress={retryScan}
                className={`flex-1 items-center rounded-2xl border p-4 ${border}`}
              >
                <Text className={`font-bold ${text}`}>Try Again</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={shareResult}
                disabled={isSharing}
                className={`flex-1 flex-row items-center justify-center gap-2 rounded-2xl bg-[#FF4787] p-4 ${
                  isSharing ? "opacity-60" : ""
                }`}
              >
                <Ionicons name="share-social-outline" size={18} color="white" />
                <Text className="font-bold text-white">
                  {isSharing ? "Preparing..." : "Share"}
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={reset} className="mt-4 items-center p-2">
              <Text className={`text-sm font-semibold ${muted}`}>
                Start New Match
              </Text>
            </TouchableOpacity>
          </View>
        )}

        <Text className={`mt-7 text-center text-xs ${muted}`}>
          Made with ❤️ for fun and entertainment
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
