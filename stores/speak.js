import * as Speech from "expo-speech";

export const speak = (text = "") => {
  if (!text.trim()) return;

  Speech.stop(); // optional: stops previous speech
  Speech.speak(text);
};

export const speakWithDelay = (title, message, delay = 1000) => {
  Speech.stop();

  Speech.speak(title);

  setTimeout(() => {
    Speech.speak(message, { rate: 1.0});
  }, delay);
};