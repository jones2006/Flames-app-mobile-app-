import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import colors from "../../types/color";
import { useAppTheme } from "../../types/theme";

export default function AboutScreen() {
  const router = useRouter();
  const { isDark, toggleTheme } = useAppTheme();

  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [disclaimerOpen, setDisclaimerOpen] = useState(false);

  const screenBg = isDark ? colors.Darkbg : colors.lightbg;
  const cardBg = isDark ? "#211820" : "#FFFFFF";
  const borderColor = isDark ? "#513344" : "#F2DCE4";
  const titleColor = isDark ? "#FF9DBD" : "#D83F79";
  const bodyColor = isDark ? "#DDB9C8" : "#8E2448";
  const mutedColor = isDark ? "#A98998" : "#A66D83";
  const softBg = isDark ? "#2A1D26" : "#FFF0F5";

  const features = [
    { emoji: "🔥", title: "FLAMES", desc: "Discover relationship results." },
    {
      emoji: "👍",
      title: "Thumb Match",
      desc: "Try a fun compatibility game.",
    },
    { emoji: "💗", title: "Name Match", desc: "Explore name compatibility." },
    {
      emoji: "🎂",
      title: "Birthday Match",
      desc: "Discover birthday matches.",
    },
    {
      emoji: "🔢",
      title: "Number Match",
      desc: "Explore number compatibility.",
    },
    {
      emoji: "💌",
      title: "Love Quotes",
      desc: "Find and share lovely quotes.",
    },
    {
      emoji: "🧩",
      title: "Couple Quiz",
      desc: "See how well you know each other.",
    },
  ];

  const SectionTitle = ({
    number,
    title,
  }: {
    number: string;
    title: string;
  }) => (
    <View className="mb-3 flex-row items-center gap-2">
      <Text style={{ color: titleColor }} className="text-xs font-extrabold">
        {number}
      </Text>
      <Text style={{ color: titleColor }} className="text-lg font-extrabold">
        {title}
      </Text>
    </View>
  );

  const Accordion = ({
    title,
    emoji,
    open,
    onPress,
    children,
  }: {
    title: string;
    emoji: string;
    open: boolean;
    onPress: () => void;
    children: string;
  }) => (
    <View
      style={{
        backgroundColor: cardBg,
        borderColor,
        borderWidth: 1.5,
      }}
      className="mb-3 overflow-hidden rounded-2xl"
    >
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
        className="flex-row items-center justify-between p-4"
      >
        <Text style={{ color: titleColor }} className="text-base font-bold">
          {emoji} {title}
        </Text>

        <Ionicons
          name={open ? "chevron-up" : "chevron-down"}
          size={20}
          color={titleColor}
        />
      </TouchableOpacity>

      {open && (
        <View className="px-4 pb-4">
          <View
            style={{
              height: 1,
              backgroundColor: borderColor,
            }}
            className="mb-3"
          />
          <Text
            style={{
              color: bodyColor,
              fontSize: 15,
              lineHeight: 26,
            }}
          >
            {children}
          </Text>
        </View>
      )}
    </View>
  );

  return (
    <View style={{ backgroundColor: screenBg }} className="flex-1">
      <SafeAreaView style={{ backgroundColor: screenBg }} className="flex-1">
        {/* Header */}
        <View className="flex-row items-center justify-between px-5 pt-3 pb-2">
          <TouchableOpacity
            onPress={() => {
              if (router.canGoBack()) {
                router.back();
              } else {
                router.replace("/");
              }
            }}
            activeOpacity={0.8}
            style={{ backgroundColor: cardBg, borderColor }}
            className="rounded-xl border-[1.5px] px-3.5 py-2"
          >
            <Text style={{ color: titleColor }} className="text-sm font-bold">
              ← Back
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={toggleTheme}
            activeOpacity={0.8}
            style={{ backgroundColor: cardBg, borderColor }}
            className="rounded-xl border-[1.5px] px-3.5 py-2"
          >
            <Text style={{ color: titleColor }} className="text-sm font-bold">
              {isDark ? "☀️ Light" : "🌙 Dark"}
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingTop: 14,
            paddingBottom: 50,
          }}
        >
          {/* Hero */}
          <View
            style={{
              backgroundColor: softBg,
              borderColor,
              borderWidth: 1,
            }}
            className="mb-7 items-center rounded-3xl px-5 py-8"
          >
            <Text className="mb-3 text-5xl">💗</Text>

            <Text
              style={{ color: titleColor }}
              className="text-[28px] font-extrabold"
            >
              Love Flame
            </Text>

            <Text
              style={{
                color: bodyColor,
                fontSize: 16,
                lineHeight: 25,
              }}
              className="mt-2 text-center"
            >
              A little spark of love, fun & connection.
            </Text>

            <View className="mt-4 flex-row items-center gap-2">
              <Text style={{ color: titleColor }} className="text-sm font-bold">
                Discover
              </Text>
              <Text style={{ color: mutedColor }}>•</Text>
              <Text style={{ color: titleColor }} className="text-sm font-bold">
                Play
              </Text>
              <Text style={{ color: mutedColor }}>•</Text>
              <Text style={{ color: titleColor }} className="text-sm font-bold">
                Share
              </Text>
            </View>
          </View>

          {/* About */}
          <View className="mb-7">
            <SectionTitle number="01" title="About the App" />

            <Text
              style={{
                color: bodyColor,
                fontSize: 16,
                lineHeight: 28,
              }}
            >
              Love Flame is a fun relationship app designed to bring couples and
              friends closer through playful games, compatibility experiences,
              quizzes, and lovely quotes.
            </Text>

            <Text
              style={{
                color: bodyColor,
                fontSize: 16,
                lineHeight: 28,
                marginTop: 10,
              }}
            >
              Whether you are exploring FLAMES or sharing romantic quotes, Love
              Flame adds a little fun to your everyday moments. ❤️
            </Text>
          </View>

          {/* Features */}
          <View className="mb-7">
            <SectionTitle number="02" title="Explore Features" />

            <View className="flex-row flex-wrap justify-between">
              {features.map((feature) => (
                <View
                  key={feature.title}
                  style={{
                    width: "48%",
                    backgroundColor: cardBg,
                    borderColor,
                    borderWidth: 1.5,
                  }}
                  className="mb-3 rounded-2xl p-3.5"
                >
                  <Text className="mb-2 text-2xl">{feature.emoji}</Text>

                  <Text
                    style={{ color: titleColor }}
                    className="text-sm font-extrabold"
                  >
                    {feature.title}
                  </Text>

                  <Text
                    style={{
                      color: bodyColor,
                      fontSize: 13,
                      lineHeight: 20,
                    }}
                    className="mt-1"
                  >
                    {feature.desc}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Developer */}
          <View className="mb-7">
            <SectionTitle number="03" title="Meet the Developer" />

            <View className="flex-row justify-between">
              {/* Jones */}
              <View
                style={{
                  width: "48%",
                  backgroundColor: cardBg,
                  borderColor,
                  borderWidth: 1.5,
                }}
                className="items-center rounded-2xl p-3"
              >
                <View
                  style={{ backgroundColor: softBg }}
                  className="mb-3 h-16 w-16 items-center justify-center rounded-full"
                >
                  <Text
                    style={{ color: titleColor }}
                    className="text-3xl font-extrabold"
                  >
                    J
                  </Text>
                </View>

                <Text
                  style={{ color: titleColor }}
                  className="text-lg font-extrabold text-center"
                >
                  Jones J
                </Text>

                <Text
                  style={{ color: bodyColor }}
                  className="mt-1 text-sm text-center"
                >
                  Creator & Developer
                </Text>

                <Text
                  style={{ color: mutedColor }}
                  className="mt-2 text-xs text-center"
                >
                  React Native{"\n"}Expo • TypeScript
                </Text>
              </View>

              {/* Surya */}
              <View
                style={{
                  width: "48%",
                  backgroundColor: cardBg,
                  borderColor,
                  borderWidth: 1.5,
                }}
                className="items-center rounded-2xl p-3"
              >
                <View
                  style={{ backgroundColor: softBg }}
                  className="mb-3 h-16 w-16 items-center justify-center rounded-full"
                >
                  <Text
                    style={{ color: titleColor }}
                    className="text-3xl font-extrabold"
                  >
                    S
                  </Text>
                </View>

                <Text
                  style={{ color: titleColor }}
                  className="text-lg font-extrabold text-center"
                >
                  Surya Perumal
                </Text>

                <Text
                  style={{ color: bodyColor }}
                  className="mt-1 text-sm text-center"
                >
                  Planning & Idea Companion
                </Text>

                <Text
                  style={{ color: mutedColor }}
                  className="mt-2 text-xs text-center"
                >
                  Creative Ideas{"\n"}Planning • Collaboration
                </Text>
              </View>
            </View>

            <Text
              style={{
                color: bodyColor,
                fontSize: 15,
                lineHeight: 25,
                textAlign: "center",
              }}
              className="mt-3"
            >
              Built with passion and teamwork to bring fun, simple, and playful
              relationship experiences to your mobile device. 💗
            </Text>
          </View>

          {/* Privacy */}
          <View className="mb-7">
            <SectionTitle number="04" title="Privacy & Information" />

            <Accordion
              title="Privacy Policy"
              emoji="🔒"
              open={privacyOpen}
              onPress={() => setPrivacyOpen(!privacyOpen)}
            >
              Love Flame does not require an account or login. App preferences
              and supported saved content are stored locally on your device.
              Some features, such as Love Quotes, may connect to external
              services to retrieve content. Your information is not sold to
              third-party advertisers.
            </Accordion>

            <Accordion
              title="Disclaimer"
              emoji="⚠️"
              open={disclaimerOpen}
              onPress={() => setDisclaimerOpen(!disclaimerOpen)}
            >
              Love Flame is created strictly for fun and entertainment.
              Compatibility scores, FLAMES results, quizzes, and predictions are
              playful experiences and are not scientifically proven. Results
              should not be considered serious relationship advice or used to
              make important personal decisions.
            </Accordion>
          </View>

          {/* Footer */}
          <View
            style={{
              backgroundColor: softBg,
              borderColor,
              borderWidth: 1,
            }}
            className="items-center rounded-2xl px-4 py-6"
          >
            <Text
              style={{ color: titleColor }}
              className="text-base font-extrabold"
            >
              Love Flame ❤️
            </Text>

            <Text style={{ color: bodyColor }} className="mt-2 text-sm">
              Version 2.0.0
            </Text>

            <View
              style={{
                height: 1,
                backgroundColor: borderColor,
                width: "65%",
              }}
              className="my-3"
            />

            <Text style={{ color: titleColor }} className="text-sm font-bold">
              Made with ❤️ by Jones J
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
