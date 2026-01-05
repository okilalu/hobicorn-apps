import { LoadingWave } from "@/components";
import { useAuth } from "@/src/features/auth/useAuthHooks";
import { getAccessToken } from "@/src/helpers/tokenStorage";
import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";
import React, { useEffect, useState } from "react";
import OnBoarding from "./screens/onBoarding";

type AppState = "loading" | "onboarding" | "unauth" | "auth";

export default function App() {
  const [appState, setAppState] = useState<AppState>("loading");
  const { fetchCurrentUser, user } = useAuth();

  useEffect(() => {
    const initApp = async () => {
      try {
        const hasSeenOnboarding = await SecureStore.getItemAsync(
          "hasSeenStartScreen"
        );
        const token = await getAccessToken();

        if (!hasSeenOnboarding) {
          setAppState("onboarding");
          return;
        }
        console.log(token);

        if (!token) {
          setAppState("unauth");
          return;
        }

        setAppState("auth");
      } catch (err) {
        console.error("Init error:", err);
        setAppState("unauth");
      }
    };

    initApp();
  }, []);

  useEffect(() => {
    if (appState === "auth") {
      fetchCurrentUser();
    }
  }, [appState, fetchCurrentUser]);

  useEffect(() => {
    if (appState === "unauth") {
      router.replace("/(auth)/user");
    }
    if (appState === "auth" && user) {
      if (user.role === "ADMIN") {
        router.replace("/(admin)");
      } else {
        router.replace("/(user)");
      }
    }
  }, [appState, user]);
  if (appState === "loading") {
    return <LoadingWave />;
  }
  if (appState === "onboarding") {
    return (
      <OnBoarding
        onComplete={async () => {
          await SecureStore.setItemAsync("hasSeenStartScreen", "true");
          setAppState("unauth");
        }}
      />
    );
  }
  return <LoadingWave />;
}
