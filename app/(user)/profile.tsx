import {
  ArrowRight2,
  Clock,
  Location,
  Medal,
  Setting,
  User,
} from "@/components/icons";
import { ThemedView } from "@/components/themed-view";
import { useAuth } from "@/src/features/auth/useAuthHooks";
import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useEffect } from "react";
import { Pressable, Text, View } from "react-native";

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

function Section({ title, children }: SectionProps) {
  return (
    <View className="gap-1">
      <Text className="font-inter-semibold text-xs text-gray-900">{title}</Text>
      <Text className="text-gray-600 font-inter text-sm leading-relaxed text-justify">
        {children}
      </Text>
    </View>
  );
}

export default function TabFourScreen() {
  const { fetchCurrentUser, logoutUser, user } = useAuth();

  useEffect(() => {
    fetchCurrentUser();
  }, [fetchCurrentUser]);

  const handleLogout = async () => {
    await logoutUser();
    router.replace("/(auth)/user");
  };

  return (
    <ThemedView className="flex-1">
      <View className="flex-1 pt-16 px-4">
        <Text className="text-center font-inter-semibold text-xl">Profile</Text>
        <View className="items-center gap-2 pt-16">
          <Image
            source={{
              uri: "https://plus.unsplash.com/premium_photo-1682089892133-556bde898f2c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmlsZSUyMHN0dWRlbnR8ZW58MHx8MHx8fDA%3D",
            }}
            style={{ width: 100, height: 100, borderRadius: 100 }}
          />
          <View className="items-center gap-1">
            <Text className="font-inter-semibold text-gray-600">
              {user?.email}
            </Text>
            <Text className="text-xs font-inter text-gray-600">
              {user?.role}
            </Text>
          </View>
        </View>
        <View className="flex-row items-center mt-5 gap-5 bg-gray-50 self-center p-3 rounded-xl">
          <View className="gap-1 bg-gray-100 p-2 rounded-xl">
            <Text className="font-inter-semibold text-xs">AVG. Rating</Text>
            <View className="flex-row items-center gap-2">
              <Clock size={14} color="#6b7280" />
              <Text className="font-inter text-xs">4.0</Text>
            </View>
          </View>
          <View className="gap-1 bg-gray-100 p-2 rounded-xl">
            <Text className="font-inter-semibold text-xs">
              Total Competitions
            </Text>
            <View className="flex-row items-center gap-2">
              <Clock size={14} color="#6b7280" />
              <Text className="font-inter text-xs">10</Text>
            </View>
          </View>
          <View className="gap-1 bg-gray-100 p-2 rounded-xl">
            <Text className="font-inter-semibold text-xs">
              Total Certificates
            </Text>
            <View className="flex-row item gap-2">
              <Medal size={14} color="#6b7280" />
              <Text className="font-inter text-xs">10</Text>
            </View>
          </View>
        </View>
        <View className="mt-4 gap-3">
          <Section title="General">
            <View className="gap-7 px-4">
              <View className="flex-row items-center justify-between mt-5 w-full">
                <View className="flex-row gap-2">
                  <User size={20} color="#6b7280" />
                  <Text className="font-inter text-gray-600">
                    Profile Setting
                  </Text>
                </View>
                <ArrowRight2 size={17} color="#6b7280" />
              </View>
              <View className="flex-row items-center justify-between gap-2 w-full">
                <View className="flex-row gap-2">
                  <Location size={20} color="#6b7280" />
                  <Text className="font-inter text-gray-600">Location</Text>
                </View>
                <ArrowRight2 size={17} color="#6b7280" />
              </View>
              <View className="flex-row items-center justify-between gap-2 w-full">
                <View className="flex-row gap-2">
                  <Setting size={20} color="#6b7280" />
                  <Text className="font-inter text-gray-600">Manage</Text>
                </View>
                <ArrowRight2 size={17} color="#6b7280" />
              </View>
            </View>
          </Section>
        </View>
        <View className="flex-1 items-end justify-end pb-6">
          <Pressable
            onPress={() => handleLogout()}
            className=" bg-custom-light-red-1 self-center w-full rounded-full py-2"
          >
            <Text className="text-center">Log Out</Text>
          </Pressable>
        </View>
      </View>
    </ThemedView>
  );
}
