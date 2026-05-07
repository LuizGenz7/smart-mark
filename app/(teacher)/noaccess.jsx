import React, { useEffect } from "react";
import { useRouter } from "expo-router";

import useTheme from "@/stores/theme";
import useAccessStore from "@/stores/checkAccess";
import useAuth from "@/stores/auth";
import Base from "@/components/Base";

const NoAccess = () => {
  const isDark = useTheme((s) => s.isDark);
  const router = useRouter();
  const logout = useAuth(s => s.logout);

  const { isOverdue, isDeactivated, loading } = useAccessStore();

  // 🔥 allow access if everything is OK
  useEffect(() => {
    if (loading) return;

    if (isOverdue === false && isDeactivated === false) {
      router.replace("/(teacher)");
    }
  }, [isOverdue, isDeactivated, loading, router]);

  // ⏳ LOADING STATE
  if (loading || isOverdue === null) {
    return (
      <Base
        isDark={isDark}
        icon="sync-outline"
        title="Checking Access"
        message={"Please wait while we verify your school access."}
        badge="System Check"
      />
    );
  }

  // 💰 PAYMENT OVERDUE
  if (isOverdue || isDeactivated) {
    return (
      <Base
        btn
        action={ async () => await logout()}
        isDark={isDark}
        icon="alert-circle-outline"
        title="Payment Required"
        message={
          "Your school subscription payment is overdue.\nPlease contact your school administrator to complete payment to the system administrator."
        }
        badge="Subscription Expired"
      />
    );
  }

  return null;
};

/* ---------------- UI BASE ---------------- */

export default NoAccess;
