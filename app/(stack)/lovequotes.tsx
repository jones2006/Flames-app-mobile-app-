import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import * as Sharing from "expo-sharing";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ViewShot from "react-native-view-shot";
import { useAppTheme } from "../../types/theme";

type Quote = {
  id: number;
  quote: string;
  author: string;
};

const API_URL = "https://dummyjson.com/quotes/random";

export default function LoveQuotesScreen() {
  const router = useRouter();
  const { isDark } = useAppTheme();

  const viewShotRef = useRef<any>(null);

  const [currentQuote, setCurrentQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isSharing, setIsSharing] = useState(false);

  // Theme Colors
  const bg = isDark ? "bg-[#140F13]" : "bg-[#FFF8FA]";
  const card = isDark ? "bg-[#211820]" : "bg-white";
  const text = isDark ? "text-white" : "text-[#292329]";
  const muted = isDark ? "text-[#B9AAB2]" : "text-[#8D7D85]";
  const border = isDark ? "border-[#382832]" : "border-[#F2DCE4]";

  // Fetch One Random Quote
  const fetchQuotes = useCallback(async () => {
    setLoading(true);
    setError(false);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch(API_URL, {
        method: "GET",
        signal: controller.signal,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      const data = await response.json();

      if (!data.quote) {
        throw new Error("No quote available");
      }

      const newQuote: Quote = {
        id: data.id,
        quote: data.quote,
        author: data.author || "Unknown",
      };

      setCurrentQuote(newQuote);
      setError(false);
    } catch (err) {
      console.log("Quote API error:", err);
      setError(true);
      setCurrentQuote(null);
    } finally {
      clearTimeout(timeout);
      setLoading(false);
    }
  }, []);

  // Initial API Request
  useEffect(() => {
    fetchQuotes();
  }, [fetchQuotes]);

  // New Quote
  const nextQuote = () => {
    if (!loading) {
      fetchQuotes();
    }
  };

  // Share Quote as PNG
  const shareQuote = async () => {
    if (!currentQuote || isSharing) return;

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
        Alert.alert("Error", "Unable to create quote image.");
        return;
      }

      await Sharing.shareAsync(imageUri, {
        mimeType: "image/png",
        dialogTitle: "Share Love Quote",
        UTI: "public.png",
      });
    } catch (err) {
      console.log("Quote Image Share Error:", err);

      Alert.alert(
        "Share Failed",
        "Unable to share your quote. Please try again.",
      );
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <SafeAreaView className={`flex-1 ${bg}`}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="flex-grow px-5 pt-5 pb-9"
      >
        {/* Header */}
        <View className="mb-[30px] flex-row items-center justify-between">
          <TouchableOpacity
            onPress={() => router.back()}
            activeOpacity={0.8}
            className={`h-11 w-11 items-center justify-center rounded-2xl border ${card} ${border}`}
          >
            <Ionicons
              name="arrow-back"
              size={22}
              color={isDark ? "#FFFFFF" : "#292329"}
            />
          </TouchableOpacity>

          <Text className={`text-[17px] font-bold ${text}`}>Love Quotes</Text>

          <View className="h-11 w-11" />
        </View>

        {/* Hero */}
        <View className="mb-[30px] items-center">
          <View
            className={`mb-[18px] h-[110px] w-[110px] items-center justify-center rounded-[35px] ${
              isDark ? "bg-[#38202D]" : "bg-[#FFE4ED]"
            }`}
          >
            <Text className="text-[55px]">💌</Text>
          </View>

          <Text className={`text-center text-[26px] font-extrabold ${text}`}>
            Words of Love
          </Text>

          <Text
            className={`mt-[9px] text-center text-sm leading-[22px] ${muted}`}
          >
            A little love in every word.{"\n"}
            Discover beautiful quotes every day.
          </Text>
        </View>

        {/* Loading */}
        {loading && (
          <View className="min-h-[280px] flex-1 items-center justify-center">
            <ActivityIndicator size="large" color="#FF4787" />

            <Text className={`mt-4 text-sm ${muted}`}>
              Finding beautiful love quotes...
            </Text>
          </View>
        )}

        {/* Error */}
        {!loading && error && (
          <View
            className={`mt-2 items-center rounded-[24px] border p-7 ${card} ${border}`}
          >
            <View
              className={`mb-5 h-[75px] w-[75px] items-center justify-center rounded-[25px] ${
                isDark ? "bg-[#38202D]" : "bg-[#FFE4ED]"
              }`}
            >
              <Ionicons
                name="cloud-offline-outline"
                size={36}
                color="#FF4787"
              />
            </View>

            <Text className={`text-center text-[19px] font-extrabold ${text}`}>
              Unable to Load Quotes
            </Text>

            <Text
              className={`mt-2.5 text-center text-sm leading-[22px] ${muted}`}
            >
              Something went wrong. Please try again.
            </Text>

            <TouchableOpacity
              onPress={fetchQuotes}
              activeOpacity={0.85}
              className="mt-6 flex-row items-center gap-2 rounded-2xl bg-[#FF4787] px-[30px] py-[15px]"
            >
              <Ionicons name="refresh" size={18} color="#FFFFFF" />

              <Text className="font-extrabold text-white">Try Again</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Quote Card */}
        {!loading && !error && currentQuote && (
          <>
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
              }}
            >
              <View
                className={`min-h-[300px] items-center justify-center rounded-[26px] p-[25px] ${card}`}
              >
                <Text className="mb-[25px] text-[23px] font-black tracking-[1.5px] text-[#FF4787]">
                  LOVE FLAME ❤️
                </Text>

                <Ionicons
                  name="heart"
                  size={35}
                  color="#FF4787"
                  style={{ marginBottom: 24 }}
                />

                <Text
                  className={`text-center text-[21px] font-semibold leading-[34px] ${text}`}
                >
                  "{currentQuote.quote}"
                </Text>

                <View className="mb-[18px] mt-[25px] h-[3px] w-[45px] rounded-full bg-[#FF4787]" />

                <Text className={`text-center text-sm font-semibold ${muted}`}>
                  — {currentQuote.author}
                </Text>

                <View
                  className={`my-[22px] h-px w-full ${
                    isDark ? "bg-[#382832]" : "bg-[#F2DCE4]"
                  }`}
                />

                <Text className="text-center text-xs font-bold tracking-wider text-[#FF4787]">
                  A LITTLE LOVE IN EVERY WORD ❤️
                </Text>

                <Text className={`mt-3 text-[10px] ${muted}`}>
                  Made with ❤️ using Love Flame
                </Text>
              </View>
            </ViewShot>

            {/* New Quote Button */}
            <TouchableOpacity
              onPress={nextQuote}
              disabled={loading}
              activeOpacity={0.85}
              className="mt-[22px] h-[55px] flex-row items-center justify-center gap-2 rounded-2xl bg-[#FF4787]"
            >
              <Text className="text-[15px] font-extrabold text-white">
                New Quote
              </Text>

              <Ionicons name="arrow-forward" size={19} color="#FFFFFF" />
            </TouchableOpacity>

            {/* Share Image */}
            <TouchableOpacity
              onPress={shareQuote}
              disabled={isSharing}
              activeOpacity={0.85}
              className={`mt-[13px] h-[53px] flex-row items-center justify-center gap-2 rounded-2xl border ${card} ${border} ${
                isSharing ? "opacity-60" : "opacity-100"
              }`}
            >
              <Ionicons name="share-social-outline" size={19} color="#FF4787" />

              <Text className={`font-bold ${text}`}>
                {isSharing ? "Preparing..." : "Share Image"}
              </Text>
            </TouchableOpacity>
          </>
        )}

        {/* Footer */}
        <Text className={`mt-7 text-center text-[11px] ${muted}`}>
          Quotes powered by DummyJSON ❤️
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
