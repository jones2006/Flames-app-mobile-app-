import { router } from "expo-router";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import colors from "../types/color";
import { FEATURES, toHref, type FeatureItem } from "../types/feature";
import images from "../types/images";
import { useAppTheme } from "../types/theme";

export default function HomeScreen() {
  const { isDark, toggleTheme } = useAppTheme();

  const screenBg = isDark ? colors.Darkbg : "#FFF8FA";
  const cardBg = isDark ? "#211820" : "#FFFFFF";
  const titleColor = isDark ? "#FF8FB5" : "#D83F79";
  const subtitleColor = isDark ? "#DDB9C8" : "#9B4968";
  const borderColor = isDark ? "#513344" : "#F4DCE5";
  const iconBg = isDark ? "#382432" : "#FFF0F5";

  const flames = FEATURES.find((item) => item.id === "flames");
  const otherFeatures = FEATURES.filter((item) => item.id !== "flames");

  const handleFeaturePress = (item: FeatureItem) => {
    router.push(toHref(item.route));
  };

  const shadowStyle = {
    shadowColor: isDark ? "#000000" : "#D77A9B",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: isDark ? 0.15 : 0.08,
    shadowRadius: 8,
    elevation: 3,
  };

  const renderFeatureCard = (item: FeatureItem) => (
    <TouchableOpacity
      key={item.id}
      activeOpacity={0.8}
      onPress={() => handleFeaturePress(item)}
      style={[
        shadowStyle,
        {
          backgroundColor: cardBg,
          borderColor,
        },
      ]}
      className="w-[48%] min-h-[142px] items-center justify-center rounded-[22px] border px-3 py-4"
    >
      <View
        style={{ backgroundColor: iconBg }}
        className="mb-3 h-[62px] w-[62px] items-center justify-center rounded-full"
      >
        {item.icon ? (
          <Image
            source={item.icon}
            resizeMode="contain"
            className="h-[42px] w-[42px]"
          />
        ) : (
          <Text className="text-[32px]">{item.emoji}</Text>
        )}
      </View>

      <Text
        style={{ color: titleColor }}
        className="text-center text-[13px] font-bold"
      >
        {item.title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1, backgroundColor: screenBg }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 30 }}
          className="px-5"
        >
          {/* Header Actions */}
          <View className="mt-3 flex-row items-center justify-between">
            <Text
              style={{ color: subtitleColor }}
              className="text-xs font-semibold tracking-[2px]"
            >
              LOVE FLAME
            </Text>

            <View className="flex-row gap-3">
              <TouchableOpacity
                onPress={() => router.push("/About")}
                activeOpacity={0.8}
                style={{ backgroundColor: cardBg, borderColor }}
                className="h-10 w-10 items-center justify-center rounded-xl border"
              >
                <Text
                  style={{ color: titleColor }}
                  className="text-lg font-bold"
                >
                  ?
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Brand */}
          <View className="mb-7 mt-6 items-center">
            <TouchableOpacity
              onPress={toggleTheme}
              activeOpacity={0.85}
              className="items-center"
            >
              <Image
                source={images.logo}
                resizeMode="contain"
                className="h-[82px] w-[82px]"
              />

              <Text
                style={{ color: titleColor }}
                className="mt-2 text-[30px] font-extrabold tracking-tight"
              >
                Love Flame
              </Text>
            </TouchableOpacity>

            <Text style={{ color: subtitleColor }} className="mt-1 text-sm">
              Discover the magic of love 💗
            </Text>
          </View>

          {/* Featured FLAMES Card */}
          {flames && (
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => handleFeaturePress(flames)}
              style={[
                shadowStyle,
                {
                  backgroundColor: isDark ? "#39202E" : "#FCE5ED",
                  borderColor: isDark ? "#704057" : "#F3C6D6",
                },
              ]}
              className="mb-7 overflow-hidden rounded-[24px] border p-5"
            >
              <View className="flex-row items-center justify-between">
                <View className="flex-1 pr-2">
                  <Text
                    style={{ color: titleColor }}
                    className="text-[22px] font-extrabold"
                  >
                    FLAMES 🔥
                  </Text>

                  <Text
                    style={{ color: subtitleColor }}
                    className="mt-2 text-[13px] leading-5"
                  >
                    Find out what your relationship holds with someone special.
                  </Text>

                  <View
                    style={{ backgroundColor: colors.textcolor }}
                    className="mt-4 self-start rounded-full px-5 py-2.5"
                  >
                    <Text className="text-xs font-bold text-white">
                      Try FLAMES →
                    </Text>
                  </View>
                </View>

                <Image
                  source={images.flamesimg}
                  resizeMode="contain"
                  className="h-[100px] w-[100px]"
                />
              </View>
            </TouchableOpacity>
          )}

          {/* Feature Heading */}
          <View className="mb-4 flex-row items-center justify-between">
            <View>
              <Text
                style={{ color: titleColor }}
                className="text-xl font-extrabold"
              >
                Explore Features
              </Text>

              <Text style={{ color: subtitleColor }} className="mt-1 text-lg">
                Little ways to celebrate your love
              </Text>
            </View>
          </View>

          {/* Feature Grid */}
          <View className="flex-row flex-wrap justify-between gap-y-4">
            {otherFeatures.map(renderFeatureCard)}
          </View>

          {/* Footer */}
          <Text
            style={{ color: subtitleColor }}
            className="mt-8 text-center text-sm"
          >
            Made with ❤️ by Jones J | Love Flame
          </Text>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
