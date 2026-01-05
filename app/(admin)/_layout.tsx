import { Tabs } from "expo-router";
import React from "react";

import { HapticTab } from "@/components/haptic-tab";
import { Add, Home, User } from "@/components/icons";
import { useColorScheme } from "@/src/hooks/use-color-scheme";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarActiveTintColor: "#51BC86",
        tabBarInactiveTintColor: "gray",
        tabBarStyle: {
          paddingTop: 5,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <Home
              size={25}
              color={color}
              variant={focused ? "bulk" : "linear"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="add"
        options={{
          title: "Events",
          tabBarIcon: ({ color, focused }) => (
            <Add
              size={25}
              color={color}
              variant={focused ? "bulk" : "linear"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, focused }) => (
            <User
              size={25}
              color={color}
              variant={focused ? "bulk" : "linear"}
            />
          ),
        }}
      />
    </Tabs>
  );
}
