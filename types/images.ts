import { ImageSourcePropType } from "react-native";

type images = {
  [key: string]: ImageSourcePropType;
};

const images = {
  affention: require("@/assets/flames-img/affention.png"),
  enemy: require("@/assets/flames-img/enemy.png"),
  friends: require("@/assets/flames-img/friends.png"),
  lovers: require("@/assets/flames-img/lovers.png"),
  marriage: require("@/assets/flames-img/marriage.png"),
  siblings: require("@/assets/flames-img/siblings.png"),
  logo: require("@/assets/home-img/homelogo.png"),

  //   home page images
  nummatch: require("@/assets/home-img/nummatch.png"),
  namematch: require("@/assets/home-img/namematch.png"),
  thumbmatch: require("@/assets/home-img/thumbmatch.png"),
  flamesimg: require("@/assets/home-img/flamesimg.png"),
  lovequotes: require("@/assets/home-img/lovequotes.png"),
  birthdaymatch: require("@/assets/home-img/birthdaymatch.png"),
};

export default images;
