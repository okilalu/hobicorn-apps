// import { CustomButton } from "@/components";
import React from "react";
import { Pressable, Text, View } from "react-native";

interface Props {
  onComplete: () => void;
}

export default function OnBoarding({ onComplete }: Props) {
  return (
    <View className="flex-1 pt-24 px-6 pb-6">
      <Text className="text-3xl font-inter-bold mb-3">Hobbies & Interest</Text>
      <Text className="font-semibold text-gray-500 mb-4 font-inter-semibold">
        We are at the final stage, pick up 5
      </Text>

      <Pressable
        className="bg-custom-light-green-2 rounded-2xl py-2"
        onPress={onComplete}
      >
        <Text className="text-center text-white">Continue</Text>
      </Pressable>
    </View>
  );
}
