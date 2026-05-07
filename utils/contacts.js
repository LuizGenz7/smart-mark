import useToast from "@/stores/toast";
import { Linking } from "react-native";

const phone = "260962063468";
const email = "genzlewis@gmail.com";

// ✅ keep EXACT same toast usage
const toast = useToast((s) => s.show);

/* ================= WHATSAPP ================= */
export const sendWhatsApp = async (phone) => {
  try {
    const message = "Hello, I would love to support you.";

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    const supported = await Linking.canOpenURL(url);

    if (supported) {
      await Linking.openURL(url);
      return;
    }

    // 🔁 fallback attempt (direct app scheme)
    const fallbackUrl = `whatsapp://send?phone=${phone}&text=${encodeURIComponent(message)}`;

    const fallbackSupported = await Linking.canOpenURL(fallbackUrl);

    if (fallbackSupported) {
      await Linking.openURL(fallbackUrl);
    } else {
      toast("WhatsApp (Messenger/Business) not available", "error");
    }
  } catch (error) {
    toast("Unable to open WhatsApp", "error");
  }
};

/* ================= PHONE CALL ================= */

export const makeCall = async () => {
  const url = `tel:${phone}`;

  try {
    const supported = await Linking.canOpenURL(url);

    if (supported) {
      await Linking.openURL(url);
    } else {
      await Linking.openURL(url);
    }
  } catch (error) {
    try {
      await Linking.openURL(url);
    } catch (err) {
      toast("Unable to open dialer", "error");
    }
  }
};

/* ================= EMAIL ================= */

export const sendEmail = async () => {
  try {
    const subject = "Support Request";
    const body = "Hello, I would love to support you.";

    const url = `mailto:${email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    const supported = await Linking.canOpenURL(url);

    if (supported) {
      await Linking.openURL(url);
    } else {
      toast("No email app found", "error");
    }
  } catch (error) {
    toast("Unable to open email", "error");
  }
};