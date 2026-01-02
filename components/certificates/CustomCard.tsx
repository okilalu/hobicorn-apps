import { Image } from "expo-image";
import { router } from "expo-router";
import React from "react";
import { Pressable, Text, View } from "react-native";
import { ArrowRight2 } from "../icons";
import Building3 from "../icons/Building3";

export interface CustomCardProps {
  id: number;
  image: string;
  name: string;
  certId: string;
  level: string;
  category: string;
  result: string;
}
interface Props {
  item: CustomCardProps;
}

const resultBadgeStyle = (result: string) => {
  const normalized = result.toLowerCase();

  if (normalized.includes("juara 1")) {
    return {
      bg: "bg-yellow-200",
      text: "text-yellow-900",
    };
  }

  if (normalized.includes("juara 2")) {
    return {
      bg: "bg-gray-200",
      text: "text-gray-900",
    };
  }

  if (normalized.includes("juara 3")) {
    return {
      bg: "bg-orange-200",
      text: "text-orange-900",
    };
  }

  return {
    bg: "bg-blue-100",
    text: "text-blue-900",
  };
};

export default function CustomCard({ item }: Props) {
  const badge = resultBadgeStyle(item.result);
  return (
    <View className="bg-white rounded-2xl px-3 py-3 mt-4 mb-5">
      <View className="flex-row items-center gap-4">
        <Image
          source={{
            uri:
              item.image ??
              "https://plus.unsplash.com/premium_photo-1682089892133-556bde898f2c?w=600",
          }}
          style={{ width: 72, height: 72, borderRadius: 36 }}
          contentFit="cover"
        />
        <View className="flex-1 gap-1">
          <View className="flex-row justify-between">
            <Text className="font-inter-semibold text-sm text-gray-900 leading-tight">
              {item.name}
            </Text>
            <Text className="font-inter text-[10px] text-gray-400 tracking-wide">
              {item.certId}
            </Text>
          </View>
          <View className="flex-row gap-1">
            <View className="flex-row items-center gap-1">
              <Building3 size={14} color="#111827" />
              <Text className="text-[11px] text-gray-500 font-inter">
                {item.level}
              </Text>
            </View>
            <Text className="text-[11px] text-gray-500 font-inter">
              • {item.category}
            </Text>
          </View>
          <View className="flex-row gap-2">
            <View
              className={`mt-2 px-3 rounded-full ${badge.bg} border border-black/5`}
            >
              <Text className={`text-[11px] font-inter-semibold ${badge.text}`}>
                {item.result}
              </Text>
            </View>

            <View className="bg-custom-light-teal-1 px-3  mt-2 rounded-full border border-black/5 flex-row items-center gap-1">
              <Text className="text-xs font-inter-semibold text-gray-900">
                3.97
              </Text>
              <Text className="text-xs text-gray-400">GPA</Text>
            </View>
            <View className=" bg-custom-light-red-1 rounded-full border border-black/5 px-3 mt-2 flex-row items-center gap-1">
              <Text className="text-xs font-inter-semibold text-gray-900">
                2025
              </Text>
              <Text className="text-xs text-gray-400">Year</Text>
            </View>
          </View>
          <Pressable
            onPress={() =>
              router.push({
                pathname: "/screens/certificate/[id]",
                params: { id: item.id },
              })
            }
            className="bg-gray-100 self-start mt-1 px-3 py-1 rounded-full"
          >
            <View className="flex-row items-center gap-1 ml-1">
              <Text className="text-xs font-inter text-gray-700">
                See Details
              </Text>
              <ArrowRight2 size={10} color="#111827" />
            </View>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
