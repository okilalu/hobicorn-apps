import { LoadingWave } from "@/components";
import { getAccessToken } from "@/src/helpers/tokenStorage";
import { router } from "expo-router";
import * as SecureStore from "expo-secure-store";
import React, { useEffect, useState } from "react";
import OnBoarding from "./screens/onBoarding";

type AppState = "loading" | "onboarding" | "unauth" | "auth";

export default function App() {
  const [appState, setAppState] = useState<AppState>("loading");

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
    if (appState === "unauth") {
      router.replace("/(auth)/user");
    }
    if (appState === "auth") {
      router.replace("/(user)");
    }
  }, [appState]);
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
