import type { Href } from "expo-router";
import type { ImageSourcePropType } from "react-native";
import images from "../types/images";

export type FeatureId =
  | "flames"
  | "thumb"
  | "name"
  | "birthday"
  | "number"
  | "quotes"
  | "couple-quiz";

export type AppRoute =
  | "/Flames"
  | "/thumbmatch"
  | "/namematch"
  | "/birthdaymatch"
  | "/numbermatch"
  | "/lovequotes"
  | "/couplequiz"
  | "/About";

export type FeatureItem = {
  id: FeatureId;
  title: string;
  emoji: string;
  route: AppRoute;
  icon?: ImageSourcePropType;
};

export const FEATURES: FeatureItem[] = [
  {
    id: "flames",
    title: "FLAMES",
    emoji: "🔥",
    route: "/Flames",
    icon: images.flamesimg,
  },
  {
    id: "thumb",
    title: "Thumb Match",
    emoji: "👍",
    route: "/thumbmatch",
    icon: images.thumbmatch,
  },
  {
    id: "name",
    title: "Name Match",
    emoji: "💗",
    route: "/namematch",
    icon: images.namematch,
  },
  {
    id: "birthday",
    title: "Birthday Match",
    emoji: "🎂",
    route: "/birthdaymatch",
    icon: images.birthdaymatch,
  },
  {
    id: "number",
    title: "Number Match",
    emoji: "🔢",
    route: "/numbermatch",
    icon: images.nummatch,
  },
  {
    id: "quotes",
    title: "Love Quotes",
    emoji: "💌",
    route: "/lovequotes",
    icon: images.lovequotes,
  },
  {
    id: "couple-quiz",
    title: "Couple Quiz",
    emoji: "🧩",
    route: "/couplequiz",
  },
];

export const toHref = (route: AppRoute): Href => route as Href;
