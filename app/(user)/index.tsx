import { FlatList, Pressable, Text, View } from "react-native";

import CustomCard from "@/components/events/CustomCard";
import { Search } from "@/components/icons";
import Filters from "@/components/icons/Filters";
import { ThemedView } from "@/components/themed-view";
import { useEvent } from "@/src/features/event/useEventHooks";
import { useEffect } from "react";

export default function HomeScreen() {
  const { getAll, events } = useEvent();

  useEffect(() => {
    getAll();
  }, [getAll]);

  return (
    <ThemedView className="flex-1">
      <View className="flex-1 pt-16 px-4">
        <View className="flex-row items-center gap-3">
          <Pressable className="flex-row items-center bg-gray-100 rounded-2xl px-4 py-3 flex-1 active:opacity-80">
            <Search color="#6b7280" size={18} />
            <Text className="text-gray-500 ml-3 text-sm">Search</Text>
          </Pressable>
          <Pressable className="bg-gray-100 rounded-2xl p-3 active:opacity-80">
            <Filters color="#111827" size={18} />
          </Pressable>
        </View>

        <FlatList
          data={events}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{
            gap: 10,
            flexGrow: 1,
            marginTop: 20,
            marginBottom: 30,
          }}
          renderItem={({ item }) => {
            return <CustomCard item={item} />;
          }}
        />
      </View>
    </ThemedView>
  );
}
