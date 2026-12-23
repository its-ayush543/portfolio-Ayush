import { shareImage } from "@/lib/share-image";

export const alt =
  "Ayush. I test banking software. 200+ test cases, 70+ defects raised.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return shareImage(
    "Junior Analyst at FNZ",
    ["I’m Ayush.", "I test banking software."],
    "200+ test cases, 70+ defects raised"
  );
}
