import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useRouter } from "expo-router";
import * as Sharing from "expo-sharing";
import { useRef, useState } from "react";
import {
  Alert,
  Keyboard,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ViewShot from "react-native-view-shot";
import colors from "../../types/color";
import { useAppTheme } from "../../types/theme";

export default function BirthdayMatchScreen() {
  const router = useRouter();
  const { isDark } = useAppTheme();

  const viewShotRef = useRef<any>(null);

  const [date1, setDate1] = useState<Date | null>(null);
  const [date2, setDate2] = useState<Date | null>(null);
  const [activePicker, setActivePicker] = useState<1 | 2 | null>(null);
  const [percentage, setPercentage] = useState<number | null>(null);
  const [resultText, setResultText] = useState("");
  const [zodiac1, setZodiac1] = useState("");
  const [zodiac2, setZodiac2] = useState("");
  const [isSharing, setIsSharing] = useState(false);

  const bg = isDark ? colors.Darkbg : "#FFF8FA";
  const card = isDark ? "#211820" : "#FFFFFF";
  const text = isDark ? "#FFFFFF" : "#292329";
  const muted = isDark ? "#B9AAB2" : "#8D7D85";
  const border = isDark ? "#382832" : "#F2DCE4";

  // Correct Zodiac Calculation
  const getZodiac = (date: Date) => {
    const value = (date.getMonth() + 1) * 100 + date.getDate();

    if (value >= 1222 || value <= 119)
      return { name: "Capricorn", emoji: "♑" };
    if (value <= 218) return { name: "Aquarius", emoji: "♒" };
    if (value <= 320) return { name: "Pisces", emoji: "♓" };
    if (value <= 419) return { name: "Aries", emoji: "♈" };
    if (value <= 520) return { name: "Taurus", emoji: "♉" };
    if (value <= 620) return { name: "Gemini", emoji: "♊" };
    if (value <= 722) return { name: "Cancer", emoji: "♋" };
    if (value <= 822) return { name: "Leo", emoji: "♌" };
    if (value <= 922) return { name: "Virgo", emoji: "♍" };
    if (value <= 1022) return { name: "Libra", emoji: "♎" };
    if (value <= 1121) return { name: "Scorpio", emoji: "♏" };

    return { name: "Sagittarius", emoji: "♐" };
  };

  const formatDate = (date: Date | null) => {
    if (!date) return "Select birthday";

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const calculateMatch = () => {
    Keyboard.dismiss();

    if (!date1 || !date2) {
      Alert.alert("Missing Birthday", "Please select both birthdays 🎂");
      return;
    }

    const firstZodiac = getZodiac(date1);
    const secondZodiac = getZodiac(date2);

    setZodiac1(`${firstZodiac.emoji} ${firstZodiac.name}`);
    setZodiac2(`${secondZodiac.emoji} ${secondZodiac.name}`);

    const firstValue = date1.getDate() + (date1.getMonth() + 1) * 13;
    const secondValue = date2.getDate() + (date2.getMonth() + 1) * 13;

    const combined = Math.abs(
      firstValue * 17 +
        secondValue * 31 +
        date1.getFullYear() +
        date2.getFullYear(),
    );

    const match = combined % 101;

    setPercentage(match);

    if (match >= 90) {
      setResultText("Cosmic Soulmates! 💍");
    } else if (match >= 75) {
      setResultText("Beautiful Bond! 💕");
    } else if (match >= 60) {
      setResultText("Lovely Connection! 🥰");
    } else if (match >= 40) {
      setResultText("A Sweet Connection! 💗");
    } else if (match >= 20) {
      setResultText("Different but Special! ✨");
    } else {
      setResultText("Every Bond is Unique! 😊");
    }
  };

  const reset = () => {
    setDate1(null);
    setDate2(null);
    setPercentage(null);
    setResultText("");
    setZodiac1("");
    setZodiac2("");
    setActivePicker(null);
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
        dialogTitle: "Share Your Birthday Match",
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

  const renderBirthdayPicker = (person: 1 | 2) => {
    const selectedDate = person === 1 ? date1 : date2;

    return (
      <TouchableOpacity
        onPress={() => setActivePicker(person)}
        activeOpacity={0.8}
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: bg,
          borderRadius: 15,
          borderWidth: 1,
          borderColor: border,
          padding: 16,
        }}
      >
        <Ionicons name="calendar-outline" size={21} color="#FF4787" />

        <Text
          style={{
            flex: 1,
            color: selectedDate ? text : muted,
            fontSize: 14,
            marginLeft: 12,
          }}
        >
          {formatDate(selectedDate)}
        </Text>

        <Ionicons name="chevron-down" size={18} color={muted} />
      </TouchableOpacity>
    );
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
            Birthday Match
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
            <Text style={{ fontSize: 55 }}>🎂</Text>
          </View>

          <Text
            style={{
              color: text,
              fontSize: 26,
              fontWeight: "800",
              textAlign: "center",
            }}
          >
            Birthday Chemistry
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
            Two birthdays, one special connection!{"\n"}
            Discover your fun birthday compatibility.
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
              marginBottom: 20,
            }}
          >
            Select Your Birthdays
          </Text>

          <Text style={{ color: muted, fontSize: 13, marginBottom: 9 }}>
            Your Birthday
          </Text>

          {renderBirthdayPicker(1)}

          <View style={{ alignItems: "center", marginVertical: 18 }}>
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

          <Text style={{ color: muted, fontSize: 13, marginBottom: 9 }}>
            Partner's Birthday
          </Text>

          {renderBirthdayPicker(2)}

          {activePicker !== null && (
            <View style={{ marginTop: 15 }}>
              <DateTimePicker
                value={
                  activePicker === 1
                    ? date1 || new Date(2000, 0, 1)
                    : date2 || new Date(2000, 0, 1)
                }
                mode="date"
                display={Platform.OS === "ios" ? "spinner" : "default"}
                maximumDate={new Date()}
                onChange={(event, selectedDate) => {
                  if (Platform.OS === "android") {
                    setActivePicker(null);
                  }

                  if (event.type === "set" && selectedDate) {
                    if (activePicker === 1) {
                      setDate1(selectedDate);
                    } else {
                      setDate2(selectedDate);
                    }
                  }
                }}
              />

              {Platform.OS === "ios" && (
                <TouchableOpacity
                  onPress={() => setActivePicker(null)}
                  style={{
                    backgroundColor: "#FF4787",
                    padding: 12,
                    borderRadius: 12,
                    alignItems: "center",
                    marginTop: 10,
                  }}
                >
                  <Text style={{ color: "#FFFFFF", fontWeight: "700" }}>
                    Done
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          )}

          <TouchableOpacity
            onPress={calculateMatch}
            activeOpacity={0.85}
            style={{
              backgroundColor: "#FF4787",
              padding: 17,
              borderRadius: 16,
              alignItems: "center",
              marginTop: 22,
            }}
          >
            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 16,
                fontWeight: "800",
              }}
            >
              Calculate Birthday Match ❤️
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
                  BIRTHDAY MATCH RESULT
                </Text>

                <View
                  style={{
                    width: "100%",
                    marginTop: 22,
                    gap: 18,
                  }}
                >
                  <View>
                    <Text style={{ color: muted, fontSize: 12 }}>PERSON 1</Text>
                    <Text
                      style={{
                        color: text,
                        fontSize: 15,
                        fontWeight: "700",
                        marginTop: 5,
                      }}
                    >
                      {formatDate(date1)}
                    </Text>
                    <Text
                      style={{
                        color: "#FF4787",
                        fontSize: 14,
                        fontWeight: "700",
                        marginTop: 5,
                      }}
                    >
                      {zodiac1}
                    </Text>
                  </View>

                  <View
                    style={{
                      height: 1,
                      backgroundColor: border,
                    }}
                  />

                  <View>
                    <Text style={{ color: muted, fontSize: 12 }}>PERSON 2</Text>
                    <Text
                      style={{
                        color: text,
                        fontSize: 15,
                        fontWeight: "700",
                        marginTop: 5,
                      }}
                    >
                      {formatDate(date2)}
                    </Text>
                    <Text
                      style={{
                        color: "#FF4787",
                        fontSize: 14,
                        fontWeight: "700",
                        marginTop: 5,
                      }}
                    >
                      {zodiac2}
                    </Text>
                  </View>
                </View>

                <View
                  style={{
                    width: 145,
                    height: 145,
                    borderRadius: 75,
                    borderWidth: 9,
                    borderColor: "#FF4787",
                    alignItems: "center",
                    justifyContent: "center",
                    marginVertical: 25,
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
                  Just for fun! This score is not a scientific compatibility
                  test.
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
