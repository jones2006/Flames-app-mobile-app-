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
import colors from "../../types/color";
import { useAppTheme } from "../../types/theme";

type Quote = {
  id: number;
  quote: string;
  author: string;
  tags?: string[];
};

const API_URL =
  // "https://quoteslate.vercel.app/api/quotes/random?tags=love&count=10";
  "https://api.realinspire.live/v1/quotes/random";

export default function LoveQuotesScreen() {
  const router = useRouter();
  const { isDark } = useAppTheme();

  const viewShotRef = useRef<any>(null);

  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isSharing, setIsSharing] = useState(false);

  const bg = isDark ? colors.Darkbg : "#FFF8FA";
  const card = isDark ? "#211820" : "#FFFFFF";
  const text = isDark ? "#FFFFFF" : "#292329";
  const muted = isDark ? "#B9AAB2" : "#8D7D85";
  const border = isDark ? "#382832" : "#F2DCE4";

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
        throw new Error("Unable to fetch quotes");
      }

      const data = await response.json();

      if (!Array.isArray(data) || data.length === 0) {
        throw new Error("No quotes available");
      }

      setQuotes(data);
      setCurrentIndex(0);
      setError(false);
    } catch (err) {
      console.log("Quote API error:", err);
      setError(true);
      setQuotes([]);
    } finally {
      clearTimeout(timeout);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchQuotes();
  }, [fetchQuotes]);

  const currentQuote = quotes[currentIndex];

  const nextQuote = () => {
    if (currentIndex < quotes.length - 1) {
      setCurrentIndex((previous) => previous + 1);
    } else {
      fetchQuotes();
    }
  };

  const previousQuote = () => {
    if (currentIndex > 0) {
      setCurrentIndex((previous) => previous - 1);
    }
  };

  // Share Quote as PNG Image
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
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: 20,
          paddingBottom: 35,
          flexGrow: 1,
        }}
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
            Love Quotes
          </Text>

          <View style={{ width: 44 }} />
        </View>

        {/* Hero */}
        <View style={{ alignItems: "center", marginBottom: 30 }}>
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
            <Text style={{ fontSize: 55 }}>💌</Text>
          </View>

          <Text
            style={{
              color: text,
              fontSize: 26,
              fontWeight: "800",
              textAlign: "center",
            }}
          >
            Words of Love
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
            A little love in every word.{"\n"}
            Discover beautiful quotes every day.
          </Text>
        </View>

        {/* Loading */}
        {loading && (
          <View
            style={{
              flex: 1,
              minHeight: 280,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ActivityIndicator size="large" color="#FF4787" />

            <Text
              style={{
                color: muted,
                fontSize: 14,
                marginTop: 16,
              }}
            >
              Finding beautiful love quotes...
            </Text>
          </View>
        )}

        {/* Error */}
        {!loading && error && (
          <View
            style={{
              backgroundColor: card,
              borderRadius: 24,
              padding: 28,
              borderWidth: 1,
              borderColor: border,
              alignItems: "center",
              marginTop: 10,
            }}
          >
            <View
              style={{
                width: 75,
                height: 75,
                borderRadius: 25,
                backgroundColor: isDark ? "#38202D" : "#FFE4ED",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 20,
              }}
            >
              <Ionicons
                name="cloud-offline-outline"
                size={36}
                color="#FF4787"
              />
            </View>

            <Text
              style={{
                color: text,
                fontSize: 19,
                fontWeight: "800",
                textAlign: "center",
              }}
            >
              No Internet Connection
            </Text>

            <Text
              style={{
                color: muted,
                fontSize: 14,
                textAlign: "center",
                lineHeight: 22,
                marginTop: 10,
              }}
            >
              Please check your internet connection and try again.
            </Text>

            <TouchableOpacity
              onPress={fetchQuotes}
              activeOpacity={0.85}
              style={{
                backgroundColor: "#FF4787",
                paddingVertical: 15,
                paddingHorizontal: 30,
                borderRadius: 15,
                marginTop: 24,
                flexDirection: "row",
                alignItems: "center",
                gap: 9,
              }}
            >
              <Ionicons name="refresh" size={18} color="#FFFFFF" />

              <Text style={{ color: "#FFFFFF", fontWeight: "800" }}>
                Try Again
              </Text>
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
                backgroundColor: card,
                borderRadius: 26,
              }}
            >
              <View
                style={{
                  backgroundColor: card,
                  borderRadius: 26,
                  padding: 25,
                  minHeight: 300,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    color: "#FF4787",
                    fontSize: 23,
                    fontWeight: "900",
                    letterSpacing: 1.5,
                    marginBottom: 25,
                  }}
                >
                  LOVE FLAME ❤️
                </Text>

                <Ionicons
                  name="heart"
                  size={35}
                  color="#FF4787"
                  style={{ marginBottom: 24 }}
                />

                <Text
                  style={{
                    color: text,
                    fontSize: 21,
                    fontWeight: "600",
                    textAlign: "center",
                    lineHeight: 34,
                  }}
                >
                  "{currentQuote.quote}"
                </Text>

                <View
                  style={{
                    width: 45,
                    height: 3,
                    borderRadius: 5,
                    backgroundColor: "#FF4787",
                    marginTop: 25,
                    marginBottom: 18,
                  }}
                />

                <Text
                  style={{
                    color: muted,
                    fontSize: 14,
                    fontWeight: "600",
                    textAlign: "center",
                  }}
                >
                  — {currentQuote.author}
                </Text>

                <View
                  style={{
                    width: "100%",
                    height: 1,
                    backgroundColor: border,
                    marginVertical: 22,
                  }}
                />

                <Text
                  style={{
                    color: "#FF4787",
                    fontSize: 12,
                    fontWeight: "700",
                    letterSpacing: 1,
                  }}
                >
                  A LITTLE LOVE IN EVERY WORD ❤️
                </Text>

                <Text
                  style={{
                    color: muted,
                    fontSize: 10,
                    marginTop: 12,
                  }}
                >
                  Made with ❤️ using Love Flame
                </Text>
              </View>
            </ViewShot>

            {/* Quote Counter */}
            <Text
              style={{
                color: muted,
                textAlign: "center",
                fontSize: 12,
                marginTop: 18,
              }}
            >
              Quote {currentIndex + 1} of {quotes.length}
            </Text>

            {/* Navigation */}
            <View
              style={{
                flexDirection: "row",
                gap: 12,
                marginTop: 22,
              }}
            >
              <TouchableOpacity
                onPress={previousQuote}
                disabled={currentIndex === 0}
                style={{
                  width: 55,
                  height: 55,
                  borderRadius: 16,
                  borderWidth: 1,
                  borderColor: border,
                  backgroundColor: card,
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: currentIndex === 0 ? 0.4 : 1,
                }}
              >
                <Ionicons name="chevron-back" size={23} color={text} />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={nextQuote}
                activeOpacity={0.85}
                style={{
                  flex: 1,
                  height: 55,
                  borderRadius: 16,
                  backgroundColor: "#FF4787",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 9,
                }}
              >
                <Text
                  style={{
                    color: "#FFFFFF",
                    fontWeight: "800",
                    fontSize: 15,
                  }}
                >
                  New Quote
                </Text>

                <Ionicons name="arrow-forward" size={19} color="#FFFFFF" />
              </TouchableOpacity>
            </View>

            {/* Share Image */}
            <TouchableOpacity
              onPress={shareQuote}
              disabled={isSharing}
              activeOpacity={0.85}
              style={{
                height: 53,
                borderRadius: 16,
                borderWidth: 1,
                borderColor: border,
                backgroundColor: card,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 9,
                marginTop: 13,
                opacity: isSharing ? 0.6 : 1,
              }}
            >
              <Ionicons name="share-social-outline" size={19} color="#FF4787" />

              <Text style={{ color: text, fontWeight: "700" }}>
                {isSharing ? "Preparing..." : "Share Image"}
              </Text>
            </TouchableOpacity>
          </>
        )}

        <Text
          style={{
            color: muted,
            fontSize: 11,
            textAlign: "center",
            marginTop: 28,
          }}
        >
          Quotes powered by QuoteSlate API ❤️
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
