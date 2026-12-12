import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import * as Sharing from "expo-sharing";
import { useRef, useState } from "react";
import {
  Alert,
  Keyboard,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ViewShot from "react-native-view-shot";
import colors from "../../types/color";
import { useAppTheme } from "../../types/theme";

export default function NumberMatchScreen() {
  const router = useRouter();
  const { isDark } = useAppTheme();

  const viewShotRef = useRef<any>(null);

  const [number1, setNumber1] = useState("");
  const [number2, setNumber2] = useState("");
  const [percentage, setPercentage] = useState<number | null>(null);
  const [resultText, setResultText] = useState("");
  const [isSharing, setIsSharing] = useState(false);

  const bg = isDark ? colors.Darkbg : "#FFF8FA";
  const card = isDark ? "#211820" : "#FFFFFF";
  const text = isDark ? "#FFFFFF" : "#292329";
  const muted = isDark ? "#B9AAB2" : "#8D7D85";
  const border = isDark ? "#382832" : "#F2DCE4";

  const calculateMatch = () => {
    Keyboard.dismiss();

    if (!number1.trim() || !number2.trim()) {
      Alert.alert("Missing Numbers", "Please enter both numbers ❤️");
      return;
    }

    if (!/^\d+$/.test(number1.trim()) || !/^\d+$/.test(number2.trim())) {
      Alert.alert("Invalid Numbers", "Please enter valid positive numbers.");
      return;
    }

    if (number1.trim() === number2.trim()) {
      Alert.alert("Oops!", "Enter two different numbers.");
      return;
    }

    const numbers = [number1.trim(), number2.trim()].sort();
    const combined = `${numbers[0]}-${numbers[1]}`;

    let hash = 0;

    for (let i = 0; i < combined.length; i++) {
      hash = (hash * 31 + combined.charCodeAt(i)) >>> 0;
    }

    const match = hash % 101;

    setPercentage(match);

    if (match >= 90) {
      setResultText("Destined Together! 💍");
    } else if (match >= 75) {
      setResultText("Perfect Number Pair! 💕");
    } else if (match >= 60) {
      setResultText("Amazing Connection! 🥰");
    } else if (match >= 40) {
      setResultText("Lucky Combination! 💗");
    } else if (match >= 20) {
      setResultText("A Little Spark! ✨");
    } else {
      setResultText("Numbers Have Their Own Magic! 😊");
    }
  };

  const reset = () => {
    setNumber1("");
    setNumber2("");
    setPercentage(null);
    setResultText("");
  };

  // Share Result as PNG Image
  const shareResult = async () => {
    if (percentage === null || isSharing) return;

    try {
      setIsSharing(true);

      const isAvailable = await Sharing.isAvailableAsync();

      if (!isAvailable) {
        Alert.alert(
          "Sharing Unavailable",
          "Image sharing is not available on this device.",
        );
        return;
      }

      const imageUri = await viewShotRef.current?.capture();

      if (!imageUri) {
        Alert.alert("Error", "Unable to create result image.");
        return;
      }

      await Sharing.shareAsync(imageUri, {
        mimeType: "image/png",
        dialogTitle: "Share Your Number Match",
        UTI: "public.png",
      });
    } catch (error) {
      console.log("Image Share Error:", error);
      Alert.alert(
        "Share Failed",
        "Unable to share your result. Please try again.",
      );
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ padding: 20, paddingBottom: 35 }}
      >
        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 30,
          }}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 44,
              height: 44,
              borderRadius: 14,
              backgroundColor: card,
              borderWidth: 1,
              borderColor: border,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ionicons name="arrow-back" size={22} color={text} />
          </TouchableOpacity>

          <Text style={{ color: text, fontSize: 17, fontWeight: "700" }}>
            Number Match
          </Text>

          <View style={{ width: 44 }} />
        </View>

        {/* Hero */}
        <View style={{ alignItems: "center", marginBottom: 28 }}>
          <View
            style={{
              width: 110,
              height: 110,
              borderRadius: 35,
              backgroundColor: isDark ? "#38202D" : "#FFE4ED",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 18,
            }}
          >
            <Text style={{ fontSize: 55 }}>🔢</Text>
          </View>

          <Text
            style={{
              color: text,
              fontSize: 26,
              fontWeight: "800",
              textAlign: "center",
            }}
          >
            Number Chemistry
          </Text>

          <Text
            style={{
              color: muted,
              fontSize: 14,
              textAlign: "center",
              marginTop: 9,
              lineHeight: 22,
            }}
          >
            Two numbers, one connection!{"\n"}
            Discover your fun number compatibility.
          </Text>
        </View>

        {/* Input Card */}
        <View
          style={{
            backgroundColor: card,
            borderRadius: 24,
            padding: 20,
            borderWidth: 1,
            borderColor: border,
          }}
        >
          <Text
            style={{
              color: text,
              fontSize: 16,
              fontWeight: "700",
              marginBottom: 18,
            }}
          >
            Enter Your Lucky Numbers
          </Text>

          <Text style={{ color: muted, fontSize: 13, marginBottom: 8 }}>
            First Number
          </Text>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: bg,
              borderRadius: 15,
              borderWidth: 1,
              borderColor: border,
              paddingHorizontal: 14,
              marginBottom: 18,
            }}
          >
            <Ionicons name="calculator-outline" size={20} color="#FF4787" />

            <TextInput
              value={number1}
              onChangeText={setNumber1}
              placeholder="Enter first number"
              placeholderTextColor={muted}
              keyboardType="number-pad"
              style={{
                flex: 1,
                padding: 15,
                color: text,
                fontSize: 14,
              }}
              maxLength={12}
            />
          </View>

          <View style={{ alignItems: "center", marginBottom: 18 }}>
            <View
              style={{
                width: 38,
                height: 38,
                borderRadius: 19,
                backgroundColor: isDark ? "#38202D" : "#FFE4ED",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ fontSize: 18 }}>❤️</Text>
            </View>
          </View>

          <Text style={{ color: muted, fontSize: 13, marginBottom: 8 }}>
            Second Number
          </Text>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: bg,
              borderRadius: 15,
              borderWidth: 1,
              borderColor: border,
              paddingHorizontal: 14,
              marginBottom: 22,
            }}
          >
            <Ionicons name="calculator-outline" size={20} color="#FF4787" />

            <TextInput
              value={number2}
              onChangeText={setNumber2}
              placeholder="Enter second number"
              placeholderTextColor={muted}
              keyboardType="number-pad"
              style={{
                flex: 1,
                padding: 15,
                color: text,
                fontSize: 14,
              }}
              maxLength={12}
            />
          </View>

          <TouchableOpacity
            onPress={calculateMatch}
            activeOpacity={0.85}
            style={{
              backgroundColor: "#FF4787",
              padding: 17,
              borderRadius: 16,
              alignItems: "center",
            }}
          >
            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 16,
                fontWeight: "800",
              }}
            >
              Calculate Number Match ❤️
            </Text>
          </TouchableOpacity>
        </View>

        {/* Result */}
        {percentage !== null && (
          <View
            style={{
              backgroundColor: card,
              borderRadius: 24,
              padding: 24,
              marginTop: 22,
              alignItems: "center",
              borderWidth: 1,
              borderColor: border,
            }}
          >
            {/* PNG Capture Area */}
            <ViewShot
              ref={viewShotRef}
              options={{
                format: "png",
                quality: 1,
                result: "tmpfile",
              }}
              style={{
                width: "100%",
                backgroundColor: card,
                borderRadius: 18,
              }}
            >
              <View
                style={{
                  backgroundColor: card,
                  borderRadius: 18,
                  padding: 20,
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    color: "#FF4787",
                    fontSize: 23,
                    fontWeight: "900",
                    letterSpacing: 1.5,
                  }}
                >
                  LOVE FLAME ❤️
                </Text>

                <Text
                  style={{
                    color: muted,
                    fontSize: 12,
                    fontWeight: "700",
                    marginTop: 12,
                    letterSpacing: 1,
                  }}
                >
                  NUMBER MATCH RESULT
                </Text>

                <Text
                  style={{
                    color: text,
                    fontSize: 23,
                    fontWeight: "800",
                    marginTop: 25,
                    textAlign: "center",
                  }}
                >
                  {number1} ❤️ {number2}
                </Text>

                <View
                  style={{
                    width: 145,
                    height: 145,
                    borderRadius: 75,
                    borderWidth: 9,
                    borderColor: "#FF4787",
                    alignItems: "center",
                    justifyContent: "center",
                    marginVertical: 28,
                    backgroundColor: isDark ? "#38202D" : "#FFF0F5",
                  }}
                >
                  <Text
                    style={{
                      color: "#FF4787",
                      fontSize: 37,
                      fontWeight: "900",
                    }}
                  >
                    {percentage}%
                  </Text>
                </View>

                <Text
                  style={{
                    color: "#FF4787",
                    fontSize: 21,
                    fontWeight: "800",
                    textAlign: "center",
                  }}
                >
                  {resultText}
                </Text>

                <Text
                  style={{
                    color: muted,
                    fontSize: 11,
                    marginTop: 18,
                    textAlign: "center",
                  }}
                >
                  Just for fun! This score is generated using your numbers.
                </Text>

                <View
                  style={{
                    width: "100%",
                    height: 1,
                    backgroundColor: border,
                    marginVertical: 18,
                  }}
                />

                <Text
                  style={{
                    color: "#FF4787",
                    fontSize: 12,
                    fontWeight: "700",
                  }}
                >
                  Made with ❤️ using Love Flame
                </Text>
              </View>
            </ViewShot>

            {/* Result Actions */}
            <View
              style={{
                flexDirection: "row",
                width: "100%",
                gap: 12,
                marginTop: 24,
              }}
            >
              <TouchableOpacity
                onPress={reset}
                style={{
                  flex: 1,
                  padding: 15,
                  borderRadius: 14,
                  borderWidth: 1,
                  borderColor: border,
                  alignItems: "center",
                }}
              >
                <Text style={{ color: text, fontWeight: "700" }}>
                  Try Again
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={shareResult}
                disabled={isSharing}
                activeOpacity={0.85}
                style={{
                  flex: 1,
                  padding: 15,
                  borderRadius: 14,
                  backgroundColor: "#FF4787",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "row",
                  gap: 7,
                  opacity: isSharing ? 0.6 : 1,
                }}
              >
                <Ionicons
                  name="share-social-outline"
                  size={18}
                  color="#FFFFFF"
                />
                <Text style={{ color: "#FFFFFF", fontWeight: "700" }}>
                  {isSharing ? "Preparing..." : "Share Image"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        <Text
          style={{
            color: muted,
            fontSize: 13,
            textAlign: "center",
            marginTop: 25,
          }}
        >
          Made with ❤️ for fun and entertainment
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
