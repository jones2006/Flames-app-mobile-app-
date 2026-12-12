import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import * as Sharing from "expo-sharing";
import { useRef, useState } from "react";
import {
  Alert,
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

const QUESTIONS = [
  {
    question: "What's your ideal date?",
    options: [
      "Romantic dinner 🍷",
      "Movie night 🎬",
      "Long drive 🚗",
      "Adventure together 🌍",
    ],
  },
  {
    question: "What's your favourite way to spend time together?",
    options: [
      "Watching movies 🍿",
      "Talking for hours 💬",
      "Going outside 🌆",
      "Playing games 🎮",
    ],
  },
  {
    question: "What's the most important thing in a relationship?",
    options: ["Trust 🤝", "Love ❤️", "Communication 💬", "Understanding 🥰"],
  },
  {
    question: "What would make a perfect weekend?",
    options: [
      "Travelling together ✈️",
      "Staying at home 🏡",
      "Exploring new places 🗺️",
      "Spending time with friends 🎉",
    ],
  },
  {
    question: "Which gift would make you happiest?",
    options: [
      "A handwritten letter 💌",
      "A surprise trip 🎁",
      "Something handmade 🎨",
      "A special dinner 🍰",
    ],
  },
  {
    question: "How do you express your love?",
    options: [
      "Sweet words 💕",
      "Spending quality time ⏰",
      "Small surprises 🎀",
      "Caring actions 🫶",
    ],
  },
  {
    question: "What would you do after an argument?",
    options: [
      "Talk and solve it 💬",
      "Say sorry first ❤️",
      "Take some time to cool down 🌿",
      "Give a hug 🤗",
    ],
  },
  {
    question: "Which place would you choose for a vacation?",
    options: ["Beach 🏖️", "Mountains 🏔️", "City 🌃", "Countryside 🌳"],
  },
  {
    question: "What's your dream couple activity?",
    options: [
      "Cooking together 🍳",
      "Travelling together ✈️",
      "Watching sunsets 🌅",
      "Building something together 🏡",
    ],
  },
  {
    question: "What makes a relationship special?",
    options: [
      "Loyalty 💍",
      "Laughing together 😂",
      "Supporting each other 🤝",
      "Making memories 📸",
    ],
  },
];

type Phase = "names" | "player1" | "pass" | "player2" | "result";

export default function CoupleQuizScreen() {
  const router = useRouter();
  const { isDark } = useAppTheme();

  const viewShotRef = useRef<any>(null);

  const [phase, setPhase] = useState<Phase>("names");
  const [player1Name, setPlayer1Name] = useState("");
  const [player2Name, setPlayer2Name] = useState("");
  const [answers1, setAnswers1] = useState<number[]>([]);
  const [answers2, setAnswers2] = useState<number[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isSharing, setIsSharing] = useState(false);

  const bg = isDark ? colors.Darkbg : "#FFF8FA";
  const card = isDark ? "#211820" : "#FFFFFF";
  const text = isDark ? "#FFFFFF" : "#292329";
  const muted = isDark ? "#B9AAB2" : "#8D7D85";
  const border = isDark ? "#382832" : "#F2DCE4";
  const pink = "#FF4787";
  const softPink = isDark ? "#38202D" : "#FFE4ED";

  const activePlayer = phase === "player1" ? player1Name : player2Name;
  const currentAnswers = phase === "player1" ? answers1 : answers2;
  const selectedAnswer = currentAnswers[currentQuestion];

  const matchingAnswers = answers1.filter(
    (answer, index) => answer === answers2[index],
  ).length;

  const percentage = matchingAnswers * 10;

  const getResult = () => {
    if (percentage === 100) return "Perfect Soulmates! 💍";
    if (percentage >= 80) return "Made for Each Other! 💕";
    if (percentage >= 60) return "Beautiful Connection! 🥰";
    if (percentage >= 40) return "A Lovely Bond! 💗";
    if (percentage >= 20) return "Opposites Attract! ✨";
    return "Still Discovering Each Other! ❤️";
  };

  const startQuiz = () => {
    if (!player1Name.trim() || !player2Name.trim()) {
      Alert.alert("Missing Names", "Please enter both players' names ❤️");
      return;
    }

    if (player1Name.trim().toLowerCase() === player2Name.trim().toLowerCase()) {
      Alert.alert("Invalid Names", "Please enter two different names.");
      return;
    }

    setPlayer1Name(player1Name.trim());
    setPlayer2Name(player2Name.trim());
    setAnswers1([]);
    setAnswers2([]);
    setCurrentQuestion(0);
    setPhase("player1");
  };

  const selectAnswer = (answerIndex: number) => {
    if (phase === "player1") {
      const updated = [...answers1];
      updated[currentQuestion] = answerIndex;
      setAnswers1(updated);
    } else {
      const updated = [...answers2];
      updated[currentQuestion] = answerIndex;
      setAnswers2(updated);
    }
  };

  const nextQuestion = () => {
    if (selectedAnswer === undefined) {
      Alert.alert("Choose an Answer", "Please select one option to continue.");
      return;
    }

    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion((previous) => previous + 1);
      return;
    }

    if (phase === "player1") {
      setCurrentQuestion(0);
      setPhase("pass");
    } else {
      setPhase("result");
    }
  };

  const startPlayer2 = () => {
    setCurrentQuestion(0);
    setPhase("player2");
  };

  const resetQuiz = () => {
    setPhase("names");
    setPlayer1Name("");
    setPlayer2Name("");
    setAnswers1([]);
    setAnswers2([]);
    setCurrentQuestion(0);
  };

  const shareResult = async () => {
    if (phase !== "result" || isSharing) return;

    try {
      setIsSharing(true);

      const available = await Sharing.isAvailableAsync();

      if (!available) {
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
        dialogTitle: "Share Couple Quiz Result",
        UTI: "public.png",
      });
    } catch (error) {
      console.log("Couple Quiz Share Error:", error);
      Alert.alert(
        "Share Failed",
        "Unable to share your result. Please try again.",
      );
    } finally {
      setIsSharing(false);
    }
  };

  const renderHeader = () => (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 28,
      }}
    >
      <TouchableOpacity
        onPress={() => {
          if (phase === "names") {
            router.back();
          } else if (phase === "player1" || phase === "player2") {
            Alert.alert(
              "Exit Quiz?",
              "Your current quiz progress will be lost.",
              [
                { text: "Cancel", style: "cancel" },
                { text: "Exit", style: "destructive", onPress: resetQuiz },
              ],
            );
          } else {
            resetQuiz();
          }
        }}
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
        Couple Quiz
      </Text>

      <View style={{ width: 44 }} />
    </View>
  );

  const renderHero = () => (
    <View style={{ alignItems: "center", marginBottom: 28 }}>
      <View
        style={{
          width: 105,
          height: 105,
          borderRadius: 34,
          backgroundColor: softPink,
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 17,
        }}
      >
        <Text style={{ fontSize: 52 }}>💑</Text>
      </View>

      <Text
        style={{
          color: text,
          fontSize: 26,
          fontWeight: "800",
          textAlign: "center",
        }}
      >
        How Well Do You Know?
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
        Answer together and discover your{"\n"}fun connection! ❤️
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          padding: 20,
          paddingBottom: 40,
          flexGrow: 1,
        }}
      >
        {renderHeader()}

        {/* Names Screen */}
        {phase === "names" && (
          <>
            {renderHero()}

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
                  fontSize: 17,
                  fontWeight: "800",
                  marginBottom: 20,
                }}
              >
                Meet the Players 💕
              </Text>

              <Text style={{ color: muted, fontSize: 13, marginBottom: 8 }}>
                Player 1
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
                  marginBottom: 20,
                }}
              >
                <Ionicons name="person-outline" size={20} color={pink} />
                <TextInput
                  value={player1Name}
                  onChangeText={setPlayer1Name}
                  placeholder="Enter first player's name"
                  placeholderTextColor={muted}
                  style={{
                    flex: 1,
                    padding: 15,
                    color: text,
                    fontSize: 14,
                  }}
                  maxLength={25}
                />
              </View>

              <View style={{ alignItems: "center", marginBottom: 20 }}>
                <Text style={{ fontSize: 25 }}>❤️</Text>
              </View>

              <Text style={{ color: muted, fontSize: 13, marginBottom: 8 }}>
                Player 2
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
                  marginBottom: 24,
                }}
              >
                <Ionicons name="person-outline" size={20} color={pink} />
                <TextInput
                  value={player2Name}
                  onChangeText={setPlayer2Name}
                  placeholder="Enter second player's name"
                  placeholderTextColor={muted}
                  style={{
                    flex: 1,
                    padding: 15,
                    color: text,
                    fontSize: 14,
                  }}
                  maxLength={25}
                />
              </View>

              <TouchableOpacity
                onPress={startQuiz}
                activeOpacity={0.85}
                style={{
                  backgroundColor: pink,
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
                  Start Couple Quiz ❤️
                </Text>
              </TouchableOpacity>
            </View>

            <View
              style={{
                backgroundColor: softPink,
                padding: 17,
                borderRadius: 18,
                marginTop: 18,
              }}
            >
              <Text
                style={{
                  color: isDark ? "#FFFFFF" : "#8E2448",
                  fontSize: 13,
                  lineHeight: 21,
                  textAlign: "center",
                }}
              >
                💡 Both players answer the same 10 questions separately.
                Matching answers increase your score!
              </Text>
            </View>
          </>
        )}

        {/* Player Quiz */}
        {(phase === "player1" || phase === "player2") && (
          <>
            <View
              style={{
                backgroundColor: card,
                borderRadius: 20,
                borderWidth: 1,
                borderColor: border,
                padding: 18,
                marginBottom: 20,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Text style={{ color: pink, fontWeight: "800", fontSize: 14 }}>
                  {activePlayer}'s Turn
                </Text>

                <Text style={{ color: muted, fontSize: 12 }}>
                  {currentQuestion + 1} / {QUESTIONS.length}
                </Text>
              </View>

              <View
                style={{
                  height: 7,
                  backgroundColor: border,
                  borderRadius: 10,
                  marginTop: 15,
                  overflow: "hidden",
                }}
              >
                <View
                  style={{
                    height: "100%",
                    width: `${((currentQuestion + 1) / QUESTIONS.length) * 100}%`,
                    backgroundColor: pink,
                    borderRadius: 10,
                  }}
                />
              </View>
            </View>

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
                  color: muted,
                  fontSize: 12,
                  fontWeight: "700",
                  marginBottom: 12,
                }}
              >
                QUESTION {currentQuestion + 1}
              </Text>

              <Text
                style={{
                  color: text,
                  fontSize: 21,
                  fontWeight: "800",
                  lineHeight: 30,
                  marginBottom: 25,
                }}
              >
                {QUESTIONS[currentQuestion].question}
              </Text>

              {QUESTIONS[currentQuestion].options.map((option, index) => {
                const isSelected = selectedAnswer === index;

                return (
                  <TouchableOpacity
                    key={index}
                    onPress={() => selectAnswer(index)}
                    activeOpacity={0.8}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      padding: 16,
                      borderRadius: 15,
                      borderWidth: 1.5,
                      borderColor: isSelected ? pink : border,
                      backgroundColor: isSelected ? softPink : bg,
                      marginBottom: 12,
                    }}
                  >
                    <View
                      style={{
                        width: 25,
                        height: 25,
                        borderRadius: 13,
                        borderWidth: 1.5,
                        borderColor: isSelected ? pink : muted,
                        backgroundColor: isSelected ? pink : "transparent",
                        alignItems: "center",
                        justifyContent: "center",
                        marginRight: 12,
                      }}
                    >
                      {isSelected && (
                        <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                      )}
                    </View>

                    <Text
                      style={{
                        flex: 1,
                        color: text,
                        fontSize: 14,
                        fontWeight: isSelected ? "800" : "500",
                      }}
                    >
                      {option}
                    </Text>
                  </TouchableOpacity>
                );
              })}

              <TouchableOpacity
                onPress={nextQuestion}
                activeOpacity={0.85}
                style={{
                  backgroundColor: pink,
                  padding: 17,
                  borderRadius: 16,
                  alignItems: "center",
                  marginTop: 10,
                }}
              >
                <Text
                  style={{
                    color: "#FFFFFF",
                    fontSize: 16,
                    fontWeight: "800",
                  }}
                >
                  {currentQuestion === QUESTIONS.length - 1
                    ? phase === "player1"
                      ? "Finish & Pass Phone ❤️"
                      : "See Our Result ❤️"
                    : "Next Question →"}
                </Text>
              </TouchableOpacity>
            </View>
          </>
        )}

        {/* Pass Phone Screen */}
        {phase === "pass" && (
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: card,
              borderRadius: 25,
              borderWidth: 1,
              borderColor: border,
              padding: 28,
              marginTop: 20,
            }}
          >
            <View
              style={{
                width: 100,
                height: 100,
                borderRadius: 32,
                backgroundColor: softPink,
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 25,
              }}
            >
              <Text style={{ fontSize: 48 }}>📱</Text>
            </View>

            <Text
              style={{
                color: text,
                fontSize: 24,
                fontWeight: "900",
                textAlign: "center",
              }}
            >
              Your Turn is Over!
            </Text>

            <Text
              style={{
                color: muted,
                fontSize: 14,
                textAlign: "center",
                lineHeight: 23,
                marginTop: 14,
              }}
            >
              Great job, {player1Name}! ❤️{"\n\n"}
              Now pass the phone to{" "}
              <Text style={{ color: pink, fontWeight: "800" }}>
                {player2Name}
              </Text>{" "}
              without showing your answers.
            </Text>

            <TouchableOpacity
              onPress={startPlayer2}
              activeOpacity={0.85}
              style={{
                backgroundColor: pink,
                padding: 17,
                borderRadius: 16,
                alignItems: "center",
                width: "100%",
                marginTop: 30,
              }}
            >
              <Text
                style={{
                  color: "#FFFFFF",
                  fontSize: 16,
                  fontWeight: "800",
                }}
              >
                Start {player2Name}'s Quiz ❤️
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Result Screen */}
        {phase === "result" && (
          <>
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
                borderRadius: 25,
              }}
            >
              <View
                style={{
                  backgroundColor: card,
                  borderRadius: 25,
                  padding: 24,
                  alignItems: "center",
                  borderWidth: 1,
                  borderColor: border,
                }}
              >
                <Text
                  style={{
                    color: pink,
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
                    letterSpacing: 1,
                    marginTop: 15,
                  }}
                >
                  COUPLE QUIZ RESULT
                </Text>

                <Text
                  style={{
                    color: text,
                    fontSize: 21,
                    fontWeight: "800",
                    textAlign: "center",
                    marginTop: 25,
                  }}
                >
                  {player1Name} ❤️ {player2Name}
                </Text>

                <View
                  style={{
                    width: 155,
                    height: 155,
                    borderRadius: 80,
                    borderWidth: 10,
                    borderColor: pink,
                    backgroundColor: softPink,
                    alignItems: "center",
                    justifyContent: "center",
                    marginVertical: 25,
                  }}
                >
                  <Text
                    style={{
                      color: pink,
                      fontSize: 39,
                      fontWeight: "900",
                    }}
                  >
                    {percentage}%
                  </Text>
                  <Text
                    style={{
                      color: isDark ? "#FFFFFF" : "#8E2448",
                      fontSize: 11,
                      fontWeight: "700",
                    }}
                  >
                    MATCH
                  </Text>
                </View>

                <Text
                  style={{
                    color: pink,
                    fontSize: 21,
                    fontWeight: "900",
                    textAlign: "center",
                  }}
                >
                  {getResult()}
                </Text>

                <Text
                  style={{
                    color: muted,
                    fontSize: 13,
                    marginTop: 15,
                    textAlign: "center",
                    lineHeight: 21,
                  }}
                >
                  You matched {matchingAnswers} out of {QUESTIONS.length}{" "}
                  answers!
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
                    color: pink,
                    fontSize: 12,
                    fontWeight: "800",
                  }}
                >
                  MADE WITH ❤️ USING LOVE FLAME
                </Text>

                <Text
                  style={{
                    color: muted,
                    fontSize: 10,
                    marginTop: 12,
                    textAlign: "center",
                  }}
                >
                  Just for fun! Celebrate your unique connection.
                </Text>
              </View>
            </ViewShot>

            {/* Result Actions */}
            <View
              style={{
                flexDirection: "row",
                gap: 12,
                marginTop: 22,
              }}
            >
              <TouchableOpacity
                onPress={resetQuiz}
                style={{
                  flex: 1,
                  padding: 15,
                  borderRadius: 15,
                  borderWidth: 1,
                  borderColor: border,
                  alignItems: "center",
                  backgroundColor: card,
                }}
              >
                <Text style={{ color: text, fontWeight: "800" }}>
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
                  borderRadius: 15,
                  backgroundColor: pink,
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
                <Text style={{ color: "#FFFFFF", fontWeight: "800" }}>
                  {isSharing ? "Preparing..." : "Share Image"}
                </Text>
              </TouchableOpacity>
            </View>
          </>
        )}

        <Text
          style={{
            color: muted,
            fontSize: 13,
            textAlign: "center",
            marginTop: 28,
          }}
        >
          Made with ❤️ for fun and entertainment
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
