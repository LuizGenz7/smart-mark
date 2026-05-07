import Onboarding from "react-native-onboarding-swiper";
import { View } from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function OnboardingScreen() {
  const router = useRouter();

  const finish = async () => {
    try {
      await AsyncStorage.setItem("hasSeenOnboarding", "true");

      // IMPORTANT: delay prevents crash in onboarding swiper internals
      setTimeout(() => {
        router.replace("auth");
      }, 100);
    } catch (e) {
      router.replace("auth");
    }
  };

  return (
    <Onboarding
      onSkip={() => finish()}
      onDone={() => finish()}
      pages={[
        {
          backgroundColor: "#0f172a",
          image: <View />,
          title: "Welcome",
          subtitle: "Smart Mark helps you track attendance easily",
        },
        {
          backgroundColor: "#0f172a",
          image: <View />,
          title: "Fast Marking",
          subtitle: "Mark pupils in seconds",
        },
        {
          backgroundColor: "#0f172a",
          image: <View />,
          title: "Reports",
          subtitle: "Get instant performance reports",
        },
      ]}
    />
  );
}