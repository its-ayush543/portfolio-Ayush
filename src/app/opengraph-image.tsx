import { shareImage } from "@/lib/share-image";

export const alt = "Ayush. I test banking software. Try to break this form.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return shareImage(
    "Ayush, Junior Analyst at FNZ",
    ["I test banking", "software. Try to", "break this form."],
    "Refused: insufficient funds"
  );
}
