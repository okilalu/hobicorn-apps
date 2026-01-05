import { FlatList, Pressable, Text, View } from "react-native";

import CustomCard from "@/components/admin/home/CustomCard";
import CustomCardHorizontal from "@/components/admin/home/CustomCardHorizontal";
import { Notification } from "@/components/icons";
import { ThemedView } from "@/components/themed-view";
import { CardEvent } from "@/src/data/cardSum";
import { useEvent } from "@/src/features/event/useEventHooks";
import { router } from "expo-router";
import { useEffect } from "react";

export default function HomeScreen() {
  const { getAll, events } = useEvent();

  useEffect(() => {
    getAll();
  }, [getAll]);
  const CardOnGoingEvent = [
    {
      id: 1,
      image:
        "https://media.istockphoto.com/id/2170616055/photo/asian-chinese-boy-studies-in-elementary-school-classroom-with-classmate.webp?a=1&b=1&s=612x612&w=0&k=20&c=CujvghPdZc1XxPWPmBdCBMvujmw5J9lRAK-FDUSSrqE=",
      name: "Olimpiade Matematika",
    },
    {
      id: 2,
      image:
        "https://media.istockphoto.com/id/2170616055/photo/asian-chinese-boy-studies-in-elementary-school-classroom-with-classmate.webp?a=1&b=1&s=612x612&w=0&k=20&c=CujvghPdZc1XxPWPmBdCBMvujmw5J9lRAK-FDUSSrqE=",
      name: "Olimpiade Sains",
    },
    {
      id: 3,
      image:
        "https://media.istockphoto.com/id/2170616055/photo/asian-chinese-boy-studies-in-elementary-school-classroom-with-classmate.webp?a=1&b=1&s=612x612&w=0&k=20&c=CujvghPdZc1XxPWPmBdCBMvujmw5J9lRAK-FDUSSrqE=",
      name: "Olimpiade Fisika",
    },
  ];
  return (
    <ThemedView className="flex-1">
      <View className="pt-16 px-4">
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="font-inter text-gray-400 text-xs">Welcome</Text>
            <Text className="font-inter-semibold text-gray-600 text-sm">
              Admin
            </Text>
          </View>
          <Pressable className="p-2 bg-gray-50 rounded-xl">
            <Notification size={20} color="#6b7280" />
          </Pressable>
        </View>

        <FlatList
          data={CardEvent}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{
            marginTop: 20,
            gap: 10,
          }}
          columnWrapperStyle={{ gap: 10 }}
          numColumns={2}
          renderItem={({ item }) => {
            return <CustomCard item={item} />;
          }}
        />

        <View className="mt-6">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="font-inter-semibold text-gray-700 text-sm">
              Our Event
            </Text>
            <Pressable
              onPress={() => router.push("/screens/admin/event/allEvent")}
            >
              <Text className="text-xs text-custom-light-green-2 font-inter">
                See all
              </Text>
            </Pressable>
          </View>

          <FlatList
            data={events.slice(0, 3)}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            contentContainerStyle={{ gap: 10, paddingHorizontal: 3 }}
            renderItem={({ item }) => {
              return <CustomCardHorizontal item={item} />;
            }}
          />
        </View>

        {/* Tambahkan apa yang perlu saya isi selanjutkan sebagai tampilan di screen home ini */}
        <View className="mt-6">
          <Text className="font-inter-semibold text-gray-700 text-sm mb-3">
            Quick Action
          </Text>

          <View className="flex-row gap-3">
            <Pressable
              className="flex-1 bg-gray-50 rounded-xl py-4 items-center"
              onPress={() => {}}
            >
              <Text className="text-xs font-inter text-gray-600">
                Add Event
              </Text>
            </Pressable>

            <Pressable
              className="flex-1 bg-gray-50 rounded-xl py-4 items-center"
              onPress={() => {}}
            >
              <Text className="text-xs font-inter text-gray-600">
                Certificate
              </Text>
            </Pressable>
          </View>

          <View className="flex-row gap-3 mt-3">
            <Pressable
              className="flex-1 bg-gray-50 rounded-xl py-4 items-center"
              onPress={() => {}}
            >
              <Text className="text-xs font-inter text-gray-600">
                Participant
              </Text>
            </Pressable>

            <Pressable
              className="flex-1 bg-gray-50 rounded-xl py-4 items-center"
              onPress={() => {}}
            >
              <Text className="text-xs font-inter text-gray-600">Report</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </ThemedView>
  );
}
