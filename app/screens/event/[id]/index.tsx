import { ArrowLeft, Calendar1 } from "@/components/icons";
import Building3 from "@/components/icons/Building3";
import { ThemedView } from "@/components/themed-view";
import { useEvent } from "@/src/features/event/useEventHooks";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect } from "react";
import { Pressable, Text, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

function Section({ title, children }: SectionProps) {
  return (
    <View className="gap-1">
      <Text className="font-inter-semibold text-sm text-gray-900">{title}</Text>
      <Text className="text-gray-600 font-inter text-sm leading-relaxed text-justify">
        {children}
      </Text>
    </View>
  );
}

export default function DetailEvent() {
  const { id } = useLocalSearchParams();
  const { getById, event } = useEvent();

  useEffect(() => {
    getById(String(id));
  }, [id]);

  return (
    <ThemedView className="flex-1">
      <View className="flex-1 pt-16 px-4">
        <View className="flex-row items-center justify-between pb-6">
          <Pressable onPress={() => router.back()} className="">
            <ArrowLeft color="#0f0f0f" />
          </Pressable>
          <Text className="font-inter-semibold text-lg">Detail Event</Text>
          <View />
        </View>
        <ScrollView className="">
          <View className="pb-3">
            <View className="relative h-56">
              <Image
                source={{
                  uri: "https://media.istockphoto.com/id/2170616055/photo/asian-chinese-boy-studies-in-elementary-school-classroom-with-classmate.webp?a=1&b=1&s=612x612&w=0&k=20&c=CujvghPdZc1XxPWPmBdCBMvujmw5J9lRAK-FDUSSrqE=",
                }}
                style={{ width: "100%", height: "100%", borderRadius: 5 }}
                contentFit="cover"
              />
            </View>
            <View className="ml-2 pt-3 gap-2">
              <View className="flex-row items-center gap-3">
                <Text className="font-inter-semibold text-xl text-gray-900">
                  {event?.name}
                </Text>

                <View className=" bg-gray-100 px-3 py-0.5 rounded-full ">
                  <Text className="text-xs font-inter-semibold text-gray-800">
                    {event?.status}
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center gap-4">
                <View className="flex-row items-center gap-1">
                  <Calendar1 size={14} color="#6b7280" />
                  <Text className="text-xs text-gray-500 font-inter">
                    {event?.category}
                  </Text>
                </View>

                <View className="flex-row items-center gap-1">
                  <Building3 size={14} color="#6b7280" />
                  <Text className="text-xs text-gray-500 font-inter">
                    {event?.field}
                  </Text>
                </View>
              </View>

              <View className="mt-4 gap-3">
                <Section title="Deskripsi Event">{event?.description}</Section>

                <Section title="Benefit">{event?.description}</Section>

                <Section title="Syarat Peserta">{event?.description}</Section>

                <Section title="Timeline">{event?.description}</Section>

                <Section title="Kontak / Info">{event?.description}</Section>
              </View>
            </View>
          </View>

          <View className="px-4 my-8 gap-3">
            <Pressable
              onPress={() => router.push({ pathname: "/screens/register" })}
              className="bg-custom-light-green-2 py-3 rounded-2xl"
            >
              <Text className="text-center text-white font-inter-semibold">
                Daftar Sekarang
              </Text>
            </Pressable>

            <View className="flex-row gap-3">
              <Pressable
                onPress={() =>
                  router.push({ pathname: "/screens/leaderbord/[id]" })
                }
                className="flex-1 border border-gray-300 py-3 rounded-2xl"
              >
                <Text className="text-center font-inter-semibold text-sm">
                  Hasil Olimpiade
                </Text>
              </Pressable>

              <Pressable
                onPress={() =>
                  router.push({ pathname: "/screens/groupRegister" })
                }
                className="flex-1 border border-gray-300 py-3 rounded-2xl"
              >
                <Text className="text-center font-inter-semibold text-sm">
                  Group
                </Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </View>
    </ThemedView>
  );
}
