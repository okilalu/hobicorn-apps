import React from "react";
import { Text, View } from "react-native";

interface SectionProps {
  title: string;
  children: React.ReactNode;
}
export default function CustomSection({ title, children }: SectionProps) {
  return (
    <View className="gap-1">
      <Text className="font-inter-semibold text-sm text-gray-900">{title}</Text>
      <Text className="text-gray-600 font-inter text-sm leading-relaxed text-justify">
        {children}
      </Text>
    </View>
  );
}
