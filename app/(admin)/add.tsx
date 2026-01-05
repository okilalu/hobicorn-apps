import CustomInput from "@/components/admin/add/CustomForm";
import { Add, Notification } from "@/components/icons";
import { ThemedView } from "@/components/themed-view";
import React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

export default function TabTwoScreen() {
  const actions = [
    {
      id: "notification",
      icon: Notification,
      onPress: () => console.log("Notification clicked"),
    },
  ];
  return (
    <ThemedView className="flex-1">
      <View className="flex-1 pt-16 px-4">
        <View className="flex-row items-center justify-between mb-2">
          <Text className="font-inter-semibold text-gray-700 text-lg">
            Add Event
          </Text>
          <View className="flex-row gap-2">
            {actions.map((item) => {
              const Icon = item.icon;
              return (
                <Pressable
                  className="bg-gray-50 p-2 rounded-xl"
                  key={item.id}
                  onPress={item.onPress}
                >
                  <Icon size={20} color="#6b7280" />
                </Pressable>
              );
            })}
          </View>
        </View>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View className="bg-gray-100 rounded-2xl mx-4 mt-10 py-10 items-center justify-center">
            <Pressable
              onPress={() => console.log("press")}
              className="items-center justify-center bg-white rounded-2xl w-44 h-32 border border-dashed border-gray-300 active:opacity-80"
            >
              <Add size={36} color="#6b7280" />
              <Text className="mt-2 text-xs text-gray-500 font-inter">
                Add image
              </Text>
            </Pressable>
          </View>

          <CustomInput />
        </ScrollView>
      </View>
    </ThemedView>
  );
}
