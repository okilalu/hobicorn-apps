import { Event } from "@/src/features/event/eventTypes";
import { Image } from "expo-image";
import { router } from "expo-router";
import React from "react";
import { Pressable, Text, View } from "react-native";
import { Calendar1, Clock } from "../icons";
import Building3 from "../icons/Building3";
// export interface CustomCardProps {
//   id: number;
//   name: string;
//   description: string;
//   date: string;
//   owner: string;
//   participant: number;
//   level: string;
//   cost: number;
//   image: string;
// }
interface Props {
  item: Event;
}
export default function CustomCard({ item }: Props) {
  const formatDate = (date: Date) =>
    new Date(date).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const formatTime = (date: Date) =>
    new Date(date).toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: "/screens/event/[id]",
          params: { id: item.id },
        })
      }
      className="bg-white rounded-2xl mb-4 overflow-hidden active:opacity-90"
    >
      <View className="relative h-48">
        <Image
          source={{
            uri: "https://media.istockphoto.com/id/2170616055/photo/asian-chinese-boy-studies-in-elementary-school-classroom-with-classmate.webp?a=1&b=1&s=612x612&w=0&k=20&c=CujvghPdZc1XxPWPmBdCBMvujmw5J9lRAK-FDUSSrqE=",
          }}
          style={{ width: "100%", height: "100%", borderRadius: 5 }}
          contentFit="cover"
        />
        <View className="absolute top-3 right-3 bg-white/90 px-3 py-1 rounded-full">
          <Text className="text-xs font-inter-semibold text-gray-800">
            {item.status}
          </Text>
        </View>
      </View>

      <View className="px-2 pt-3 pb-4 gap-2">
        <Text
          numberOfLines={2}
          className="font-inter-semibold text-base text-gray-900"
        >
          {item.name}
        </Text>
        <View className="flex-row items-center gap-1">
          <Clock size={14} color="#6b7280" />
          <Text className="text-xs text-gray-500 font-inter">
            {formatDate(item.startTime)} • {formatTime(item.startTime)}
          </Text>
        </View>

        <View className="flex-row items-center gap-4">
          <View className="flex-row items-center gap-1">
            <Calendar1 size={14} color="#6b7280" />
            <Text className="text-xs text-gray-500 font-inter">
              {item.category}
            </Text>
          </View>

          <View className="flex-row items-center gap-1">
            <Building3 size={14} color="#6b7280" />
            <Text className="text-xs text-gray-500 font-inter">
              {item.field}
            </Text>
          </View>
        </View>

        <Text
          numberOfLines={2}
          lineBreakMode="tail"
          className="text-sm text-gray-600 font-inter leading-relaxed px-0.5"
        >
          {item.description}
        </Text>
      </View>
    </Pressable>
  );
}
