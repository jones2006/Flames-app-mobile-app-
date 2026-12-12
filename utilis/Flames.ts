export type FlamesResult =
  | "Friends"
  | "Love"
  | "Affection"
  | "Marriage"
  | "Enemies"
  | "Siblings";

export function calculateFlames(name1: string, name2: string): FlamesResult {
  const first = name1.toLowerCase().replace(/\s/g, "");
  const second = name2.toLowerCase().replace(/\s/g, "");

  const name1Array = first.split("");
  const name2Array = second.split("");

  for (let i = 0; i < name1Array.length; i++) {
    const index = name2Array.indexOf(name1Array[i]);

    if (index !== -1) {
      name1Array.splice(i, 1);
      name2Array.splice(index, 1);
      i--;
    }
  }

  const count = Math.max(name1Array.length + name2Array.length, 1);

  const flames = ["F", "L", "A", "M", "E", "S"];
  let index = 0;

  while (flames.length > 1) {
    index = (index + count - 1) % flames.length;
    flames.splice(index, 1);
  }

  const resultMap: Record<string, FlamesResult> = {
    F: "Friends",
    L: "Love",
    A: "Affection",
    M: "Marriage",
    E: "Enemies",
    S: "Siblings",
  };

  return resultMap[flames[0]];
}

export default calculateFlames;
